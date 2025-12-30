export interface GovSupportProject {
    id: string;
    title: string;
    department: string; // 소관부처/지자체
    agency: string; // 사업수행기관
    period: string; // 신청기간
    status: '접수중' | '접수마감' | '예정';
    views: number;
    datePosted: string;
    overview: string;
    target: string; // 지원대상
    supportDetails: string; // 지원내용
    applicationMethod: string; // 신청방법
    inquiry: string; // 문의처
    attachments: { name: string; size: string }[];
    category: string; // 금융, 기술, 인력, 수출, 내수, 창업, 경영, 기타
}

export const MOCK_GOV_PROJECTS: GovSupportProject[] = [
    {
        id: 'PBLN_000000000116829',
        title: '[대구] 동구 2026년 중소기업 청년근로자 기숙사 임차비 지원사업 참여기업 모집 공고',
        department: '대구광역시',
        agency: '기초자치단체',
        period: '2025.12.16 ~ 2026.01.02',
        status: '접수중',
        views: 128,
        datePosted: '2025.12.16',
        category: '인력',
        overview: '관내 중소기업 청년근로자 주거지원을 통한 정주환경 개선으로 우수인력 확보, 청년고용 확대 등 기업경쟁력 강화 및 지역 경제 활성화에 기여하고자 합니다.',
        target: '대구광역시 동구 관내 입주 중소기업',
        supportDetails: '사업주가 사업장 소재지 내 공동주택(아파트, 빌라 등)을 임차하여 청년근로자에게 기숙사로 제공하는 경우 임차비 월 최대 30만원 한도 내 지원',
        applicationMethod: '이메일 접수 (yeseung@korea.kr)',
        inquiry: '동구청 일자리경제과 기업지원팀 053-662-2303',
        attachments: [
            { name: '2026년_기숙사임차비지원사업_공고문.pdf', size: '245KB' },
            { name: '신청서식.hwp', size: '48KB' }
        ]
    },
    {
        id: 'PBLN_000000000116799',
        title: '2026년 초기창업패키지 창업기업 모집 공고',
        department: '중소벤처기업부',
        agency: '창업진흥원',
        period: '2025.12.15 ~ 2026.01.15',
        status: '접수중',
        views: 3450,
        datePosted: '2025.12.15',
        category: '창업',
        overview: '유망 창업아이템 및 고급기술을 보유한 초기창업기업을 대상으로 사업 안정화와 성장을 지원합니다.',
        target: '창업 3년 이내 초기창업기업',
        supportDetails: '사업화 자금(최대 1억원) 및 특화 프로그램 지원',
        applicationMethod: 'K-Startup 누리집 온라인 접수',
        inquiry: '중소기업통합콜센터 1357',
        attachments: [
            { name: '2026_초기창업패키지_모집공고.pdf', size: '512KB' }
        ]
    },
    {
        id: 'PBLN_000000000116788',
        title: '2025년도 스마트공장 구축 및 고도화 사업 공고',
        department: '중소벤처기업부',
        agency: '스마트제조혁신추진단',
        period: '2025.12.01 ~ 2025.12.31',
        status: '접수마감',
        views: 5120,
        datePosted: '2025.12.01',
        category: '기술',
        overview: '중소·중견기업 제조현장의 경쟁력 제고를 위해 스마트공장 구축 및 고도화를 지원해 드리는 사업입니다.',
        target: '국내 중소·중견 제조기업',
        supportDetails: '스마트공장 구축 및 고도화에 필요한 솔루션 및 연동 설비 도입 지원',
        applicationMethod: '스마트공장 사업관리시스템(smart-factory.kr) 온라인 접수',
        inquiry: '사업 문의 1357',
        attachments: []
    },
    {
        id: 'PBLN_000000000116755',
        title: '2026년 글로벌 강소기업 1000+ 프로젝트 참여기업 모집',
        department: '중소벤처기업부',
        agency: '중소벤처기업진흥공단',
        period: '2026.01.10 ~ 2026.02.10',
        status: '예정',
        views: 890,
        datePosted: '2025.12.16',
        category: '수출',
        overview: '수출 잠재력이 높은 유망 중소기업을 발굴하여 글로벌 선도기업으로 육성하기 위한 프로젝트입니다.',
        target: '직수출실적 500만불 이상인 중소기업',
        supportDetails: '해외마케팅, 금융/보증 우대, R&D 가점 등 연계 지원',
        applicationMethod: '수출바우처 홈페이지 온라인 신청',
        inquiry: '중소벤처기업진흥공단 055-751-9000',
        attachments: [
            { name: '사업안내자료.pdf', size: '1.2MB' }
        ]
    },
    {
        id: 'PBLN_000000000116742',
        title: '[서울] 2026년 하이서울기업 인증 모집',
        department: '서울특별시',
        agency: '서울산업진흥원',
        period: '2025.12.20 ~ 2026.01.20',
        status: '접수중',
        views: 210,
        datePosted: '2025.12.16',
        category: '경영',
        overview: '서울 소재 우수 중소기업을 발굴하여 하이서울기업으로 인증하고 성장을 지원합니다.',
        target: '서울 소재 중소기업',
        supportDetails: '하이서울기업 인증마크 사용, 네트워킹, 홍보 지원',
        applicationMethod: 'SBA 홈페이지 온라인 접수',
        inquiry: 'SBA 기업육성팀 02-2222-3333',
        attachments: []
    }
];
