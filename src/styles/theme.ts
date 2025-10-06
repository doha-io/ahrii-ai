export interface Theme {
  colors: {
    primary: string; // 메인 액센트 컬러
    secondary: string; // 보조 액센트 컬러
    text: string; // 기본 텍스트 색상
    textSecondary: string; // 보조 텍스트 색상
    textThird: string; // 보조 텍스트 색상
    white: string; // 기본 배경색
    lightgray: string; // 푸터 배경색
    gray: string; // 회색 계열 (보더, 라인 등)
    danger: string; // 오류/경고용 색상
    success: string; // 성공/확인용 색상
  };
  layout: {
    maxWidth: string;
  };
}

export const theme: Theme = {
  colors: {
    primary: '#0077b6',
    secondary: '#00b4d8',
    text: '#222222',
    textSecondary: '#333333',
    textThird: '#757575',
    white: '#ffffff',
    lightgray: '#f5f5f5',
    gray: '#dddddd',
    danger: '#e63946',
    success: '#2a9d8f',
  },
  layout: {
    maxWidth: '1040px',
  },
};
