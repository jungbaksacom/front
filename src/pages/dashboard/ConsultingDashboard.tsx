import React, { useMemo } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useMatching } from '../../context/MatchingContext';
import { MOCK_CHATS, MOCK_PROJECTS } from '../project/projectData';
import {
    FileText, CheckCircle2, MessageSquare, Mail,
    ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

const ConsultingDashboard = () => {
    const { user, currentOrg } = useAuth();
    const { getRequestsByOrg } = useMatching();

    // Mock Data for Consulting
    const reports = [
        { id: 1, title: '2024년 팁스(TIPS) 선정 전략 보고서', date: '2024-03-15' },
        { id: 2, title: 'AI 기반 제조공정 최적화 기술 타당성 분석', date: '2024-03-12' },
        { id: 3, title: '스마트시티 실증단지 조성 사업 기획안', date: '2024-03-08' },
        { id: 4, title: '바이오 헬스케어 규제 샌드박스 신청서', date: '2024-03-05' },
        { id: 5, title: 'ESG 경영 진단 및 개선 컨설팅 결과 보고서', date: '2024-02-28' },
    ];

    const tasks = [
        { id: 1, title: '고객사(A사) 중간 보고회 준비', date: '2024-03-16', due: '2024-03-18', status: 'urgent' },
        { id: 2, title: '자문 계약서 검토 및 날인', date: '2024-03-15', due: '2024-03-19', status: 'in-progress' },
        { id: 3, title: '외부 전문가 풀(Pool) 업데이트', date: '2024-03-14', due: '2024-03-20', status: 'pending' },
        { id: 4, title: '3월 세미나 자료 디자인 마감', date: '2024-03-13', due: '2024-03-15', status: 'completed' },
        { id: 5, title: '주간 파트너 회의록 공유', date: '2024-03-11', due: '2024-03-11', status: 'completed' },
    ];

    // Aggregated Chat Events
    const chatEvents = useMemo(() => {
        const events: { id: string, room: string, event: string, date: string, timestamp: number, link: string }[] = [];

        // 1. Project Chat Events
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
                        link: `/venture-combination`
                    });
                }
            });
        });

        return events.sort((a, b) => b.timestamp - a.timestamp).slice(0, 5);
    }, [currentOrg, getRequestsByOrg]);

    const newsletters = [
        { id: 1, title: '2024년 중기부 R&D 지원사업 통합 공고 분석', date: '2024-03-15' },
        { id: 2, title: '글로벌 오픈이노베이션 트렌드 리포트', date: '2024-03-12' },
        { id: 3, title: '초기 창업기업을 위한 세무/회계 가이드', date: '2024-03-10' },
        { id: 4, title: '딥테크 스케일업 전략과 성공 사례', date: '2024-03-05' },
        { id: 5, title: '컨설턴트가 알아야 할 최신 AI 툴 10선', date: '2024-03-01' },
    ];

    return (
        <div className="pt-24 pb-20 container mx-auto px-4 md:px-6">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-slate-900">
                    {currentOrg?.name} 대시보드
                </h1>
                <p className="text-slate-500 mt-1">
                    전문가님, 오늘도 성공적인 컨설팅을 지원합니다.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* 기업/전문가 매칭 요청 */}
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                        <div className="flex items-center gap-2">
                            <FileText className="w-5 h-5 text-blue-600" />
                            <h2 className="font-bold text-slate-800">기업/전문가 매칭</h2>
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
                        {chatEvents.map(item => (
                            <div key={item.id} className="p-4 hover:bg-slate-50 transition-colors flex justify-between items-center">
                                <div className="flex-1 min-w-0 pr-4">
                                    <div className="flex justify-between mb-1">
                                        <h3 className="text-sm font-bold text-slate-900">
                                            {item.room}
                                        </h3>
                                        <span className="text-xs text-slate-400">{item.date}</span>
                                    </div>
                                    <p className="text-sm text-slate-600 truncate">
                                        {item.event}
                                    </p>
                                </div>
                            </div>
                        ))}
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

export default ConsultingDashboard;
