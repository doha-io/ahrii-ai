// src/data/publications.ts

export interface Publication {
  id: string;
  title: string;
  author: string;
  year: string;
  journal?: string;
  abbr?: string;
  badgeColor?: string;
  meta?: string;
  pdf?: string;
  code?: string;
  url?: string;
  selected?: boolean;
  accepted?: string;
  abstract?: string; // 새로 추가됨
}

export const publications: Publication[] = [
  {
    id: 'kaen-2023',
    title: 'The Suboptimal WMT Test Sets and Its Impact on Human Parity',
    author: 'Ahrii Kim, Yunju Bak, Jimin Sun, Sungwon Lyu, Changmin Lee',
    year: '2023',
    abbr: 'preprint',
    badgeColor: '#9e9e9e',
    journal: 'Preprints',
    meta: 'Feb 2023',
    pdf: '2023.suboptimal.pdf',
    code: 'https://github.com/trotacodigos/suboptimal_test_set',
    url: 'https://doi.org/10.20944/preprints202110.0199.v2',
    selected: false,
    accepted: '',
    abstract:
      'This paper investigates the low quality of source test sets in the WMT news track, identifying nine types of technical contaminants. Correcting them shows that about 5% of segments previously considered human parity are statistically invalid, highlighting potential overclaims in NMT evaluation.',
  },
  {
    id: 'kim-2025-rubric',
    title: 'RUBRIC-MQM: Span-Level LLM-as-judge in Machine Translation For High-End Models',
    author: 'Kim, Ahrii',
    year: '2025',
    abbr: 'ACL',
    badgeColor: '#0072f5',
    journal:
      'Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 6: Industry Track)',
    meta: 'Vienna, Austria · ACL 2025',
    pdf: '2025.acl-industry.12.pdf',
    code: 'https://github.com/trotacodigos/Rubric-MQM',
    url: 'https://aclanthology.org/2025.acl-industry.12/',
    selected: true,
    accepted: 'ACL 2025',
    abstract:
      'Introduces Rubric-MQM, a span-level LLM-as-judge evaluation framework for high-end MT models. It combines rubric-style prompts with error quantification to improve alignment with human judgments and overcome label biases in near-perfect translations.',
  },
  {
    id: 'kim-kim-2022-vacillating',
    title: 'Vacillating Human Correlation of SacreBLEU in Unprotected Languages',
    author: 'Kim, Ahrii and Kim, Jinhyeon',
    year: '2022',
    abbr: 'ACL',
    badgeColor: '#0072f5',
    journal: 'Proceedings of the 2nd Workshop on Human Evaluation of NLP Systems (HumEval)',
    meta: 'Dublin, Ireland · May 2022',
    pdf: '2022.humeval-1.1.pdf',
    code: 'https://github.com/trotacodigos/Korean_SacreBLEU',
    url: 'https://aclanthology.org/2022.humeval-1.1/',
    selected: false,
    accepted: '',
    abstract:
      'Examines the impact of tokenization on SacreBLEU for agglutinative languages like Korean. Character tokens are feasible, but CV tokenization reduces correlation with human judgments. Provides guidance for proper tokenizer usage in MT evaluation.',
  },
  {
    id: 'multiagent-2025',
    title: 'Multi-agentMT: Deploying AI Agent in the WMT25 Shared Task',
    author: 'Kim, Ahrii',
    year: '2025',
    abbr: 'preprint',
    badgeColor: '#9e9e9e',
    journal: 'TechRxiv',
    meta: 'Aug 11, 2025 · WMT 2025',
    pdf: '2025.techrxiv.multiagent.pdf',
    code: 'https://github.com/trotacodigos/MultiAgentMT',
    url: 'https://doi.org/10.36227/techrxiv.175493578.84104254/v1',
    selected: true,
    accepted: 'WMT 2025',
    abstract:
      'Multi-agentMT applies a multi-agent workflow (Prompt Chaining) with RUBRIC-MQM to the WMT25 MT shared task. The Translate-Postedit-Proofread paradigm enables semi-autonomous translation improvement with 2.3x faster speed and minimal budget.',
  },
  {
    id: 'hfalcon-2025',
    title:
      'Context is Ubiquitous, but Rarely Changes Judgments: Revisiting Document-Level MT Evaluation',
    author: 'Kim, Ahrii',
    year: '2025',
    abbr: 'preprint',
    badgeColor: '#9e9e9e',
    journal: 'TechRxiv',
    meta: 'Aug 26, 2025 · WMT 2025',
    pdf: '2025.techrxiv.hfalcon.pdf',
    code: 'https://github.com/trotacodigos/H-FALCON',
    url: 'https://doi.org/10.36227/techrxiv.175616908.81882817/v1',
    selected: true,
    accepted: 'WMT 2025',
    abstract:
      'Presents H-FALCON, a document-level MT evaluation protocol structured on FALCON. Findings show context is inherent in all sentences but contributes only ~10% to holistic score variance, revealing its universal yet limited impact.',
  },
  {
    id: 'kim-2020-carme',
    title: 'Human Evaluation of NMT & Annual Progress Report: A Case Study on Spanish to Korean',
    author: 'Kim, Ahrii and Colominas, Carme',
    year: '2020',
    abbr: 'Journal',
    badgeColor: '#22c55e',
    journal: 'Revista Tradumàtica. Tecnologies de la Traducció',
    meta: 'Dec 2020 · Vol.18, pp.33–48',
    pdf: 'https://revistes.uab.cat/tradumatica/article/download/n18-ahrii-colominas/pdf_78',
    code: '',
    url: 'https://doi.org/10.5565/rev/tradumatica.241',
    selected: false,
    accepted: '',
    abstract:
      'Presents the first human evaluation of Spanish-Korean NMT. Four human evaluation methods show Google Translate improves performance by 78% and productivity by 37%, with 11% improvement over 15 months.',
  },
  {
    id: 'falcon-2025',
    title: 'FALCON: Holistic Framework for Document-Level Machine Translation Evaluation',
    author: 'Kim, Ahrii',
    year: '2025',
    abbr: 'preprint',
    badgeColor: '#9e9e9e',
    journal: 'TechRxiv',
    meta: 'May 23, 2025',
    pdf: '2025.techrxiv.hfalcon.pdf',
    code: 'https://github.com/trotacodigos/FALCON',
    url: 'https://doi.org/10.36227/techrxiv.174801743.30020631/v1',
    selected: true,
    accepted: '',
    abstract:
      'FALCON provides a holistic, document-level MT evaluation framework based on discourse analysis and context knowledge annotation, showing strong correlation with human values and ESA gold scores.',
  },
  {
    id: 'multiagent2-2025',
    title: 'IR_Multi-AgentMT at WMT25 Translation Task: A Summary',
    author: 'Kim, Ahrii',
    year: '2025',
    abbr: 'preprint',
    badgeColor: '#9e9e9e',
    journal: 'TechRxiv',
    meta: 'Jul 19, 2025',
    pdf: '2025.techrxiv.multiagent.sum.pdf',
    code: 'https://github.com/trotacodigos/MultiAgentMT.git',
    url: 'https://doi.org/10.36227/techrxiv.175289352.22563255/v1',
    selected: false,
    accepted: 'WMT 2025',
    abstract:
      'MULTI-AGENTMT applies a multi-agent workflow with RUBRIC-MQM in the WMT25 Translation Task. Semi-autonomous processes enhance outputs with a smaller model at reduced cost.',
  },
];
