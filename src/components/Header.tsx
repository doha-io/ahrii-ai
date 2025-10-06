import React from 'react';
import styled from 'styled-components';

const HeaderWrapper = styled.header`
  position: sticky;
  top: 0;
  height: 90px;
  z-index: 1000;
  padding: 15px 40px;
  color: ${({ theme }) => theme.colors.white};
  background-color: black;

  display: flex;
  justify-content: space-between;
  align-items: center;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 10px;
  }
`;

const Logo = styled.h1`
  font-size: 1.125rem;
  font-weight: bold;
`;

const Nav = styled.nav`
  display: flex;
  gap: 20px;

  a {
    transition: color 0.2s;
    &:hover {
      color: ${({ theme }) => theme.colors.primary};
    }
  }

  @media (max-width: 768px) {
    gap: 14px;
    font-size: 0.9rem;
  }
`;

const Header: React.FC = () => {
  return (
    <HeaderWrapper>
      <Logo>Ahrii Kim</Logo>
      <Nav>
        <a href='#about'>About</a>
        <a href='#publications'>Publications</a>
        <a href='#contact'>Contact</a>
        <a href='#cv'>CV</a>
      </Nav>
    </HeaderWrapper>
  );
};

export default Header;
