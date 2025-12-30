export const COMPANY_INFO = {
    name: "센스AI",
    ceo: "김기술",
    founded: "2024년 9월",
    employees: 1,
    revenue: "창업 초기",
    coretech: "센서 기반 AI 알고리즘 개발",
    experience: "IT 개발 25년 (센서 분야 AI 코어 로직 전문)",
    currentProject: "자동차 센서 기반 운전자 건강 모니터링 시스템"
};

export const CAPABILITY_DATABASE = {
    "하드웨어 제조": [
        {
            id: "hw1",
            name: "정밀센서테크",
            type: "기업",
            match: "상",
            reason: "자동차용 센서 양산 경험 10년, ISO/TS 16949 인증 보유",
            revenue: "120억원",
            employees: 45,
            tech: "차량용 센서 제조, 품질 관리",
            clients: "현대차, 기아차, 르노삼성",
            certification: "ISO/TS 16949, ISO 9001"
        },
        {
            id: "hw2",
            name: "스마트디바이스",
            type: "기업",
            match: "중",
            reason: "IoT 센서 제조 전문, 차량용 경험 부족",
            revenue: "80억원",
            employees: 32,
            tech: "IoT 센서, 웨어러블 디바이스",
            clients: "삼성전자, LG전자",
            certification: "ISO 9001"
        },
        {
            id: "hw3",
            name: "오토파츠",
            type: "기업",
            match: "중",
            reason: "자동차 부품 제조 경험 풍부하나 센서 특화 경험 제한적",
            revenue: "200억원",
            employees: 80,
            tech: "자동차 전장 부품, 모듈 조립",
            clients: "현대모비스, 만도",
            certification: "ISO/TS 16949"
        }
    ],
    "임상 및 의료 검증": [
        {
            id: "med1",
            name: "Dr. 박건강",
            type: "전문가",
            match: "상",
            reason: "서울대병원 순환기내과 교수, 운전자 건강 연구 15년",
            affiliation: "서울대학교병원",
            expertise: "심혈관 질환, 생체신호 분석, 운전 적성 의학",
            papers: "SCI 논문 42편, 특허 8건",
            projects: "국토부 운전자 건강관리 시스템 연구 (2020-2023)"
        },
        {
            id: "med2",
            name: "헬스케어랩",
            type: "기업",
            match: "중",
            reason: "디지털 헬스케어 전문, 의료기기 인증 경험 풍부",
            revenue: "50억원",
            employees: 28,
            tech: "웨어러블 헬스케어, 생체신호 분석",
            certification: "식약처 의료기기 제조허가",
            clients: "서울아산병원, 삼성서울병원"
        },
        {
            id: "med3",
            name: "Dr. 이의학",
            type: "전문가",
            match: "하",
            reason: "재활의학 전문, 운전자 건강 분야 경험 부족",
            affiliation: "연세대학교병원",
            expertise: "재활의학, 신경근육계 질환",
            papers: "SCI 논문 25편"
        }
    ],
    "시스템 통합 및 SW 개발": [
        {
            id: "sw1",
            name: "스마트모빌리티",
            type: "기업",
            match: "상",
            reason: "차량용 SW 플랫폼 개발 전문, 완성차 납품 실적 다수",
            revenue: "150억원",
            employees: 65,
            tech: "차량용 임베디드 SW, AUTOSAR, 클라우드 플랫폼",
            clients: "현대차, 기아차, GM",
            certification: "ASPICE Level 2, ISO 26262"
        },
        {
            id: "sw2",
            name: "클라우드솔루션",
            type: "기업",
            match: "중",
            reason: "클라우드 인프라 강점, 자동차 도메인 경험 제한적",
            revenue: "200억원",
            employees: 120,
            tech: "클라우드 플랫폼, 빅데이터 분석, AI 서비스",
            clients: "네이버, 카카오, SK텔레콤"
        },
        {
            id: "sw3",
            name: "오토소프트",
            type: "기업",
            match: "중",
            reason: "차량 진단 SW 전문, 실시간 모니터링 경험 있음",
            revenue: "90억원",
            employees: 42,
            tech: "차량 진단, OBD 솔루션, 텔레매틱스",
            clients: "현대오토에버, 기아오토랜드"
        }
    ],
    "투자 및 사업화": [
        {
            id: "inv1",
            name: "모빌리티벤처스",
            type: "투자사",
            match: "상",
            reason: "모빌리티 특화 VC, 완성차 연계 투자 경험 풍부",
            fund: "500억원",
            portfolio: "모빌리티 스타트업 23개사",
            expertise: "시드~시리즈A 투자, 완성차 연계 지원",
            network: "현대차그룹, 기아, 르노삼성 파트너십",
            avgInvestment: "10-30억원"
        },
        {
            id: "inv2",
            name: "헬스케어캐피탈",
            type: "투자사",
            match: "중",
            reason: "헬스케어 전문 VC, 모빌리티 경험 부족",
            fund: "800억원",
            portfolio: "디지털헬스 35개사",
            expertise: "시리즈A~B 투자, 의료기기 인허가 지원",
            avgInvestment: "20-50억원"
        },
        {
            id: "inv3",
            name: "테크인베스트먼트",
            type: "투자사",
            match: "중",
            reason: "AI/IoT 전문 투자사, 다양한 산업 경험",
            fund: "1,200억원",
            portfolio: "AI 스타트업 48개사",
            expertise: "시드~시리즈C 전 단계 투자",
            avgInvestment: "5-100억원"
        }
    ]
};

// Case 3 Data
export const DOCUMENTS = [
    { name: "기업소개서_센스AI_2024.pdf", date: "2024.11.15", size: "2.3MB", pages: 15 },
    { name: "IR자료_센스AI_시리즈A_2024.pdf", date: "2024.11.20", size: "5.1MB", pages: 32 },
    { name: "사업계획서_헬스모니터링_2024.pdf", date: "2024.12.01", size: "8.7MB", pages: 45 }
];

export const AI_PROFILE = {
    market: { target: "차량 헬스케어", tam: "$2.3B", cagr: "18.5%", competitors: ["Bosch", "Denso", "Continental"] },
    capability: { tech: "센서 기반 AI 알고리즘", trl: "6단계", patents: "출원 3건, 등록 1건", personnel: "창업자 IT 25년 경력" },
    financial: { cash: "1.5억원", runway: "3개월", needFunding: "5-8억원", valuation: "50-80억원" },
    status: { milestone: "대기업 1차 미팅 완료, 2개월 내 PoC 요청" }
};

export const SCENARIOS = {
    conservative: {
        name: "Conservative", equity: "10-15%", funding: "5억", valuation: "50억", control: "완전 경영권 유지",
        pros: ["경영권 보호", "의사결정 자율성", "빠른 실행"], cons: ["투자 규모 제한", "파트너 몰입도 낮음"]
    },
    balanced: {
        name: "Balanced", equity: "20-25%", funding: "8억", valuation: "60억", control: "공동 경영",
        pros: ["충분한 자금", "파트너 네트워크 활용", "리스크 분산"], cons: ["의사결정 속도 감소", "지분 희석"]
    },
    aggressive: {
        name: "Aggressive", equity: "30-35%", funding: "12억", valuation: "70억", control: "공동 경영 (주요 의사결정 공동)",
        pros: ["대규모 자금", "자원 최대 활용", "빠른 시장 진입"], cons: ["경영권 일부 양도", "독립성 감소"]
    }
};

export const PARTNERS_DEAL = {
    "하드웨어": [
        { id: 1, name: "정밀센서테크", match: "상", reason: "자동차 센서 10년, ISO/TS 16949", dealPref: "10-20% 지분 + 양산 독점권" },
        { id: 2, name: "스마트디바이스", match: "중", reason: "IoT 센서 전문, 차량 경험 부족", dealPref: "15% 지분 + 기술 라이선싱" }
    ],
    "의료검증": [
        { id: 3, name: "Dr. 박건강", match: "상", reason: "서울대병원 교수, 운전자 건강 연구 15년", dealPref: "2-5% 스톡옵션 + 자문" },
        { id: 4, name: "헬스케어랩", match: "중", reason: "의료기기 인증 경험", dealPref: "10% 지분 + 인증 지원" }
    ],
    "SW통합": [
        { id: 5, name: "스마트모빌리티", match: "상", reason: "차량 SW 플랫폼, 완성차 납품 실적", dealPref: "15-25% 지분 + JV 설립" },
        { id: 6, name: "클라우드솔루션", match: "중", reason: "클라우드 인프라 강점", dealPref: "20% 지분 + 클라우드 플랫폼" }
    ],
    "투자": [
        { id: 7, name: "모빌리티벤처스", match: "상", reason: "모빌리티 특화 VC, 완성차 네트워크", dealPref: "15-20% 우선주 + 리드 투자" },
        { id: 8, name: "헬스케어캐피탈", match: "중", reason: "헬스케어 전문 VC", dealPref: "20-25% 지분 + 의료 네트워크" }
    ]
};
