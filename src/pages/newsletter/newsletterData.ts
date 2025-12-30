export interface SearchCondition {
    id: string;
    keyword: string;
    frequency: 'Daily' | 'Weekly' | 'Realtime';
    sources: string[]; // e.g., 'News', 'Blogs', 'Web'
}

export interface NewsletterItem {
    id: string;
    title: string;
    snippet: string;
    source: string;
    date: string;
    url: string;
}

export interface NewsletterIssue {
    id: string;
    conditionId: string;
    title: string; // e.g., "AI Trends - Daily Update"
    dateGenerated: string;
    items: NewsletterItem[];
}

export const MOCK_CONDITIONS: SearchCondition[] = [
    { id: 'c1', keyword: '생성형 AI 스타트업', frequency: 'Daily', sources: ['News', 'Blogs'] },
    { id: 'c2', keyword: '자율주행 투자 동향', frequency: 'Weekly', sources: ['News', 'Web'] },
    { id: 'c3', keyword: 'SaaS 마케팅 전략', frequency: 'Weekly', sources: ['Blogs'] },
];

export const MOCK_NEWSLETTERS: NewsletterIssue[] = [
    {
        id: 'n1',
        conditionId: 'c1',
        title: '생성형 AI 스타트업 - 12월 17일 데일리 브리핑',
        dateGenerated: '2025.12.17',
        items: [
            {
                id: 'i1',
                title: '오픈AI, 새로운 GPT-5.5 모델 깜짝 공개... 스타트업 생태계 파장',
                snippet: '...이번 <b>생성형 AI</b> 모델은 기존 대비 2배 빠른 속도를 자랑하며, 특히 <b>스타트업</b>들이 활용하기 좋은 API 가격 정책을...',
                source: 'TechCrunch Korea',
                date: '2025.12.17',
                url: '#'
            },
            {
                id: 'i2',
                title: '국내 생성형 AI 스타트업 100곳 지도 나왔다',
                snippet: '...한국지능정보사회진흥원이 발표한 2025년 <b>생성형 AI 스타트업</b> 현황 맵에 따르면, 전년 대비 150% 증가한...',
                source: '전자신문',
                date: '2025.12.17',
                url: '#'
            },
            {
                id: 'i3',
                title: '[인터뷰] 뤼튼테크놀로지스 대표 "생성형 AI, 이제는 수익화가 관건"',
                snippet: '...많은 <b>스타트업</b>들이 기술 경쟁을 넘어 비즈니스 모델을 증명해야 하는 시기라며, <b>생성형 AI</b>의 실질적 가치 창출을...',
                source: '벤처스퀘어',
                date: '2025.12.16',
                url: '#'
            }
        ]
    },
    {
        id: 'n2',
        conditionId: 'c2',
        title: '자율주행 투자 동향 - 12월 2주차 위클리',
        dateGenerated: '2025.12.15',
        items: [
            {
                id: 'i4',
                title: '현대차그룹, 자율주행 스타트업 포티투닷에 1조 추가 투자',
                snippet: '...소프트웨어 중심 자동차(SDV) 전환을 가속화하기 위해 <b>자율주행</b> 기술 기업 포티투닷에 대규모 <b>투자</b>를 단행했다고...',
                source: '한국경제',
                date: '2025.12.14',
                url: '#'
            },
            {
                id: 'i5',
                title: '2026년 자율주행 시장 전망: 투자는 옥석 가리기로',
                snippet: '...금리 인하 기조와 함께 <b>자율주행</b> 섹터의 <b>투자</b> 심리가 되살아나고 있으나, 기술력이 검증된 기업 위주로...',
                source: '블로터',
                date: '2025.12.13',
                url: '#'
            }
        ]
    }
];
