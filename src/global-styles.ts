import { createGlobalStyle } from 'styled-components';
import { theme } from './theme';

export const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
    padding: 0;
    margin: 0;
  }

  body {
    background-color: #e2eaf2;
    background-image: 
      radial-gradient(at 0% 0%, #d5e5f5 0px, transparent 65%),
      radial-gradient(at 100% 0%, #ebdcb9 0px, transparent 65%),
      radial-gradient(at 100% 100%, #d6e8dc 0px, transparent 65%),
      radial-gradient(at 0% 100%, #e6dae8 0px, transparent 65%);
    background-attachment: fixed;
    color: ${theme.colors.textPrimary};
    font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    min-height: 100vh;
    overflow-x: hidden;
  }

  /* Custom smooth scrollbar */
  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }
  ::-webkit-scrollbar-track {
    background: transparent;
  }
  ::-webkit-scrollbar-thumb {
    background: rgba(0, 0, 0, 0.15);
    border-radius: 999px;
  }
  ::-webkit-scrollbar-thumb:hover {
    background: rgba(0, 0, 0, 0.25);
  }

  a {
    color: inherit;
    text-decoration: none;
  }
`;
