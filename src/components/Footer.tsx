import React from 'react';
import styled from 'styled-components';

const FooterWrapper = styled.footer`
  text-align: center;
  padding: 30px 10px;
  border-top: 1px solid ${({ theme }) => theme.colors.gray};
  color: ${({ theme }) => theme.colors.textThird};
  font-size: 0.9rem;
  background-color: ${({ theme }) => theme.colors.white};
`;

const Footer: React.FC = () => {
  return (
    <FooterWrapper>© {new Date().getFullYear()} Ahrii Kim. All rights reserved.</FooterWrapper>
  );
};

export default Footer;
