// === A. 기업 개요 (Company Overview) ===
export interface CompanyOverview {
    // A-1. 기본 정보 (Basic Info)
    company_name: string;          // 법인(사업자)명 - 필수
    business_number: string;       // 사업자번호 - 필수
    founded_date: string;          // 설립일
    business_type: string;         // 업태
    business_item: string;         // 종목
    homepage: string;              // 홈페이지
    sns_channels: string[];        // SNS 주소 (Blog, LinkedIn, etc.)

    // A-2. 경영진 (Management)
    ceo_name: string;              // 대표자명
    executives: Executive[];       // 임원 리스트

    // A-3. 사업장 (Workplace)
    workplaces: Workplace[];       // 사업장 리스트

    // A-4. 매칭 담당자 (Matching Contact)
    contact_name: string;          // 담당자 성명
    contact_title: string;         // 직책
    contact_email: string;         // 이메일
    contact_phone: string;         // 전화번호
}

export interface Executive {
    name: string;
    title: string;
    expertise: string[];           // 전문분야 (Multi-line -> Array)
    career_highlights: string[];   // 주요 경력 (Multi-line -> Array)
}

export interface Workplace {
    type: string;                  // 본사, 공장, 연구소 등
    address: string;               // 소재지 주소
}


// === B. 거버넌스 구조 (Governance) ===
export interface Governance {
    // B-1. 자본 및 지분 (Capital & Equity)
    shareholder_date: string;       // 기준일
    shareholders: Shareholder[];

    // B-2. 관계사 구조 (Affiliates)
    affiliates: Affiliate[];
}

export interface Shareholder {
    name: string;
    stake: string;                  // 지분율 (String to handle "%" or decimal)
}

export interface Affiliate {
    name: string;                   // 출자회사명
    stake_owned: string;            // 지분 소유비율
}


// === C. 사업 및 시장 (Business & Market) ===
export interface BusinessMarket {
    // C-1. 제품/서비스 (Products/Services)
    products: ProductService[];

    // C-2. 고객 및 레퍼런스 (Clients & References)
    clients: ClientReference[];

    // C-3. 파트너 네트워크 (Partners)
    partners: PartnerNetwork[];
}

export interface ProductService {
    name: string;
    stage: string;                  // 개발 단계 (시제품, 양산 등)
    description: string;            // 제품 설명 요약
    market_share: string;           // 시장 점유율
    growth_rate: string;            // 성장률
}

export interface ClientReference {
    name: string;                   // 고객사명
    delivery_item: string;          // 납품 제품/서비스
}

export interface PartnerNetwork {
    name: string;
    type: string;
    country: string;                // Default: 대한민국
}


// === D. 기술 및 장비 (Technology & Equipment) ===
export interface TechEquipment {
    // D-1. 핵심 기술 (Core Tech)
    core_technologies: CoreTech[];

    // D-2. 장비/생산설비 (Equipment)
    equipments: Equipment[];
}

export interface CoreTech {
    name: string;
    description: string;
    advantages: string;
}

export interface Equipment {
    name: string;
    description: string;
    capacity: string;               // 생산능력 (CAPA)
}


// === E. 인적 자원 (Human Resources) ===
export interface HumanResources {
    // E-1. 조직 현황 (Organization Status)
    total_employees: string;        // 총원
    department_stats: string;       // 부서별 인원현황 (Multi-line)
    masters_count: string;          // 석사 수
    phd_count: string;              // 박사 수

    // E-2. 핵심인력 프로필 (Key Personnel)
    key_personnel: KeyPerson[];
}

export interface KeyPerson {
    name: string;
    title: string;
    role: string;
    expertise: string[];
    career: string[];
}


// === F. 인증, 지식재산, 정부지원, 수상 (Certifications, IP, Gov, Awards) ===
export interface OutputAchievements {
    // F-1. 인증 현황
    certifications: Certification[];

    // F-2. 지식재산권
    ip_rights: IPRight[];

    // F-3. 정부지원사업 이력
    gov_projects: GovProject[];

    // F-4. 수상 이력
    awards: Award[];
}

export interface Certification {
    name: string;
    issuer: string;
    expiry_date: string;
    status: string;
}

export interface IPRight {
    number: string;                 // 번호
    title: string;                  // 명칭
    status: string;                 // 상태 (출원, 등록 등)
    country: string;
    summary: string;
}

export interface GovProject {
    program_name: string;           // 사업명
    project_name: string;           // 과제명
    type: string;                   // 과제 유형
    budget: string;                 // 예산
    period: string;                 // 기간
    role: string;                   // 역할
    summary: string;                // 내용 요약
}

export interface Award {
    name: string;
    issuer: string;
    date: string;
}


// === G. 재무 (Finance) ===
export interface Finance {
    // G-1. 재무상태표 (Balance Sheet) - 연도별
    balance_sheets: BalanceSheetItem[];

    // G-2. 손익계산서 (Income Statement) - 연도별
    income_statements: IncomeStatementItem[];

    // G-3. 현금흐름표 (Cash Flow) - 연도별
    cash_flows: CashFlowItem[];

    // G-4. 주식 발행
    common_stock_count: string;
    preferred_stock_count: string;

    // G-5. 재무 지표
    burn_rate: string;
    runway: string;
    debt_ratio: string;

    // G-6. 투자 이력
    investments: InvestmentHistory[];
}

export interface BalanceSheetItem {
    year: string;
    total_assets: string;           // 자산총계
    cash_equivalents: string;       // 현금 및 현금성자산
    accounts_receivable: string;    // 매출채권
    total_liabilities: string;      // 부채총계
    current_liabilities: string;    // 유동부채
    non_current_liabilities: string;// 비유동부채
    total_equity: string;           // 자본총계
    capital_stock: string;          // 자본금
    capital_surplus: string;        // 자본잉여금
    retained_earnings: string;      // 이익잉여금(결손금)
}

export interface IncomeStatementItem {
    year: string;
    revenue: string;                // 매출액
    operating_profit: string;       // 영업이익
    sga_expenses: string;           // 판관비
    marketing_expenses: string;     // 마케팅비
    labor_cost: string;             // 인건비
    rd_expenses: string;            // 연구개발비
    net_income: string;             // 당기순이익
}

export interface CashFlowItem {
    year: string;
    operating_cash_flow: string;    // 영업활동 현금흐름
    investing_cash_flow: string;    // 투자활동 현금흐름
    financing_cash_flow: string;    // 재무활동 현금흐름
    net_cash_flow: string;          // 순현금흐름
    ending_cash_balance: string;    // 기말 현금자산
}

export interface InvestmentHistory {
    stage: string;                  // 투자 단계
    amount: string;                 // 유치 금액
    valuation: string;              // 기업 가치
    investors: string;              // 투자자(들)
    date: string;                   // 라운드 종료일
}


// === H. 매칭 니즈 (Matching Needs) ===
export interface MatchingNeeds {
    // H-1. 매칭 니즈
    needed_competencies: string;    // 협력 필요 역량
    offered_competencies: string;   // 제공 가능 역량

    // H-2. 협업 조건
    preferred_collaboration: string; // 협력 선호 방식
    mn_jv_intention: string;        // M&A/JV 의사
}


// === Root Profile Inteface ===
export interface StartupProfile {
    overview: CompanyOverview;
    governance: Governance;
    business_market: BusinessMarket;
    tech_equipment: TechEquipment;
    human_resources: HumanResources;
    achievements: OutputAchievements;
    finance: Finance;
    matching_needs: MatchingNeeds;
}


// === MOCK DATA ===
export const MOCK_STARTUP_PROFILE: StartupProfile = {
    overview: {
        company_name: "(주)월드뷰에이아이",
        business_number: "123-45-67890",
        founded_date: "2021-03-15",
        business_type: "정보통신업",
        business_item: "소프트웨어 개발 및 공급업",
        homepage: "https://www.worldview.ai",
        sns_channels: ["https://linkedin.com/company/worldviewai"],
        ceo_name: "홍길동",
        executives: [
            {
                name: "김철수",
                title: "CTO",
                expertise: ["Computer Vision", "Deep Learning"],
                career_highlights: ["前 카이스트 연구원", "AI 스타트업 팀장"]
            }
        ],
        workplaces: [
            { type: "본사", address: "서울시 강남구 테헤란로 123" },
            { type: "연구소", address: "경기도 성남시 판교로 456" }
        ],
        contact_name: "이영희",
        contact_title: "경영기획팀장",
        contact_email: "contact@worldview.ai",
        contact_phone: "010-1234-5678"
    },
    governance: {
        shareholder_date: "2024-12-31",
        shareholders: [
            { name: "홍길동", stake: "45%" },
            { name: "김철수", stake: "15%" },
            { name: "A벤처스", stake: "20%" }
        ],
        affiliates: []
    },
    business_market: {
        products: [
            {
                name: "WV-Inspect",
                stage: "양산",
                description: "반도체 웨이퍼 미세 공정 불량 검출을 위한 AI 솔루션",
                market_share: "5%",
                growth_rate: "150%"
            }
        ],
        clients: [
            { name: "S전자", delivery_item: "WV-Inspect 라이선스" },
            { name: "H반도체", delivery_item: "PoC 진행" }
        ],
        partners: [
            { name: "NVIDIA", type: "기술 파트너", country: "미국" }
        ]
    },
    tech_equipment: {
        core_technologies: [
            {
                name: "초고해상도 이미지 결함 탐지",
                description: "나노 단위의 미세 공정에서 발생하는 비정형 불량을 99.9% 정확도로 탐지",
                advantages: "기존 Rule-based 대비 3배 빠른 처리 속도와 획기적인 오검출 감소"
            }
        ],
        equipments: [
            {
                name: "H100 GPU Cluster",
                description: "대규모 AI 모델 학습을 위한 자체 서버 팜",
                capacity: "10 PFLOPs"
            }
        ]
    },
    human_resources: {
        total_employees: "35명",
        department_stats: "R&D: 25명\n사업개발: 5명\n경영지원: 5명",
        masters_count: "15명",
        phd_count: "5명",
        key_personnel: [
            {
                name: "박지수",
                title: "AI 리서치 리드",
                role: "핵심 알고리즘 고도화",
                expertise: ["Anomaly Detection", "Self-supervised Learning"],
                career: ["前 구글 브레인 인턴", "NeurIPS 논문 3편 등재"]
            }
        ]
    },
    achievements: {
        certifications: [
            { name: "ISO 27001", issuer: "BSI", expiry_date: "2026-05-01", status: "유효" }
        ],
        ip_rights: [
            {
                number: "10-2023-0000001",
                title: "딥러닝 기반 반도체 패턴 결함 검출 방법",
                status: "등록",
                country: "대한민국",
                summary: "소량의 데이터만으로 결함을 학습하는 퓨샷 러닝 기술"
            }
        ],
        gov_projects: [
            {
                program_name: "TIPS 프로그램",
                project_name: "차세대 반도체 검사 AI 개발",
                type: "R&D",
                budget: "5억원",
                period: "2023.01 ~ 2024.12",
                role: "주관",
                summary: "미세 공정 수율 향상을 위한 AI 알고리즘 개발 및 솔루션화"
            }
        ],
        awards: [
            { name: "대한민국 인공지능 대상", issuer: "과기정통부", date: "2024-11-01" }
        ]
    },
    finance: {
        balance_sheets: [
            {
                year: "2024",
                total_assets: "50억",
                cash_equivalents: "10억",
                accounts_receivable: "5억",
                total_liabilities: "10억",
                current_liabilities: "5억",
                non_current_liabilities: "5억",
                total_equity: "40억",
                capital_stock: "5억",
                capital_surplus: "20억",
                retained_earnings: "15억"
            },
            {
                year: "2023",
                total_assets: "30억",
                cash_equivalents: "5억",
                accounts_receivable: "2억",
                total_liabilities: "5억",
                current_liabilities: "2억",
                non_current_liabilities: "3억",
                total_equity: "25억",
                capital_stock: "5억",
                capital_surplus: "15억",
                retained_earnings: "5억"
            }
        ],
        income_statements: [
            {
                year: "2024",
                revenue: "45억",
                operating_profit: "-5억",
                sga_expenses: "15억",
                marketing_expenses: "3억",
                labor_cost: "10억",
                rd_expenses: "5억",
                net_income: "-4억"
            },
            {
                year: "2023",
                revenue: "15억",
                operating_profit: "-10억",
                sga_expenses: "10억",
                marketing_expenses: "2억",
                labor_cost: "5억",
                rd_expenses: "3억",
                net_income: "-9억"
            }
        ],
        cash_flows: [
            {
                year: "2024",
                operating_cash_flow: "-10억",
                investing_cash_flow: "-5억",
                financing_cash_flow: "30억",
                net_cash_flow: "15억",
                ending_cash_balance: "20억"
            }
        ],
        common_stock_count: "200,000주",
        preferred_stock_count: "50,000주",
        burn_rate: "1.5억원/월",
        runway: "18개월",
        debt_ratio: "25%",
        investments: [
            {
                stage: "Series A",
                amount: "30억원",
                valuation: "150억원",
                investors: "A벤처스, B캐피탈",
                date: "2023-06-01"
            }
        ]
    },
    matching_needs: {
        needed_competencies: "반도체 장비 제조 파트너와의 협업\n해외(대만, 미국) 시장 진출을 위한 현지 네트워크",
        offered_competencies: "반도체 공정 데이터 분석 및 수율 최적화 컨설팅\nAI 검사 모듈 API 연동",
        preferred_collaboration: "S/W 라이선스 공급 및 유지보수 계약\n기술 제휴를 통한 공동 장비 개발",
        mn_jv_intention: "중장기적 M&A 검토 가능"
    }
};
