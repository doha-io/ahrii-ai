import React from 'react';
import styled from 'styled-components';
import { publications } from '../data/publications';
import { ExternalLink, FileText, Github } from 'lucide-react';

const Section = styled.section`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(500px, 1fr));
  gap: 24px;
`;

const Card = styled.div`
  background: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);

  padding: 20px;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
  }
`;

const Badge = styled.span<{ $color?: string }>`
  display: inline-block;
  padding: 4px 10px;
  border-radius: 8px;
  font-size: 0.75rem;
  font-weight: 600;
  color: #fff;
  background-color: ${({ color }) => color};
  margin-bottom: 10px;
`;

const Title = styled.h3`
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 8px;
  color: #222;
`;

const Meta = styled.p`
  font-size: 0.85rem;
  color: #757575;
  margin-bottom: 6px;
`;

const Abstract = styled.p`
  font-size: 0.85rem;
  color: #555;
  line-height: 1.4;
`;

const PubActions = styled.div`
  display: flex;
  gap: 10px;
  padding-top: 20px;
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
`;

export const PublicationsSection: React.FC = () => {
  return (
    <Section>
      {publications.map((pub) => (
        <Card key={pub.id}>
          <Badge color={pub.badgeColor}>{pub.abbr}</Badge>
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
    </Section>
  );
};

export default PublicationsSection;
