// ExternalImage.tsx
import React from 'react';
import styled from 'styled-components';

// 이미지 스타일
const Img = styled.img<{ width?: string; height?: string }>`
  width: ${({ width }) => width || '300px'};
  height: ${({ height }) => height || 'auto'};
  object-fit: cover;
`;

// Props 타입 정의
type ExternalImageProps = {
  src: string;
  alt?: string;
  width?: string;
  height?: string;
};

const ExternalImage: React.FC<ExternalImageProps> = ({ src, alt = 'image', width, height }) => {
  return <Img src={src} alt={alt} width={width} height={height} />;
};

export default ExternalImage;
