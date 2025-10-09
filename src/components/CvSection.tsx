import React from 'react';
import styled from 'styled-components';
import { GraduationCap } from 'lucide-react';
import { ColContainer, Section, SectionTitle } from '../pages/Main';
import { Card } from './Publications';
import { cvData } from '../data/cvData';
import ExternalImage from './ExternalImage';

const CVContent = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;

  @media (max-width: 840px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 560px) {
    grid-template-columns: repeat(1, 1fr);
  }
`;

const CVBadge = styled.span<{ $category?: string }>`
  background: ${({ $category }) =>
    $category === 'education' ? '#0072f5' : $category === 'experience' ? '#22c55e' : '#9e9e9e'};
  color: #fff;
  padding: 4px 10px;
  border-radius: 8px;
  font-size: 0.85rem;
  margin-bottom: 16px;
  margin-right: 6px;

  display: inline-block;
`;

const Degree = styled.h3`
  font-weight: 700;
  margin: 4px 0;
`;

const Organization = styled.div`
  font-size: 1rem;
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 6px;
  color: #444;

  svg {
    color: #0072f5;
    width: 18px;
    height: 18px;
  }
`;

const Detail = styled.ul`
  margin: 0;
  padding-left: 20px;

  li {
    font-size: 0.95rem;
    color: #555;
    line-height: 1.5;
    margin-top: 4px;
  }
`;

// const LanguageList = styled.div`
//   display: flex;
//   flex-direction: column;
//   gap: 10px;
// `;

// const Lang = styled.div`
//   font-style: italic;
//   font-weight: 600;
//   color: #333;
// `;

// const Interest = styled.div`
//   color: #555;
//   font-size: 0.95rem;
// `;

// ✅ CVSection Component
const CV: React.FC = () => {
  return (
    <Section id='cv'>
      <ColContainer>
        <div>
          <SectionTitle>CV</SectionTitle>
        </div>
        <CVContent>
          {cvData.map((cv, index) => (
            <Card key={index}>
              <ColContainer>
                <div>
                  <CVBadge $category={cv.category}>{cv.category}</CVBadge>
                  <CVBadge>{cv.year}</CVBadge>
                </div>
                <ExternalImage src={cv.image || ''} width='200px' />
                <Degree>{cv.title}</Degree>
                <Organization>
                  <GraduationCap />
                  {cv.organization}
                </Organization>
                <Detail>
                  {Object.entries(cv.details || {})
                    .filter(([_, value]) => value) // 값이 존재하는 항목만 필터링
                    .map(([key, value]) => (
                      <li key={key}>{value}</li>
                    ))}
                </Detail>
              </ColContainer>
            </Card>
          ))}
        </CVContent>

        {/* Languages */}
        {/* <Section>
        <Title>Languages</Title>
        <LanguageList>
          <div>
            <Lang>Korean</Lang>
            <div>• Native speaker</div>
          </div>
          <div>
            <Lang>English</Lang>
            <div>• Fluent (professional)</div>
          </div>
          <div>
            <Lang>Spanish</Lang>
            <div>• Fluent (academic)</div>
          </div>
        </LanguageList>
      </Section> */}

        {/* Interests */}
        {/* <CVContent>
          <Title>Other Interests</Title>
          <Interest>jogging, yoga, swimming, and more</Interest>
        </CVContent> */}
      </ColContainer>
    </Section>
  );
};

export default CV;
