import React from 'react';
import styled from 'styled-components';
import { publications } from '../data/publications';
import { ExternalLink, FileText, Github } from 'lucide-react';
import { ColContainer, Section, SectionTitle } from '../pages/Main';

const PublicationContent = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(500px, 1fr));
  gap: 24px;

  @media (max-width: 840px) {
  }

  @media (max-width: 480px) {
  }
`;

export const Card = styled.div`
  background: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
  padding: 20px;
  border-radius: 12px;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }

  @media (max-width: 768px) {
    padding: 16px;
  }

  @media (max-width: 480px) {
    padding: 12px;
  }
`;

export const Badge = styled.span<{ $color?: string }>`
  display: inline-block;
  padding: 4px 10px;
  border-radius: 8px;
  font-size: 0.75rem;
  font-weight: 600;
  color: #fff;
  background-color: ${({ $color }) => $color || '#555'};
  margin-bottom: 10px;

  @media (max-width: 480px) {
    font-size: 0.7rem;
    padding: 3px 8px;
  }
`;

const Title = styled.h3`
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 8px;
  color: #222;

  @media (max-width: 768px) {
    font-size: 0.95rem;
  }

  @media (max-width: 480px) {
    font-size: 0.9rem;
  }
`;

const Meta = styled.p`
  font-size: 0.85rem;
  color: #757575;
  margin-bottom: 6px;

  @media (max-width: 480px) {
    font-size: 0.8rem;
  }
`;

const Abstract = styled.p`
  font-size: 0.85rem;
  color: #555;
  line-height: 1.5;

  @media (max-width: 480px) {
    font-size: 0.8rem;
    line-height: 1.4;
  }
`;

const PubActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  padding-top: 20px;

  @media (max-width: 480px) {
    gap: 6px;
    padding-top: 12px;
  }
`;

const ActionBtn = styled.a`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  text-decoration: none;
  border: 1px solid ${({ theme }) => theme.colors.gray};
  padding: 4px 8px;
  border-radius: 8px;
  transition: all 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.text};
    border-color: ${({ theme }) => theme.colors.text};
  }

  @media (max-width: 480px) {
    font-size: 0.8rem;
    padding: 3px 6px;
  }
`;

export const PublicationsSection: React.FC = () => {
  return (
    <Section id='publications'>
      <ColContainer>
        <div>
          <SectionTitle>Publications</SectionTitle>
        </div>
        <PublicationContent>
          {publications.map((pub) => (
            <Card key={pub.id}>
              <Badge $color={pub.badgeColor}>{pub.abbr}</Badge>
              <Title>{pub.title}</Title>
              <Meta>{pub.meta}</Meta>
              <Abstract>{pub.abstract}</Abstract>

              <PubActions>
                {pub.pdf && (
                  <ActionBtn href={pub.pdf} target='_blank' rel='noopener noreferrer'>
                    <FileText size={14} /> PDF
                  </ActionBtn>
                )}
                {pub.code && (
                  <ActionBtn href={pub.code} target='_blank' rel='noopener noreferrer'>
                    <Github size={14} /> Code
                  </ActionBtn>
                )}
                {pub.url && (
                  <ActionBtn href={pub.url} target='_blank' rel='noopener noreferrer'>
                    <ExternalLink size={14} /> Link
                  </ActionBtn>
                )}
              </PubActions>
            </Card>
          ))}
        </PublicationContent>
      </ColContainer>
    </Section>
  );
};

export default PublicationsSection;
