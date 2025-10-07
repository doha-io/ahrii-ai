import React from 'react';
import styled from 'styled-components';
import About from '../components/About';
import Publications from '../components/Publications';

const MainWrapper = styled.main`
  margin: 0 auto;
  @media (max-width: 768px) {
  }
`;

export const Section = styled.section`
  display: flex;
  margin: 0 auto;
  padding: 60px 0;
  max-width: ${({ theme }) => theme.layout.maxWidth};
`;

export const ColContainer = styled.div`
  display: flex;
  flex-direction: column;
`;

export const RowContainer = styled.div`
  display: flex;
  flex-direction: row;
`;

export const Line = styled.div`
  height: 1px;
  background-color: ${({ theme }) => theme.colors.gray};
`;

export const SectionTitle = styled.h1`
  display: inline-block;
  height: 100px;
  font-size: 3rem;
  font-weight: bold;
  margin-right: 40px;
  margin-bottom: 60px;
  padding: 20px 40px 0 0;
  color: ${({ theme }) => theme.colors.white};
  background-color: ${({ theme }) => theme.colors.text};
`;

const Paragraph = styled.p`
  font-size: 1.05rem;
  line-height: 1.8;
  color: ${({ theme }) => theme.colors.text};
`;

const Main: React.FC = () => {
  return (
    <MainWrapper>
      <About />
      <Line />

      <Section id='publications'>
        <ColContainer>
          <RowContainer>
            <SectionTitle>Publications</SectionTitle>
          </RowContainer>
          <Publications />
        </ColContainer>
      </Section>

      <Line />

      <Section id='contact'>
        <ColContainer>
          <SectionTitle>Contact</SectionTitle>
          <Paragraph>
            📧 ahrii-kim@email.com 🌐 <a href='#'>GitHub</a>
          </Paragraph>
        </ColContainer>
      </Section>
    </MainWrapper>
  );
};

export default Main;
