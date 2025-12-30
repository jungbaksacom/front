// Mock data for Corporate AI Twin Management
export interface StrategyVersion {
    version: number;
    timestamp: string;
    savedBy: string;
    data: {
        mission: string;
        vision: string;
        shortTermKPIs: string[];
        longTermKPIs: string[];
        ceoPhilosophy: string;
    };
}

export interface RAGSummary {
    companyProfile: {
        summary: string;
        lastUpdated: string;
        sourceLink: string;
    };
    knowledgeDB: {
        summary: string;
        lastUpdated: string;
        sourceLink: string;
    };
}

// Mock RAG summary data
export const mockRAGSummary: RAGSummary = {
    companyProfile: {
        summary: `(주)월드뷰에이아이는 2020년 설립된 스타트업으로, AI 기반 헬스케어 솔루션을 개발하고 있습니다. 
    주요 제품은 운전자 건강 모니터링 센서이며, 센서 기반 AI와 생체신호 분석 기술을 보유하고 있습니다. 
    현재 직원 수는 25명이며, Series A 단계로 누적 투자 유치액은 50억원입니다. 
    글로벌 차량 헬스케어 시스템 시장을 목표로 B2B 비즈니스 모델을 운영 중입니다.`,
        lastUpdated: '2025-12-15',
        sourceLink: '/org/profile'
    },
    knowledgeDB: {
        summary: `핵심 기술 분야: AI/ML 기반 생체신호 분석, IoT 센서 통합, 실시간 데이터 처리
    주요 특허: 차량용 생체신호 측정 시스템 (출원번호: 10-2023-1234567)
    파트너십: 현대자동차, 삼성전자 협력 프로젝트 진행 중
    수상 내역: 2024 CES Innovation Award, K-Startup Grand Challenge 우수상
    인증: ISO 13485 (의료기기 품질관리), CE 마크 획득`,
        lastUpdated: '2025-12-16',
        sourceLink: '/org/knowledge'
    }
};

// Mock version history
export const mockVersionHistory: StrategyVersion[] = [
    {
        version: 3,
        timestamp: '2025-12-17T14:30:00',
        savedBy: '홍길동',
        data: {
            mission: '첨단 AI 기술로 운전자의 건강과 안전을 지키는 글로벌 헬스케어 리더',
            vision: '2030년까지 전 세계 자동차 제조사의 표준 헬스케어 솔루션 파트너가 되어, 연간 1억 명 이상의 운전자 건강을 모니터링하는 기업',
            shortTermKPIs: [
                '2025년 매출 100억원 달성',
                '글로벌 완성차 업체 3곳과 MOU 체결',
                '특허 출원 5건 이상',
                '핵심 인력 40명으로 확대'
            ],
            longTermKPIs: [
                '2027년 Series B 투자 유치 (200억원)',
                '2028년 북미/유럽 시장 진출',
                '2030년 IPO 준비 및 상장',
                '글로벌 시장 점유율 15% 달성'
            ],
            ceoPhilosophy: `의사결정 3대 원칙:
1. 고객 안전 최우선 - 모든 기술 개발과 제품 출시는 사용자 안전을 최우선으로 고려
2. 데이터 기반 의사결정 - 직관보다는 데이터와 검증된 사실에 기반한 판단
3. 장기적 가치 창출 - 단기 수익보다는 지속 가능한 기술 경쟁력 확보에 집중

핵심 가치:
- 혁신(Innovation): 끊임없는 기술 혁신으로 시장을 선도
- 신뢰(Trust): 고객과 파트너에게 신뢰받는 기업
- 협력(Collaboration): 개방적 협력을 통한 생태계 구축`
        }
    },
    {
        version: 2,
        timestamp: '2025-12-15T10:20:00',
        savedBy: '홍길동',
        data: {
            mission: 'AI 기술로 운전자의 건강을 지키는 헬스케어 기업',
            vision: '2030년까지 글로벌 자동차 헬스케어 시장의 선도 기업',
            shortTermKPIs: [
                '2025년 매출 80억원 달성',
                '완성차 업체 2곳과 계약',
                '특허 출원 3건'
            ],
            longTermKPIs: [
                '2027년 Series B 투자 유치',
                '2028년 해외 시장 진출',
                '2030년 상장 준비'
            ],
            ceoPhilosophy: `의사결정 원칙:
1. 고객 안전 최우선
2. 데이터 기반 의사결정
3. 장기적 관점의 투자`
        }
    },
    {
        version: 1,
        timestamp: '2025-12-10T09:00:00',
        savedBy: '홍길동',
        data: {
            mission: 'AI로 운전자 건강을 지킨다',
            vision: '글로벌 헬스케어 기업',
            shortTermKPIs: [
                '2025년 매출 50억원',
                '파트너십 확대'
            ],
            longTermKPIs: [
                '해외 진출',
                '상장 준비'
            ],
            ceoPhilosophy: '고객 중심, 데이터 기반 의사결정'
        }
    }
];
