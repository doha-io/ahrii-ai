import React from 'react';
import styled from 'styled-components';
import About from '../components/About';
import Publications from '../components/Publications';
import Contact from '../components/Contact';
import CV from '../components/CvSection';

const MainWrapper = styled.main`
  margin: 0 auto;
`;

export const Section = styled.section`
  display: flex;
  margin: 0 auto;
  padding: 60px 0;
  max-width: ${({ theme }) => theme.layout.maxWidth};

  @media (max-width: 840px) {
    padding: 30px;
  }
`;

export const ColContainer = styled.div`
  display: flex;
  flex-direction: column;

  @media (max-width: 840px) {
    /* text-align: center; */
  }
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

  @media (max-width: 840px) {
    height: 80px;
    font-size: 2rem;
    padding: 10px;
    margin-left: 0;
    margin-right: 0;
  }
`;

const Main: React.FC = () => {
  return (
    <MainWrapper>
      <About />
      <Line />

      <Publications />
      <Line />

      <CV />
      <Line />

      <Contact />

      {/* <CVSection /> */}
      {/* <CVSection1 /> */}
    </MainWrapper>
  );
};

export default Main;
