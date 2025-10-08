import React from 'react';
import styled from 'styled-components';
import { SiGmail, SiGithub, SiLinkedin, SiGooglescholar } from 'react-icons/si';
import ExternalImage from './ExternalImage';
import { Section, SectionTitle } from '../pages/Main';

const ContactContent = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 0 auto;
  width: 100%;
  max-width: 1100px;
  gap: 40px;

  @media (max-width: 840px) {
    flex-direction: column; /* ✅ 세로 배치로 전환 */
    text-align: center;
    gap: 24px;
  }
`;

const SocialLinks = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 15px;
  margin-top: 30px;

  a {
    display: flex;
    align-items: center;
    gap: 10px;
    text-decoration: none;
    font-size: 1rem;
    transition: transform 0.3s;
    justify-content: flex-start;

    &:hover {
      transform: translateY(-4px);
    }

    svg {
      font-size: 3rem;
      padding: 8px;
      border-radius: 4px;
      color: #ffffff;
      background-color: ${({ theme }) => theme.colors.text};
    }
  }
`;

const TextBlock = styled.div`
  flex: 1;
  p {
    margin-top: 10px;
    color: ${({ theme }) => theme.colors.textSecondary};
  }

  @media (max-width: 840px) {
    order: 2; /* ✅ 이미지 밑으로 이동 */
  }
`;

const ImageBlock = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;

  @media (max-width: 840px) {
    order: 1;
    img {
      width: 80%; /* ✅ 모바일에서 크기 축소 */
      max-width: 400px;
    }
  }
`;

const Contact: React.FC = () => {
  return (
    <Section id='contact'>
      <ContactContent>
        <TextBlock>
          <SectionTitle>Contact</SectionTitle>
          <p>Get in touch with me via social media or send me an email.</p>
          <SocialLinks>
            <a href='#'>
              <SiGmail />
              Mail
            </a>
            <a href='https://github.com/trotacodigos' target='_blank' rel='noopener noreferrer'>
              <SiGithub />
              Github
            </a>
            <a href='https://www.linkedin.com/in/ahrii' target='_blank' rel='noopener noreferrer'>
              <SiLinkedin />
              LinkedIn
            </a>
            <a
              href='https://scholar.google.com/citations?user=2z9WbxwAAAAJ&hl'
              target='_blank'
              rel='noopener noreferrer'
            >
              <SiGooglescholar />
              Google Scholar
            </a>
          </SocialLinks>
        </TextBlock>

        <ImageBlock>
          <ExternalImage
            src='/src/assets/undraw_compose-email_s6kf.png'
            alt='send mail'
            width='520px'
          />
        </ImageBlock>
      </ContactContent>
    </Section>
  );
};

export default Contact;
