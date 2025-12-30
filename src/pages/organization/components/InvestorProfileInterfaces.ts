
// === A. 투자자 개요 (Investor Overview) ===
export interface InvestorOverview {
    organization_name: string;     // 법인명
    business_number: string;      // 사업자등록번호
    investor_type: string;        // 투자사 구분 (AC, VC, CVC 등)
    registration_number: string;  // 등록번호
    ceo_name: string;             // 대표자명
    founded_date: string;         // 설립일
    homepage: string;             // 홈페이지

    // A-1. 사업장 (Workplace) - NEW
    workplaces: InvestorWorkplace[];

    // A-2. 경영진 (Management) - NEW
    executives: InvestorExecutive[];

    // A-3. 매칭 담당자 (Matching Contact) - NEW
    contact_name: string;
    contact_title: string;
    contact_email: string;
    contact_phone: string;
}

export interface InvestorWorkplace {
    address: string;              // 소재지(주소)
}

export interface InvestorExecutive {
    name: string;                 // 임원 성명
    title: string;                // 직책
    expertise: string[];          // 전문분야 (Array)
    career_highlights: string[];  // 주요 경력 (Array)
}

// === B. 운용 자산 및 전략 (Assets & Strategy) ===
export interface InvestorAssets {
    total_aum: string;            // 총 운용자산(AUM)
    funds: InvestorFund[];        // 펀드 리스트
}

export interface InvestorFund {
    fund_name: string;            // 펀드명
    vintage_year: string;         // 결성년도
    amount: string;               // 규모
    status: string;               // 상태 (운용중, 청산 등)
}

export interface InvestorStrategy {
    ticket_size: string;          // 투자 티켓 규모
    primary_stages: string[];     // 주력 투자 단계
    core_sectors: string;         // 핵심 투자 분야
    acceleration_programs: string;// 육성 프로그램
    follow_on_policy: string;     // 팔로온(Follow-on) 정책 - NEW
}

// === C. 포트폴리오 및 실적 (Portfolio & Performance) ===
export interface InvestorPortfolio {
    investments: InvestorInvestment[]; // 주요 투자 기업
    exits: InvestorExit[];             // 회수(Exit) 성과 - NEW
}

export interface InvestorInvestment {
    company_name: string;         // 기업명
    investment_date: string;      // 투자 시기
    stage: string;                // 단계
    amount: string;               // 금액
}

export interface InvestorExit {
    company_name: string;         // 기업명
    exit_type: string;            // 회수 방식 (IPO, M&A 등)
    performance: string;          // 투자성과 (ROI, IRR 등)
}

// === D. 팀 구성 (Team) ===
export interface InvestorTeam {
    key_reviewers: InvestorReviewer[]; // 핵심 심사역 - NEW
}

export interface InvestorReviewer {
    name: string;                 // 이름
    assigned_funds: string;       // 담당 펀드/포트폴리오
    phone: string;                // 회사 전화번호
    email: string;                // 이메일
}

// === E. IR 선호 및 매칭 니즈 (Matching Needs) ===
export interface InvestorMatchingNeeds {
    preferred_sectors: string;    // 희망 산업군
    requirements: string;         // 필수 요건
    review_process: string;       // 검토 프로세스
    exclusions: string;           // 제외 대상 - NEW
}

// === Root Interface ===
export interface InvestorProfile {
    overview: InvestorOverview;
    assets: InvestorAssets;
    strategy: InvestorStrategy;
    portfolio: InvestorPortfolio;
    team: InvestorTeam;
    matching_needs: InvestorMatchingNeeds;
}

// === MOCK DATA ===
export const MOCK_INVESTOR_PROFILE: InvestorProfile = {
    overview: {
        organization_name: "(주)에이벤처스",
        business_number: "123-45-67890",
        investor_type: "벤처캐피탈 (VC)",
        registration_number: "제 2018-45호",
        ceo_name: "김진우",
        founded_date: "2018-10-15",
        homepage: "https://www.aventures.co.kr",
        workplaces: [
            { address: "서울시 강남구 테헤란로 123, 15층" }
        ],
        executives: [
            {
                name: "이승희",
                title: "파트너",
                expertise: ["ICT 서비스", "플랫폼", "핀테크"],
                career_highlights: ["前 카카오 인베스트먼트 상무", "SoftBank Ventures 수석팀장"]
            }
        ],
        contact_name: "정민지",
        contact_title: "투자본부 팀장",
        contact_email: "mj.jung@aventures.co.kr",
        contact_phone: "02-1234-5678"
    },
    assets: {
        total_aum: "3,500억원",
        funds: [
            { fund_name: "에이벤처스 제1호 소부장 투자조합", vintage_year: "2020", amount: "500억원", status: "운용중" },
            { fund_name: "에이벤처스 스마트 씨앤씨 투자조합", vintage_year: "2022", amount: "1,200억원", status: "운용중" }
        ]
    },
    strategy: {
        ticket_size: "5억원 ~ 50억원",
        primary_stages: ["Seed", "Series A", "Series B"],
        core_sectors: "ICT 기반 플랫폼, 바이오/헬스케어, 스마트 제조, 컨텐츠/미디어",
        acceleration_programs: "에이-업(A-Up) 엑셀러레이팅 프로그램 연 2회 운영",
        follow_on_policy: "A라운드 투자 기업 중 성과 지표 달성 시 B라운드 50% 이상 후속 투자 참여 원칙"
    },
    portfolio: {
        investments: [
            { company_name: "드롭박스 코리아", investment_date: "2021.03", stage: "Series A", amount: "20억원" },
            { company_name: "뷰노AI", investment_date: "2022.06", stage: "Series B", amount: "35억원" }
        ],
        exits: [
            { company_name: "고피자", exit_type: "M&A", performance: "ROI 4.5x" }
        ]
    },
    team: {
        key_reviewers: [
            {
                name: "박철수",
                assigned_funds: "에이벤처스 스마트 씨앤씨 투자조합",
                phone: "02-1234-5679",
                email: "cs.park@aventures.co.kr"
            }
        ]
    },
    matching_needs: {
        preferred_sectors: "SaaS, AI 솔루션, 이커머스 인프라",
        requirements: "법인 설립 3년 이내, 월 매출 5천만원 이상 또는 유의미한 트래픽 보유",
        review_process: "서류 검토(1주) -> 1차 미팅(팀 인터뷰) -> 2차 미팅(심사역 PT) -> 투자심의위원회",
        exclusions: "도박/유흥 관련 사행성 산업, 단순 유통업, 국세/지방세 체납 기업"
    }
};
