
// === A. 기업 개요 (Company Overview) ===
export interface ExpertCompanyOverview {
    // A-1. 기본 정보 (Basic Info)
    company_name: string;          // 법인(사업자)명
    business_number: string;       // 사업자번호
    founded_date: string;          // 설립일
    business_type: string;         // 업태
    business_item: string;         // 종목
    homepage: string;              // 홈페이지
    sns_channels: string[];        // SNS 주소

    // A-2. 경영진 (Management)
    ceo_name: string;              // 대표자명
    executives: ExpertExecutive[]; // 임원 리스트

    // A-3. 사업장 (Workplace)
    workplaces: ExpertWorkplace[];

    // A-4. 매칭 담당자 (Matching Contact)
    contact_name: string;
    contact_title: string;
    contact_email: string;
    contact_phone: string;
}

export interface ExpertExecutive {
    name: string;                  // 임원 성명
    title: string;                 // 직책
    expertise: string[];           // 전문분야 (Array for multi-input)
    career_highlights: string[];   // 주요 경력 (Array for multi-input)
}

export interface ExpertWorkplace {
    type: string;                  // 사업장 구분 (본사, 공장 등)
    address: string;               // 소재지 주소
}

// === B. 사업 및 시장 (Business & Market) ===
export interface ExpertBusinessMarket {
    // B-1. 제품/서비스 (Products/Services)
    products: ExpertProduct[];

    // B-2. 고객 및 레퍼런스 (Clients & References)
    clients: ExpertClient[];

    // B-3. 파트너 네트워크 (Partners)
    partners: ExpertPartner[];
}

export interface ExpertProduct {
    name: string;                  // 명칭
    stage: string;                 // 개발 단계
    description: string;           // 제품 설명 요약
    market_share: string;          // 시장 점유율
    growth_rate: string;           // 시장 점유율 성장률
}

export interface ExpertClient {
    name: string;                  // 고객사명
    delivery_item: string;         // 납품 제품/서비스
}

export interface ExpertPartner {
    name: string;                  // 파트너명
    type: string;                  // 파트너 유형
    country: string;               // 국가
}

// === C. 기술 및 장비 (Technology & Equipment) ===
export interface ExpertTechEquipment {
    // C-1. 핵심 기술 (Core Tech)
    core_technologies: ExpertCoreTech[];

    // C-2. 장비/생산설비 (Equipment)
    equipments: ExpertEquipment[];
}

export interface ExpertCoreTech {
    name: string;                  // 기술명
    description: string;           // 기술 개요
    advantages: string;            // 기술 특장점
}

export interface ExpertEquipment {
    name: string;                  // 장비/설비명
    description: string;           // 장비/설비 설명
    capacity: string;              // 생산능력(CAPA)
}

// === D. 인적 자원 (Human Resources) ===
export interface ExpertHumanResources {
    // D-1. 조직 현황
    total_employees: string;       // 총원
    department_stats: string;      // 부서별 인원현황
    masters_count: string;         // 석사 수
    phd_count: string;             // 박사 수

    // D-2. 핵심인력 프로필
    key_personnel: ExpertKeyPerson[];
}

export interface ExpertKeyPerson {
    name: string;                  // 이름
    title: string;                 // 직책
    role: string;                  // 역할
    expertise: string[];           // 전문분야 (Array)
    career: string[];              // 주요 경력 (Array)
}

// === E. 인증, 지식재산, 용역 이력, 수상 이력 ===
export interface ExpertAchievements {
    // E-1. 인증 현황
    certifications: ExpertCertification[];

    // E-2. 지식재산권
    ip_rights: ExpertIPRight[];

    // E-3. 용역 이력 (Service History)
    service_history: ExpertServiceConfig[];

    // E-4. 수상 이력
    awards: ExpertAward[];
}

export interface ExpertCertification {
    name: string;                  // 인증명
    issuer: string;                // 발급기관
    expiry_date: string;           // 유효기간
    status: string;                // 상태
}

export interface ExpertIPRight {
    number: string;                // 번호
    name: string;                  // 명칭
    status: string;                // 상태
    country: string;               // 국가
    summary: string;               // 요약
}

export interface ExpertServiceConfig {
    project_name: string;          // 용역명
    client: string;                // 발주처
    type: string;                  // 용역 유형
    budget: string;                // 예산
    start_date: string;            // 기간(시작)
    end_date: string;              // 기간(종료)
    role: string;                  // 역할
    summary: string;               // 사업내용 요약
}

export interface ExpertAward {
    name: string;                  // 수상명
    issuer: string;                // 발급기관
    date: string;                  // 수상일
}

// === F. 매칭 니즈 (Matching Needs) ===
export interface ExpertMatchingNeeds {
    // F-1. 매칭 니즈
    needed_competencies: string;   // 협력 필요 역량
    offered_competencies: string;  // 제공 가능 역량

    // F-2. 협업 조건
    preferred_collaboration: string; // 협력 선호 방식
}

// === Root Interface ===
export interface ExpertProfile {
    overview: ExpertCompanyOverview;
    business_market: ExpertBusinessMarket;
    tech_equipment: ExpertTechEquipment;
    human_resources: ExpertHumanResources;
    achievements: ExpertAchievements;
    matching_needs: ExpertMatchingNeeds;
}

// === MOCK DATA: (주)메이키스트엑스 ===
export const MOCK_EXPERT_PROFILE: ExpertProfile = {
    overview: {
        company_name: "(주)메이키스트엑스",
        business_number: "220-88-12345",
        founded_date: "2018-05-20",
        business_type: "서비스업",
        business_item: "기술 경영 컨설팅",
        homepage: "https://www.makistx.com",
        sns_channels: ["https://blog.naver.com/makistx", "https://linkedin.com/company/makistx"],
        ceo_name: "정재우",
        executives: [
            {
                name: "이상훈",
                title: "부대표",
                expertise: ["반도체 제조 공정 최적화", "수율 분석"],
                career_highlights: ["前 S전자 반도체 연구소 수석연구원", "6시그마 마스터 블랙벨트"]
            }
        ],
        workplaces: [
            { type: "본사", address: "서울시 서초구 서초대로 301" }
        ],
        contact_name: "박지원",
        contact_title: "컨설팅사업부 팀장",
        contact_email: "biz@makistx.com",
        contact_phone: "02-555-9876"
    },
    business_market: {
        products: [
            {
                name: "반도체 SW 품질 인증 컨설팅",
                stage: "상용화",
                description: "ISO 26262, A-SPICE 등 차량용 반도체 SW 품질 인증 획득을 위한 전문 컨설팅 서비스",
                market_share: "12%",
                growth_rate: "25%"
            },
            {
                name: "AI 기반 수율 분석 솔루션 도입 자문",
                stage: "상용화",
                description: "제조 공정 데이터 분석을 통한 불량 원인 추적 및 수율 향상 전략 수립",
                market_share: "8%",
                growth_rate: "40%"
            }
        ],
        clients: [
            { name: "K-Fab", delivery_item: "A-SPICE 레벨 2 인증 컨설팅" },
            { name: "N사", delivery_item: "반도체 장비 SW 품질 보증 체계 구축" }
        ],
        partners: [
            { name: "German Quality Lab", type: "해외 인증 파트너", country: "독일" },
            { name: "KTL", type: "시험 인증 협력", country: "대한민국" }
        ]
    },
    tech_equipment: {
        core_technologies: [
            {
                name: "SW 프로세스 성숙도 진단 방법론",
                description: "조직의 SW 개발 역량을 정량적으로 평가하고 취약점을 식별하는 자체 진단 프레임워크",
                advantages: "기존 심사 대비 기간 30% 단축, 실행 가능한 개선안 도출"
            },
            {
                name: "FMEA 자동화 템플릿",
                description: "고장 모드 및 영향 분석을 시스템화하여 반복적인 문서 작업을 줄이고 누락 방지",
                advantages: "휴먼 에러 감소 및 데이터 재사용성 증대"
            }
        ],
        equipments: [
            {
                name: "Static Analysis Tool Server",
                description: "LDRA, Coverity 등 정적 분석 도구 운용을 위한 고성능 서버 대여 지원",
                capacity: "동시 접속 20 User"
            }
        ]
    },
    human_resources: {
        total_employees: "45명",
        department_stats: "컨설팅본부: 30명\n교육사업부: 10명\n경영지원: 5명",
        masters_count: "25명",
        phd_count: "8명",
        key_personnel: [
            {
                name: "최영진",
                title: "수석 위원",
                role: "기능 안전 프로세스 구축 총괄",
                expertise: ["ISO 26262", "IEC 61508 기능 안전 심사원 자격 보유"],
                career: ["前 TUV Nord Korea 선임 심사원", "차량용 반도체 인증 프로젝트 50건 이상 수행"]
            }
        ]
    },
    achievements: {
        certifications: [
            { name: "기술전문기업(K-ESP)", issuer: "산업통상자원부", expiry_date: "2026-12-31", status: "유효" },
            { name: "ISO 9001", issuer: "KSA", expiry_date: "2025-08-20", status: "유효" }
        ],
        ip_rights: [
            {
                number: "10-2022-1234567",
                name: "반도체 품질 데이터 표준화 시스템",
                status: "등록",
                country: "대한민국",
                summary: "상이한 포맷의 검사 장비 데이터를 통합 관리하기 위한 전처리 기술"
            }
        ],
        service_history: [
            {
                project_name: "차세대 전력 반도체 품질 고도화 지원",
                client: "정보통신산업진흥원",
                type: "기술 컨설팅",
                budget: "2.5억원",
                start_date: "2024.01",
                end_date: "2024.06",
                role: "주관",
                summary: "SiC 전력 반도체 신뢰성 평가 규격 수립 및 가속 수명 시험 설계 자문"
            },
            {
                project_name: "시스템 반도체 설계 기업 역량 강화 사업",
                client: "서울창조경제혁신센터",
                type: "경영 컨설팅",
                budget: "1.2억원",
                start_date: "2023.03",
                end_date: "2023.12",
                role: "참여",
                summary: "팹리스 스타트업 대상 PMO 프로세스 구축 및 제품 기획 멘토링"
            }
        ],
        awards: [
            { name: "제10회 경영컨설팅 혁신대전 대상", issuer: "한국경영기술지도사회", date: "2023-11-15" }
        ]
    },
    matching_needs: {
        needed_competencies: "반도체 후공정(Packaging) 기술 전문성 보유 기업\n글로벌 자동차 OEM 품질 법규 최신 동향 정보",
        offered_competencies: "복잡한 국제 품질 표준(ISO, IATF 등) 인증 획득을 위한 A to Z 가이드\n정부 R&D 과제 기획 및 제안서 작성 컨설팅",
        preferred_collaboration: "컨소시엄 구성을 통한 대형 정부 과제 공동 수주\n반도체 장비 제조사와의 번들링(장비+인증서비스) 협력"
    }
};
