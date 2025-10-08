import React from 'react';
import { Section, SectionTitle } from '../pages/Main';
import styled from 'styled-components';
import ExternalImage from './ExternalImage';

const AboutContent = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 40px;
  margin: 0 auto;
  width: 100%;
  max-width: 1100px;

  @media (max-width: 840px) {
    flex-direction: column; /* ✅ 세로 정렬 */
    text-align: center;
    gap: 24px;
  }
`;

const ProfileContent = styled.div`
  flex: 1;
  padding-right: 40px;

  @media (max-width: 840px) {
    padding-right: 0;
    order: 2; /* ✅ 이미지 아래로 이동 */
  }
`;

const Name = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 8px;
  color: ${({ theme }) => theme.colors.textSecondary};

  @media (max-width: 840px) {
    font-size: 2rem;
  }
`;

const Position = styled.h3`
  font-size: 1.5rem;
  color: ${({ theme }) => theme.colors.textThird};
  margin-bottom: 16px;

  @media (max-width: 840px) {
    font-size: 1.2rem;
  }
`;

const Description = styled.p`
  font-size: 1rem;
  line-height: 1.8;
  color: ${({ theme }) => theme.colors.textSecondary};

  @media (max-width: 840px) {
    font-size: 0.95rem;
    line-height: 1.7;
  }
`;

const ImageBlock = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;

  @media (max-width: 840px) {
    order: 1; /* ✅ 모바일에서는 이미지가 위로 */
    img {
      width: 80%;
      max-width: 320px;
      border-radius: 12px;
    }
  }
`;

const About: React.FC = () => {
  return (
    <Section id='about'>
      <AboutContent>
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

        <ImageBlock>
          <ExternalImage
            src='https://trotacodigos.github.io/assets/img/prof_pic.jpg?3decd7023a96cc233ce951850759193c'
            alt='Selfie'
            width='520px'
          />
        </ImageBlock>
      </AboutContent>
    </Section>
  );
};

export default About;
