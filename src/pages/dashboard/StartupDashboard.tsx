import React, { useMemo } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useMatching } from '../../context/MatchingContext';
import { MOCK_CHATS, MOCK_PROJECTS } from '../project/projectData';
import {
    FileText, Calendar, MessageSquare, Mail,
    ArrowRight, Clock, CheckCircle2, MoreHorizontal
} from 'lucide-react';
import { Link } from 'react-router-dom';

const StartupDashboard = () => {
    const { user, currentOrg } = useAuth();
    const { getRequestsByOrg } = useMatching();

    // Mock Data
    const reports = [
        { id: 1, title: '2024년 초기창업패키지 사업계획서 초안', date: '2024-03-15' },
        { id: 2, title: '시장 조사 및 경쟁사 분석 보고서', date: '2024-03-10' },
        { id: 3, title: '시리즈 A 투자 유치 제안서', date: '2024-03-01' },
        { id: 4, title: 'Q1 마케팅 전략 기획안', date: '2024-02-28' },
        { id: 5, title: '핵심 지표(KPI) 성과 보고서', date: '2024-02-20' },
    ];

    const tasks = [
        { id: 1, title: '정부지원사업 서류 보완', date: '2024-03-16', due: '2024-03-20', status: 'urgent' },
        { id: 2, title: '멘토링 일정 조율', date: '2024-03-15', due: '2024-03-18', status: 'in-progress' },
        { id: 3, title: '서비스 랜딩페이지 기획', date: '2024-03-14', due: '2024-03-25', status: 'pending' },
        { id: 4, title: '재무제표 결산 확인', date: '2024-03-12', due: '2024-03-15', status: 'completed' },
        { id: 5, title: '팀원 주간 업무 보고', date: '2024-03-11', due: '2024-03-15', status: 'completed' },
    ];

    // Aggregated Chat Events
    const chatEvents = useMemo(() => {
        const events: { id: string, room: string, event: string, date: string, timestamp: number, link: string }[] = [];

        // 1. Project Chat Events
        // Filter projects current user is involved in (Simplification: all mock projects for demo)
        MOCK_PROJECTS.forEach(project => {
            const projectChats = MOCK_CHATS.filter(c => c.projectId === project.id);
            if (projectChats.length > 0) {
                const lastMsg = projectChats[projectChats.length - 1]; // Assuming sorted
                events.push({
                    id: `proj_${lastMsg.id}`,
                    room: project.title,
                    event: lastMsg.content,
                    date: new Date(lastMsg.timestamp).toLocaleDateString(),
                    timestamp: new Date(lastMsg.timestamp).getTime(),
                    link: `/project/${project.id}`
                });
            }
        });

        // 2. Collaboration Chat Events (from MatchingContext)
        const myRequests = getRequestsByOrg(currentOrg?.id || '');
        myRequests.forEach(req => {
            req.collaborationChats?.forEach(chat => {
                if (chat.messages.length > 0) {
                    const lastMsg = chat.messages[chat.messages.length - 1];
                    events.push({
                        id: `collab_${chat.id}`,
                        room: `[협업] ${chat.targetProfile.title}`,
                        event: lastMsg.text,
                        date: new Date(lastMsg.timestamp).toLocaleDateString(),
                        timestamp: lastMsg.timestamp,
                        link: `/venture-combination` // Ideally should link to specific chat
                    });
                }
            });
        });

        // Sort by timestamp desc and take top 5
        return events.sort((a, b) => b.timestamp - a.timestamp).slice(0, 5);
    }, [currentOrg, getRequestsByOrg]);

    const newsletters = [
        { id: 1, title: '스타트업 최신 투자 트렌드 (3월 2주차)', date: '2024-03-15' },
        { id: 2, title: '[지원사업] 2024년 창업도약패키지 공고 요약', date: '2024-03-14' },
        { id: 3, title: 'SaaS 비즈니스 모델 성공 사례 분석', date: '2024-03-10' },
        { id: 4, title: '초기 스타트업을 위한 인사/노무 가이드', date: '2024-03-08' },
        { id: 5, title: '글로벌 진출 전략: 북미 시장 리포트', date: '2024-03-05' },
    ];

    return (
        <div className="pt-24 pb-20 container mx-auto px-4 md:px-6">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-slate-900">
                    {currentOrg?.name} 대시보드
                </h1>
                <p className="text-slate-500 mt-1">
                    안녕하세요, {user?.name}님. 오늘의 주요 업데이트를 확인하세요.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* 컨설팅 요청 */}
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                        <div className="flex items-center gap-2">
                            <FileText className="w-5 h-5 text-blue-600" />
                            <h2 className="font-bold text-slate-800">컨설팅 요청</h2>
                        </div>
                        <Link to="/reports" className="text-xs font-medium text-slate-500 hover:text-blue-600 flex items-center gap-1">
                            더보기 <ArrowRight className="w-3 h-3" />
                        </Link>
                    </div>
                    <div className="divide-y divide-slate-100">
                        {reports.map(item => (
                            <div key={item.id} className="p-4 hover:bg-slate-50 transition-colors flex justify-between items-center group">
                                <div className="flex-1 min-w-0 pr-4">
                                    <h3 className="text-sm font-medium text-slate-900 truncate group-hover:text-blue-600 transition-colors">
                                        {item.title}
                                    </h3>
                                </div>
                                <span className="text-xs text-slate-400 whitespace-nowrap">{item.date}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* 프로젝트 스페이스 업무 */}
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                        <div className="flex items-center gap-2">
                            <CheckCircle2 className="w-5 h-5 text-green-600" />
                            <h2 className="font-bold text-slate-800">프로젝트 스페이스 업무</h2>
                        </div>
                        <Link to="/projects" className="text-xs font-medium text-slate-500 hover:text-green-600 flex items-center gap-1">
                            더보기 <ArrowRight className="w-3 h-3" />
                        </Link>
                    </div>
                    <div className="divide-y divide-slate-100">
                        {tasks.map(item => (
                            <div key={item.id} className="p-4 hover:bg-slate-50 transition-colors flex justify-between items-center">
                                <div className="flex-1 min-w-0 pr-4">
                                    <h3 className="text-sm font-medium text-slate-900 truncate">
                                        {item.title}
                                    </h3>
                                    <div className="flex items-center gap-2 mt-1">
                                        <span className="text-xs text-slate-400">생성: {item.date}</span>
                                        <span className="text-xs text-slate-300">|</span>
                                        <span className={`text-xs px-1.5 py-0.5 rounded ${item.status === 'urgent' ? 'bg-red-50 text-red-600' :
                                            item.status === 'pending' ? 'bg-amber-50 text-amber-600' :
                                                'bg-slate-100 text-slate-500'
                                            }`}>
                                            마감: {item.due}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* 채팅 신규 이벤트 */}
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                        <div className="flex items-center gap-2">
                            <MessageSquare className="w-5 h-5 text-indigo-600" />
                            <h2 className="font-bold text-slate-800">채팅 신규 이벤트</h2>
                        </div>
                        <Link to="/chat" className="text-xs font-medium text-slate-500 hover:text-indigo-600 flex items-center gap-1">
                            더보기 <ArrowRight className="w-3 h-3" />
                        </Link>
                    </div>
                    <div className="divide-y divide-slate-100">
                        {chatEvents.length === 0 ? (
                            <div className="p-8 text-center text-slate-400 text-sm">
                                최근 대화 내역이 없습니다.
                            </div>
                        ) : (
                            chatEvents.map(item => (
                                <Link to={item.link} key={item.id} className="block p-4 hover:bg-slate-50 transition-colors">
                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between mb-1">
                                            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                                                {item.room}
                                                {item.id.startsWith('collab_') && <span className="text-[10px] bg-indigo-100 text-indigo-700 px-1.5 rounded-full">협업</span>}
                                            </h3>
                                            <span className="text-xs text-slate-400">{item.date}</span>
                                        </div>
                                        <p className="text-sm text-slate-600 truncate">
                                            {item.event}
                                        </p>
                                    </div>
                                </Link>
                            ))
                        )}
                    </div>
                </div>

                {/* 맞춤 뉴스레터 */}
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                        <div className="flex items-center gap-2">
                            <Mail className="w-5 h-5 text-purple-600" />
                            <h2 className="font-bold text-slate-800">맞춤 뉴스레터</h2>
                        </div>
                        <Link to="/newsletters" className="text-xs font-medium text-slate-500 hover:text-purple-600 flex items-center gap-1">
                            더보기 <ArrowRight className="w-3 h-3" />
                        </Link>
                    </div>
                    <div className="divide-y divide-slate-100">
                        {newsletters.map(item => (
                            <div key={item.id} className="p-4 hover:bg-slate-50 transition-colors flex justify-between items-center group">
                                <div className="flex-1 min-w-0 pr-4">
                                    <h3 className="text-sm font-medium text-slate-900 truncate group-hover:text-purple-600 transition-colors">
                                        {item.title}
                                    </h3>
                                </div>
                                <span className="text-xs text-slate-400 whitespace-nowrap">{item.date}</span>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default StartupDashboard;
