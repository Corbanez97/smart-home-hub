'use client';

import React, { useState } from 'react';
import styled from 'styled-components';
import { Home, Activity, Menu, X } from 'lucide-react';
import { theme } from '@/theme';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

export const ShellContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

export const MainContentWrapper = styled.main`
  padding-left: 280px;
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  transition: padding 0.3s cubic-bezier(0.16, 1, 0.3, 1);

  @media ${theme.breakpoints.tablet} {
    padding-left: 0;
  }
`;

const SidebarAside = styled.aside<{ $isOpen: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  width: 280px;
  background: rgba(255, 255, 255, 0.55);
  backdrop-filter: ${theme.blur.heavy};
  -webkit-backdrop-filter: ${theme.blur.heavy};
  border-right: 1px solid ${theme.colors.border};
  padding: 2.5rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
  z-index: 100;
  box-shadow: 10px 0 40px rgba(0, 0, 0, 0.03), inset -1px 0 0 rgba(255, 255, 255, 0.4);
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);

  @media ${theme.breakpoints.tablet} {
    transform: ${props => props.$isOpen ? 'translateX(0)' : 'translateX(-100%)'};
  }
`;

const LogoContainer = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-weight: 700;
  font-size: 1.35rem;
  color: ${theme.colors.textPrimary};
  letter-spacing: -0.02em;
  padding: 0 0.5rem;

  .icon-box {
    width: 38px;
    height: 38px;
    border-radius: 12px;
    background: ${theme.colors.primary};
    color: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 4px 12px rgba(0, 122, 255, 0.3);
  }
`;

const NavSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  .section-title {
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    color: ${theme.colors.textSecondary};
    padding: 0 0.75rem;
    margin-bottom: 0.5rem;
  }
`;

const NavItem = styled(Link)<{ $active: boolean }>`
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 0.85rem 1rem;
  border-radius: ${theme.borderRadius.button};
  color: ${props => props.$active ? theme.colors.primary : theme.colors.textPrimary};
  background: ${props => props.$active ? theme.colors.surfaceSolid : 'transparent'};
  font-weight: ${props => props.$active ? 600 : 500};
  font-size: 1rem;
  transition: all 0.2s ease;
  box-shadow: ${props => props.$active ? '0 4px 20px rgba(0, 0, 0, 0.05), inset 0 1px 0 rgba(255, 255, 255, 1)' : 'none'};

  &:hover {
    background: ${props => props.$active ? theme.colors.surfaceSolid : theme.colors.surfaceHover};
    color: ${props => props.$active ? theme.colors.primary : theme.colors.primary};
  }

  svg {
    transition: transform 0.2s ease;
  }

  &:hover svg {
    transform: scale(1.1);
  }
`;

const StatusPillCard = styled.div`
  margin-top: auto;
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  border-radius: 20px;
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  box-shadow: ${theme.shadows.sm};

  .header {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.85rem;
    font-weight: 600;
    color: ${theme.colors.textPrimary};

    .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: ${theme.colors.success};
      box-shadow: 0 0 10px ${theme.colors.success};
    }
  }

  .meta {
    font-size: 0.8rem;
    color: ${theme.colors.textSecondary};
    line-height: 1.4;
  }
`;

const MobileHeader = styled.header`
  display: none;
  position: sticky;
  top: 0;
  left: 0;
  right: 0;
  height: 70px;
  background: rgba(255, 255, 255, 0.55);
  backdrop-filter: ${theme.blur.glass};
  -webkit-backdrop-filter: ${theme.blur.glass};
  border-bottom: 1px solid ${theme.colors.border};
  padding: 0 1.5rem;
  z-index: 90;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.03);

  @media ${theme.breakpoints.tablet} {
    display: flex;
  }
`;

const MenuButton = styled.button`
  width: 44px;
  height: 44px;
  border-radius: 14px;
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  color: ${theme.colors.textPrimary};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: ${theme.shadows.sm};

  &:hover {
    background: ${theme.colors.surfaceHover};
  }
`;

const Overlay = styled.div<{ $isOpen: boolean }>`
  display: none;
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  z-index: 95;
  opacity: ${props => props.$isOpen ? 1 : 0};
  pointer-events: ${props => props.$isOpen ? 'auto' : 'none'};
  transition: opacity 0.3s ease;

  @media ${theme.breakpoints.tablet} {
    display: block;
  }
`;

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname() || '/';

  const handleNavClick = () => {
    setIsOpen(false);
  };

  return (
    <>
      <MobileHeader>
        <LogoContainer href="/" onClick={handleNavClick}>
          <div className="icon-box">
            <Home size={20} />
          </div>
          <span>Home Hub</span>
        </LogoContainer>
        <MenuButton onClick={() => setIsOpen(true)}>
          <Menu size={22} />
        </MenuButton>
      </MobileHeader>

      <Overlay $isOpen={isOpen} onClick={() => setIsOpen(false)} />

      <SidebarAside $isOpen={isOpen}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <LogoContainer href="/" onClick={handleNavClick}>
            <div className="icon-box">
              <Home size={20} />
            </div>
            <span>Home Hub</span>
          </LogoContainer>
          <MenuButton className="close-btn" style={{ display: 'none' }} onClick={() => setIsOpen(false)}>
            <X size={20} />
          </MenuButton>
        </div>

        <NavSection>
          <div className="section-title">Navigation</div>
          <NavItem href="/" $active={pathname === '/'} onClick={handleNavClick}>
            <Home size={20} />
            <span>Home Actions</span>
          </NavItem>
          <NavItem href="/dashboard" $active={pathname === '/dashboard'} onClick={handleNavClick}>
            <Activity size={20} />
            <span>Telemetry</span>
          </NavItem>
        </NavSection>

        <StatusPillCard>
          <div className="header">
            <div className="dot" />
            <span>System Online</span>
          </div>
          <div className="meta">Always-on host active & listening.</div>
        </StatusPillCard>
      </SidebarAside>
    </>
  );
}
