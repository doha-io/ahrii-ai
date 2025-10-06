import React from 'react';
import styled from 'styled-components';
import ExternalImage from '../components/ExternalImage';

const MainWrapper = styled.main`
  margin: 0 auto;
  @media (max-width: 768px) {
  }
`;

const Section = styled.section`
  display: flex;
  margin: 0 auto;
  padding: 60px 0;
  max-width: ${({ theme }) => theme.layout.maxWidth};
`;

const ColContainer = styled.div`
  display: flex;
  flex-direction: column;
`;

const Line = styled.div`
  height: 1px;
  background-color: ${({ theme }) => theme.colors.gray};
`;

const SectionTitle = styled.h1`
  display: inline-block;
  font-size: 3rem;
  font-weight: bold;
  margin-bottom: 40px;
  padding: 20px 40px 0 0;
  color: ${({ theme }) => theme.colors.white};
  background-color: ${({ theme }) => theme.colors.text};
`;

const ProfileContent = styled.div`
  padding-right: 40px;
`;

const Name = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 8px;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const Position = styled.h3`
  font-size: 1.5rem;
  color: ${({ theme }) => theme.colors.textThird};
  margin-bottom: 16px;
`;

const Description = styled.p`
  font-size: 1rem;
  line-height: 1.8;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const Paragraph = styled.p`
  font-size: 1.05rem;
  line-height: 1.8;
  color: ${({ theme }) => theme.colors.text};
`;

const Main: React.FC = () => {
  return (
    <MainWrapper>
      <Section id='about'>
        <div>
          <ProfileContent>
            <SectionTitle>About</SectionTitle>
            <Name>Ahrii Kim</Name>
            <Position>PostDoc in NLP / an independent researcher</Position>
            <Description>
              I am an independent researcher in NLP. I study how to evaluate language models,
              especially their multilingual capabilities. I aim to build reliable evaluation methods
              by combining perspectives from linguistics, translation studies, and computer science.
            </Description>
          </ProfileContent>
        </div>
        <div>
          <ExternalImage
            src='https://trotacodigos.github.io/assets/img/prof_pic.jpg?3decd7023a96cc233ce951850759193c'
            alt='Selfie'
            width='520px'
          />
        </div>
      </Section>

      <Line />

      <Section id='publications'>
        <ColContainer>
          <SectionTitle>Publications</SectionTitle>
          <Paragraph>(논문 목록 컴포넌트가 이 위치에 들어갈 예정입니다.)</Paragraph>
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
