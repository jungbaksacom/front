// Types
export interface User {
    id: string;
    name: string;
    email: string;
    avatar?: string;
    role: 'internal' | 'external' | 'client';
}

export interface Project {
    id: string;
    title: string;
    type: '지원사업' | '투자유치' | '일반기획' | '용역사업';
    status: '진행중' | '검토필요' | '완료' | '지연';
    description: string;
    startDate: string;
    endDate: string;
    progress: number;
    participants: User[];
    clientInfo?: {
        company: string;
        contactName: string;
        contactEmail: string;
    };
    notices: number;
}

export interface Task {
    id: string;
    projectId: string;
    title: string;
    description?: string;
    assigneeId: string;
    status: 'todo' | 'in_progress' | 'review' | 'done';
    dueDate: string;
    priority: 'high' | 'medium' | 'low';
    notificationSettings?: {
        deadlines: number[]; // Days before deadline to notify
    };
}

export interface Schedule {
    id: string;
    projectId: string;
    title: string;
    description?: string;
    startTime: string;
    endTime: string;
    attendees: string[]; // User IDs
    location?: string;
    notificationSettings?: {
        reminders: number[]; // Minutes before start
    };
}

export interface FileItem {
    id: string;
    projectId: string;
    name: string;
    size: string;
    type: string;
    uploadedBy: string;
    uploadDate: string;
    url: string;
}

export interface ChatMessage {
    id: string;
    projectId: string;
    channel: string;
    senderId: string;
    content: string;
    timestamp: string;
    fileId?: string;
}

// Mock Data
export const MOCK_USERS: User[] = [
    { id: 'u1', name: '김대표', email: 'ceo@startup.com', role: 'internal', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix' },
    { id: 'u2', name: '이이사', email: 'cto@startup.com', role: 'internal', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka' },
    { id: 'u3', name: '박매니저', email: 'pm@startup.com', role: 'internal', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John' },
    { id: 'e1', name: '최컨설턴트', email: 'consultant@expert.com', role: 'external', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
    { id: 'c1', name: '정고객', email: 'client@company.com', role: 'client', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike' },
];

export const MOCK_PROJECTS: Project[] = [
    {
        id: 'p1',
        title: '2025년 초기창업패키지 도전',
        type: '지원사업',
        status: '진행중',
        description: '2025년도 초기창업패키지 선정을 위한 사업계획서 고도화 및 증빙자료 준비 프로젝트',
        startDate: '2025-01-01',
        endDate: '2025-02-28',
        progress: 35,
        participants: [MOCK_USERS[0], MOCK_USERS[2], MOCK_USERS[3]],
        notices: 2
    },
    {
        id: 'p2',
        title: '시리즈 A IR 자료 작성',
        type: '투자유치',
        status: '검토필요',
        description: '상반기 VC 라운딩을 위한 IR Deck 시나리오 기획 및 디자인',
        startDate: '2025-01-15',
        endDate: '2025-03-31',
        progress: 15,
        participants: [MOCK_USERS[0], MOCK_USERS[1]],
        notices: 0
    },
    {
        id: 'p3',
        title: 'A사 ERP 구축 용역',
        type: '용역사업',
        status: '지연',
        description: 'A사 내부 ERP 시스템 구축 및 임직원 교육',
        startDate: '2024-12-01',
        endDate: '2025-05-30',
        progress: 40,
        participants: [MOCK_USERS[1], MOCK_USERS[2]],
        clientInfo: {
            company: 'A사',
            contactName: '정고객',
            contactEmail: 'client@company.com'
        },
        notices: 5
    }
];

export const MOCK_TASKS: Task[] = [
    { id: 't1', projectId: 'p1', title: '시장조사 자료 취합', assigneeId: 'u3', status: 'done', dueDate: '2025-01-20', priority: 'medium' },
    { id: 't2', projectId: 'p1', title: '사업계획서 초안 작성', assigneeId: 'u3', status: 'in_progress', dueDate: '2025-01-25', priority: 'high', notificationSettings: { deadlines: [3, 1] } },
    { id: 't3', projectId: 'p1', title: '멘토링 신청', assigneeId: 'u1', status: 'todo', dueDate: '2025-01-22', priority: 'low' },
    { id: 't4', projectId: 'p2', title: '재무제표 정리', assigneeId: 'u2', status: 'todo', dueDate: '2025-02-10', priority: 'high' },
];

export const MOCK_SCHEDULES: Schedule[] = [
    { id: 's1', projectId: 'p1', title: '킥오프 미팅', startTime: '2025-01-02T10:00:00', endTime: '2025-01-02T11:00:00', attendees: ['u1', 'u2', 'u3'], location: '대회의실' },
    { id: 's2', projectId: 'p1', title: '멘토링 (최컨설턴트)', startTime: '2025-01-23T14:00:00', endTime: '2025-01-23T16:00:00', attendees: ['u1', 'e1'], location: 'Zoom', notificationSettings: { reminders: [60, 10] } },
];

export const MOCK_FILES: FileItem[] = [
    { id: 'f1', projectId: 'p1', name: '2024_시장동향보고서.pdf', size: '2.5MB', type: 'application/pdf', uploadedBy: 'u3', uploadDate: '2025-01-10', url: '#' },
    { id: 'f2', projectId: 'p1', name: '사업계획서_v0.1.docx', size: '1.2MB', type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', uploadedBy: 'u3', uploadDate: '2025-01-15', url: '#' },
];

export const MOCK_CHATS: ChatMessage[] = [
    { id: 'm1', projectId: 'p1', channel: 'general', senderId: 'u1', content: '이번주까지 시장조사 마무리 부탁드립니다.', timestamp: '2025-01-15T09:00:00' },
    { id: 'm2', projectId: 'p1', channel: 'general', senderId: 'u3', content: '네, 현재 경쟁사 분석 중입니다. 내일 오전 중으로 공유드리겠습니다.', timestamp: '2025-01-15T09:05:00' },
];
