// types/cv.ts
// export type CVCategory = 'education' | 'experience' | 'language' | 'interest';

export interface CVData {
  category: string;
  year?: string;
  title: string; // degree or position
  organization?: string; // school or company
  location?: string;
  icon?: string; // optional: lucide-react icon name
  image?: string; // logo URL or path
  details?: CVDetail;
}

export interface CVDetail {
  department?: string;
  supervisor?: string;
  lab?: string;
  thesis?: string;
  courses?: string[];
  research?: string;
  notes?: string;
}

export interface LanguageItem {
  language: string;
  proficiency: string;
}

// data/cvDatas.ts
export const cvData: CVData[] = [
  {
    category: 'education',
    year: '2015–2019',
    title: 'PhD in Translation & Language Sciences',
    organization: 'Pompeu Fabra University',
    location: 'Barcelona, Spain',
    image: 'https://www.upf.edu/o/upf-2016-theme/images/upf/logo.png',
    details: {
      department: 'Department of Translation & Language Science',
      supervisor: 'Prof. Carme Colominas Ventura',
      lab: 'GLiCom',
      thesis:
        'Neural Machine Translation Evaluation & Error Analysis in a Spanish–Korean Translation',
    },
  },
  {
    category: 'education',
    year: '2014–2015',
    title: 'MA in Translation Studies',
    organization: 'Pompeu Fabra University',
    location: 'Barcelona, Spain',
    image: 'https://www.upf.edu/o/upf-2016-theme/images/upf/logo.png',
    details: {
      department: 'Department of Translation & Language Science',
      supervisor: 'Prof. Carme Colominas Ventura',
      thesis: 'Reordering SOV–SVO Language Pairs in Machine Translation (Korean Focus)',
    },
  },
  {
    category: 'education',
    year: '2012–',
    title: 'MA (ceased)',
    organization: 'Hankuk University of Foreign Studies',
    location: 'Seoul, Korea',
    image: 'https://www.hufs.ac.kr/sites/hufs/images/common/logo-footer.png',
    details: {
      department: 'Graduate School of Interpretation & Translation',
      notes: 'Specialized in Spanish–Korean Interpretation & Translation',
    },
  },
  {
    category: 'education',
    year: '2007–2011',
    title: 'BA in Spanish Philology',
    organization: 'Hankuk University of Foreign Studies',
    location: 'Seoul, Korea',
    image: 'https://www.hufs.ac.kr/sites/hufs/images/common/logo-footer.png',
    details: {
      department: 'Department of Spanish',
      notes: 'Second Major: Korean–English Interpretation & Translation',
    },
  },

  {
    category: 'experience',
    year: '2021–2025',
    title: 'Lecturer',
    organization: 'Hankuk University of Foreign Studies',
    location: 'Seoul, Korea',
    image: 'https://www.hufs.ac.kr/sites/hufs/images/common/logo-footer.png',
    details: {
      department: 'Department of AI Convergence',
      courses: ['Advanced Python Programming', 'Natural Language Processing'],
    },
  },
  {
    category: 'experience',
    year: '2021–2023',
    title: 'Postdoctoral Researcher',
    organization: 'Kakao Enterprise',
    location: 'Gyeonggi, Korea',
    image:
      'https://kakaoenterprise.com/wp-content/themes/kakaoenterprise/images/sub/info/about-intro-logo.svg',
    details: {
      department: 'AI Lab & Service',
      research: 'Research on Language Model Evaluation',
    },
  },
];

// languages: [
//   { language: 'Korean', proficiency: 'Native speaker' },
//   { language: 'English', proficiency: 'Fluent (professional)' },
//   { language: 'Spanish', proficiency: 'Fluent (academic)' },
// ],

// interests: ['jogging', 'yoga', 'swimming', 'and more'],
