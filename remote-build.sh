npm install
npm run build
pm2 restart smart-home-hub || pm2 start npm --name 'smart-home-hub' -- start
pm2 save
