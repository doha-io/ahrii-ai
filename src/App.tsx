import React from 'react';
import { ThemeProvider } from 'styled-components';
import { GlobalStyle } from './styles/GlobalStyle';
import { theme } from './styles/theme';
import Header from './components/Header';
import Main from './pages/Main';
import Footer from './components/Footer';

const App: React.FC = () => (
  <ThemeProvider theme={theme}>
    <GlobalStyle />
    <Header />
    <Main />
    <Footer />
  </ThemeProvider>
);

export default App;
