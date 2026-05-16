param(
    [string]$RemoteHost = "android-termux",
    [string]$RemoteDir = "projects/smart-home-hub"
)

$ErrorActionPreference = "Stop"

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$ProjectRoot = Split-Path -Parent $ScriptDir
$StageDir = "$RemoteDir.incoming"
$PackageName = "smart-home-hub-deploy.tar"
$RemotePackage = "$StageDir/$PackageName"
$TempTar = Join-Path ([System.IO.Path]::GetTempPath()) ("smart-home-hub-" + [System.Guid]::NewGuid().ToString() + ".tar")

$tarExe = (Get-Command tar).Source
$scpExe = (Get-Command scp).Source
$sshExe = (Get-Command ssh).Source

Write-Host "Deploying $ProjectRoot to ${RemoteHost}:$RemoteDir"

try {
    & $tarExe `
        --exclude=.git `
        --exclude=node_modules `
        --exclude=.next `
        -C $ProjectRoot `
        -cf $TempTar `
        .

    if ($LASTEXITCODE -ne 0) {
        throw "tar failed with exit code $LASTEXITCODE"
    }

    & $sshExe $RemoteHost "mkdir -p '$StageDir' '$RemoteDir'"
    if ($LASTEXITCODE -ne 0) {
        throw "ssh setup failed with exit code $LASTEXITCODE"
    }

    & $scpExe $TempTar "${RemoteHost}:$RemotePackage"
    if ($LASTEXITCODE -ne 0) {
        throw "scp failed with exit code $LASTEXITCODE"
    }

    $remoteScript = @"
set -euo pipefail
mkdir -p '$StageDir' '$RemoteDir'
find '$StageDir' -mindepth 1 -maxdepth 1 ! -name '$PackageName' -exec rm -rf {} +
tar -xf '$RemotePackage' -C '$StageDir'

cp -a "$StageDir"/. "$RemoteDir"/
rm -f '$RemotePackage'

cd '$RemoteDir'
npm install
npm run build
# PM2 restart or startup script goes here
# pm2 restart smart-home-hub || pm2 start npm --name "smart-home-hub" -- start
"@

    & $sshExe $RemoteHost $remoteScript
    if ($LASTEXITCODE -ne 0) {
        throw "ssh deploy failed with exit code $LASTEXITCODE"
    }
}
finally {
    if (Test-Path $TempTar) {
        Remove-Item -LiteralPath $TempTar -Force
    }
}

Write-Host "Deployment complete."
