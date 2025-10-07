import React from 'react';
import { Line, Section, SectionTitle } from '../pages/Main';
import styled from 'styled-components';
import ExternalImage from './ExternalImage';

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

const About: React.FC = () => {
  return (
    <Section id='about'>
      <>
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
      </>
      <>
        <ExternalImage
          src='https://trotacodigos.github.io/assets/img/prof_pic.jpg?3decd7023a96cc233ce951850759193c'
          alt='Selfie'
          width='520px'
        />
      </>
    </Section>
  );
};

export default About;
