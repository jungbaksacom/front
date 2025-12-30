import React, { useMemo } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useMatching } from '../../context/MatchingContext';
import { MOCK_CHATS, MOCK_PROJECTS } from '../project/projectData';
import {
    FileText, CheckCircle2, MessageSquare, Mail,
    ArrowRight, PieChart, TrendingUp
} from 'lucide-react';
import { Link } from 'react-router-dom';

const AcceleratorDashboard = () => {
    const { user, currentOrg } = useAuth();
    const { getRequestsByOrg } = useMatching();

    // Mock Data for Accelerator
    const reports = [
        { id: 1, title: '2024년 상반기 딥테크 펀드 결성 보고서', date: '2024-03-15' },
        { id: 2, title: '포트폴리오사(B사) 시리즈 A 투자 검토', date: '2024-03-12' },
        { id: 3, title: '유망 스타트업(C사) IR 미팅 결과', date: '2024-03-10' },
        { id: 4, title: '개인투자조합 관리 규약 개정(안)', date: '2024-03-05' },
        { id: 5, title: '3월 데모데이 행사 기획 보고', date: '2024-02-28' },
    ];

    const funds = [
        { id: 1, name: 'KOC 제1호 개인투자조합', investors: 45 },
        { id: 2, name: 'KOC 딥테크 벤처투자조합 2호', investors: 12 },
        { id: 3, name: '초기창업 패키지 매칭 펀드', investors: 8 },
        { id: 4, name: '글로벌 진출 지원 펀드 1호', investors: 5 },
        { id: 5, name: '청년 창업사관학교 연계 투자조합', investors: 20 },
    ];

    const investments = [
        { id: 1, startup: '(주)퓨처로보틱스', amount: '3억원' },
        { id: 2, startup: '에이아이메딕스', amount: '1.5억원' },
        { id: 3, startup: '그린에너지솔루션', amount: '5억원' },
        { id: 4, startup: '스마트팜테크', amount: '1억원' },
        { id: 5, startup: '메타버스플랫폼', amount: '2억원' },
    ];

    const tasks = [
        { id: 1, title: '투자심의위원회 개최 준비', date: '2024-03-16', due: '2024-03-20', status: 'urgent' },
        { id: 2, title: '포트폴리오사 월간 성과 점검', date: '2024-03-15', due: '2024-03-18', status: 'in-progress' },
        { id: 3, title: '신규 LP 미팅 일정 조율', date: '2024-03-14', due: '2024-03-25', status: 'pending' },
        { id: 4, title: '조합원 총회 자료 발송', date: '2024-03-12', due: '2024-03-15', status: 'completed' },
        { id: 5, title: '분기별 운용 보고서 작성', date: '2024-03-11', due: '2024-03-31', status: 'in-progress' },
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
        { id: 1, title: '2024 VC 투자 시장 전망 및 트렌드', date: '2024-03-15' },
        { id: 2, title: '최근 3년 회수(Exit) 시장 분석 리포트', date: '2024-03-12' },
        { id: 3, title: '주요 LP 출자 사업 공고 요약', date: '2024-03-10' },
        { id: 4, title: '스타트업 밸류에이션 산정 기법 가이드', date: '2024-03-05' },
        { id: 5, title: '글로벌 벤처투자 동향: 동남아 시장', date: '2024-03-01' },
    ];

    return (
        <div className="pt-24 pb-20 container mx-auto px-4 md:px-6">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-slate-900">
                    {currentOrg?.name} 대시보드
                </h1>
                <p className="text-slate-500 mt-1">
                    성공적인 투자와 포트폴리오 성장을 지원합니다.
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

                {/* 펀드 리스트 */}
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                        <div className="flex items-center gap-2">
                            <PieChart className="w-5 h-5 text-emerald-600" />
                            <h2 className="font-bold text-slate-800">펀드 리스트</h2>
                        </div>
                        <Link to="/funds" className="text-xs font-medium text-slate-500 hover:text-emerald-600 flex items-center gap-1">
                            더보기 <ArrowRight className="w-3 h-3" />
                        </Link>
                    </div>
                    <div className="divide-y divide-slate-100">
                        {funds.map(item => (
                            <div key={item.id} className="p-4 hover:bg-slate-50 transition-colors flex justify-between items-center">
                                <div className="flex-1 min-w-0 pr-4">
                                    <h3 className="text-sm font-medium text-slate-900 truncate">
                                        {item.name}
                                    </h3>
                                </div>
                                <div className="text-xs text-slate-500 bg-emerald-50 text-emerald-700 px-2 py-1 rounded-full whitespace-nowrap">
                                    투자사 {item.investors}개
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* 투자사 리스트 (투자 기업 리스트) */}
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                        <div className="flex items-center gap-2">
                            <TrendingUp className="w-5 h-5 text-rose-600" />
                            <h2 className="font-bold text-slate-800">투자사(포트폴리오) 리스트</h2>
                        </div>
                        <Link to="/portfolio" className="text-xs font-medium text-slate-500 hover:text-rose-600 flex items-center gap-1">
                            더보기 <ArrowRight className="w-3 h-3" />
                        </Link>
                    </div>
                    <div className="divide-y divide-slate-100">
                        {investments.map(item => (
                            <div key={item.id} className="p-4 hover:bg-slate-50 transition-colors flex justify-between items-center">
                                <div className="flex-1 min-w-0 pr-4">
                                    <h3 className="text-sm font-medium text-slate-900 truncate">
                                        {item.startup}
                                    </h3>
                                </div>
                                <span className="text-sm font-semibold text-slate-700 whitespace-nowrap">{item.amount}</span>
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

export default AcceleratorDashboard;
