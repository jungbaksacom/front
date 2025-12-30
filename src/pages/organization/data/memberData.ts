// Member data types and mock data for organization member management

export interface Member {
    id: string;
    name: string;
    email: string;
    department: string;
    position: string;
    responsibility: string;
    phone: string;
    officePhone: string;
    role: 'admin' | 'member';
    status: 'active' | 'inactive';
    joinedAt: string;
    avatar?: string;
}

export interface JoinRequest {
    id: string;
    name: string;
    email: string;
    department?: string;
    position?: string;
    responsibility?: string;
    phone?: string;
    requestedAt: string;
    status: 'pending' | 'approved' | 'rejected';
}

// Mock active members
export const mockMembers: Member[] = [
    {
        id: 'm1',
        name: '홍길동',
        email: 'hong@worldview.ai',
        department: '전략기획팀',
        position: 'CTO',
        responsibility: '기술 총괄 및 시스템 아키텍처 설계',
        phone: '010-1234-5678',
        officePhone: '02-1234-5678',
        role: 'admin',
        status: 'active',
        joinedAt: '2023-01-15',
        avatar: 'https://ui-avatars.com/api/?name=Hong+GilDong&background=0284c7&color=fff'
    },
    {
        id: 'm2',
        name: '김영희',
        email: 'kim@worldview.ai',
        department: '개발팀',
        position: '팀장',
        responsibility: '프론트엔드 개발 및 팀 관리',
        phone: '010-2345-6789',
        officePhone: '02-1234-5679',
        role: 'member',
        status: 'active',
        joinedAt: '2023-03-20',
        avatar: 'https://ui-avatars.com/api/?name=Kim+YH&background=7c3aed&color=fff'
    },
    {
        id: 'm3',
        name: '이철수',
        email: 'lee@worldview.ai',
        department: '개발팀',
        position: '선임 개발자',
        responsibility: '백엔드 API 개발 및 데이터베이스 설계',
        phone: '010-3456-7890',
        officePhone: '02-1234-5680',
        role: 'member',
        status: 'active',
        joinedAt: '2023-05-10',
        avatar: 'https://ui-avatars.com/api/?name=Lee+CS&background=059669&color=fff'
    },
    {
        id: 'm4',
        name: '박민수',
        email: 'park@worldview.ai',
        department: '마케팅팀',
        position: '과장',
        responsibility: '디지털 마케팅 전략 수립 및 실행',
        phone: '010-4567-8901',
        officePhone: '02-1234-5681',
        role: 'member',
        status: 'active',
        joinedAt: '2023-07-01',
        avatar: 'https://ui-avatars.com/api/?name=Park+MS&background=dc2626&color=fff'
    },
    {
        id: 'm5',
        name: '정수진',
        email: 'jung@worldview.ai',
        department: '재무팀',
        position: '대리',
        responsibility: '재무 관리 및 회계 업무',
        phone: '010-5678-9012',
        officePhone: '02-1234-5682',
        role: 'member',
        status: 'active',
        joinedAt: '2023-09-15',
        avatar: 'https://ui-avatars.com/api/?name=Jung+SJ&background=ea580c&color=fff'
    }
];

// Mock inactive (left) members
export const mockInactiveMembers: Member[] = [
    {
        id: 'm6',
        name: '최지훈',
        email: 'choi@worldview.ai',
        department: '개발팀',
        position: '주임',
        responsibility: 'QA 및 테스트 자동화',
        phone: '010-6789-0123',
        officePhone: '02-1234-5683',
        role: 'member',
        status: 'inactive',
        joinedAt: '2023-02-01',
        avatar: 'https://ui-avatars.com/api/?name=Choi+JH&background=64748b&color=fff'
    },
    {
        id: 'm7',
        name: '강미래',
        email: 'kang@worldview.ai',
        department: '디자인팀',
        position: '사원',
        responsibility: 'UI/UX 디자인',
        phone: '010-7890-1234',
        officePhone: '02-1234-5684',
        role: 'member',
        status: 'inactive',
        joinedAt: '2023-04-10',
        avatar: 'https://ui-avatars.com/api/?name=Kang+MR&background=64748b&color=fff'
    }
];

// Mock join requests (Scenario C)
export const mockJoinRequests: JoinRequest[] = [
    {
        id: 'jr1',
        name: '윤서연',
        email: 'yoon@example.com',
        department: '영업팀',
        position: '사원',
        responsibility: '신규 고객 발굴 및 영업 지원',
        phone: '010-1111-2222',
        requestedAt: '2024-12-15T09:30:00',
        status: 'pending'
    },
    {
        id: 'jr2',
        name: '임동혁',
        email: 'lim@example.com',
        department: '개발팀',
        position: '인턴',
        responsibility: '프론트엔드 개발 보조',
        phone: '010-3333-4444',
        requestedAt: '2024-12-16T14:20:00',
        status: 'pending'
    },
    {
        id: 'jr3',
        name: '송하늘',
        email: 'song@example.com',
        department: '기획팀',
        position: '주임',
        responsibility: '서비스 기획 및 프로젝트 관리',
        phone: '010-5555-6666',
        requestedAt: '2024-12-17T11:45:00',
        status: 'pending'
    }
];
