'use client';

import styled from 'styled-components';
import { Home, ExternalLink } from 'lucide-react';
import { theme } from '@/theme';

const NavContainer = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background-color: ${theme.colors.surface};
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  border-bottom: 1px solid ${theme.colors.border};
`;

const LogoContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
  font-size: 1.2rem;
  color: ${theme.colors.primary};
`;

const LinksContainer = styled.div`
  display: flex;
  gap: 1.5rem;
  align-items: center;
`;

const NavLink = styled.a`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: ${theme.colors.textSecondary};
  font-weight: 500;
  transition: color 0.2s;

  &:hover {
    color: ${theme.colors.primary};
  }
`;

export default function Navbar() {
  return (
    <NavContainer>
      <LogoContainer>
        <Home size={24} />
        <span>Smart Home Hub</span>
      </LogoContainer>
      <LinksContainer>
        <NavLink href="/#actions">Quick Actions</NavLink>
        <NavLink href="/dashboard">
          Termux Dashboard <ExternalLink size={16} />
        </NavLink>
      </LinksContainer>
    </NavContainer>
  );
}
