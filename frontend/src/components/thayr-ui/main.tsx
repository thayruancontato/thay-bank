import React from 'react';
import ReactDOM from 'react-dom/client';
import Showroom from './pages/Showroom';
import './tokens.css';

// Global styles for the showroom demo
const GlobalStyle = () => (
    <style>
        {`
            :root {
                --tui-font-primary: 'Inter', sans-serif;
                --tui-font-secondary: 'Open Sans', sans-serif;
            }
            body {
                margin: 0;
                padding: 0;
                font-family: var(--tui-font-primary);
                background-color: #f8fafc;
                -webkit-font-smoothing: antialiased;
                -moz-osx-font-smoothing: grayscale;
            }
            * {
                box-sizing: border-box;
            }
        `}
    </style>
);

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <GlobalStyle />
        <Showroom />
    </React.StrictMode>
);
