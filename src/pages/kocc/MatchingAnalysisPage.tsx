import { useState } from 'react';
import { useMatching, type MatchingRequest } from '../../context/MatchingContext';
import { Search, User, Bot, Send, ArrowLeft, Wand2, BookOpen, Share2, History } from 'lucide-react';

export const MatchingAnalysisPage = () => {
    const { requests, updateReport, updateRequestStatus } = useMatching();
    const [selectedRequest, setSelectedRequest] = useState<MatchingRequest | null>(null);
    const [view, setView] = useState<'list' | 'detail' | 'report'>('list');
    const [reportContent, setReportContent] = useState('');
    const [editPrompt, setEditPrompt] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [showVersionHistory, setShowVersionHistory] = useState(false);

    // Filter only requests that are 'analyzing' or 'completed'
    const queue = requests.filter(r => r.status === 'analyzing' || r.status === 'completed');

    const handleSelectRequest = (req: MatchingRequest) => {
        setSelectedRequest(req);
        setView('detail');
    };

    const handleStartReport = () => {
        if (!selectedRequest) return;
        // Load existing report or template
        const initialContent = selectedRequest.report?.content ||
            `# [매칭 보고서] ${selectedRequest.title}

## 1. 개요
* **의뢰 기업**: (주)월드뷰에이아이
* **요청 일자**: ${new Date(selectedRequest.createdAt).toLocaleDateString()}
* **분석 목적**: 

## 2. 문제 상황 분석
* (AI 분석 내용이 여기에 들어갑니다)

## 3. 추천 전문가/기업 리스트
| 순위 | 기업명 | 적합도 | 주요 강점 |
| :-- | :--- | :--- | :--- |
| 1 |  |  |  |
| 2 |  |  |  |
| 3 |  |  |  |

## 4. 제언
`;
        setReportContent(initialContent);
        setView('report');
    };

    const handleAiEdit = () => {
        if (!editPrompt.trim()) return;
        setIsGenerating(true);
        setTimeout(() => {
            // Mock AI Modification
            const newContent = reportContent + `\n\n> [AI 수정 반영]: ${editPrompt}\n\n추가된 분석 내용...`;
            setReportContent(newContent);
            setIsGenerating(false);
            setEditPrompt('');
        }, 1500);
    };

    const handleSaveVersion = () => {
        if (!selectedRequest) return;
        updateReport(selectedRequest.id, reportContent, 0.1);
        alert("버전이 저장되었습니다.");
    };

    const handleFinalShare = () => {
        if (!selectedRequest) return;
        updateReport(selectedRequest.id, reportContent, 1.0); // Major version
        updateRequestStatus(selectedRequest.id, 'completed');
        alert("최종 보고서가 의뢰인에게 공유되었습니다.");
        setView('list');
    };

    const handleLoadVersion = (versionContent: string) => {
        setReportContent(versionContent);
        setShowVersionHistory(false);
    };

    if (view === 'list') {
        return (
            <div className="container mx-auto max-w-7xl py-8 px-4">
                <div className="mb-8">
                    <h1 className="text-2xl font-bold text-slate-900 mb-2">매칭 의뢰 분석</h1>
                    <p className="text-slate-500">접수된 컨설팅 요청을 분석하고 매칭 보고서를 작성합니다.</p>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-slate-200">
                    <div className="p-4 border-b border-gray-100 flex gap-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                            <input type="text" placeholder="기업명, 의뢰 제목 검색" className="w-full pl-10 pr-4 py-2 border rounded-lg text-sm" />
                        </div>
                    </div>
                    <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 text-slate-500 font-medium">
                            <tr>
                                <th className="p-4">상태</th>
                                <th className="p-4">의뢰 기업</th>
                                <th className="p-4">의뢰 제목</th>
                                <th className="p-4">접수 일시</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {queue.length === 0 ? (
                                <tr>
                                    <td colSpan={4} className="p-8 text-center text-slate-500">접수된 의뢰가 없습니다.</td>
                                </tr>
                            ) : queue.map(req => (
                                <tr key={req.id} className="hover:bg-slate-50 transition-colors">
                                    <td className="p-4">
                                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${req.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-indigo-100 text-indigo-700'}`}>
                                            {req.status === 'completed' ? '완료' : '신규'}
                                        </span>
                                    </td>
                                    <td className="p-4 font-medium text-slate-900">(주)월드뷰에이아이</td>
                                    <td className="p-4">
                                        <button
                                            onClick={() => handleSelectRequest(req)}
                                            className="text-primary-600 hover:text-primary-700 font-medium hover:underline text-left"
                                        >
                                            {req.title}
                                        </button>
                                    </td>
                                    <td className="p-4 text-slate-400">{new Date(req.createdAt).toLocaleDateString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        );
    }

    if (view === 'detail') {
        return (
            <div className="container mx-auto max-w-5xl py-8 px-4">
                <button onClick={() => setView('list')} className="flex items-center gap-2 text-slate-500 hover:text-slate-900 mb-6 transition-colors font-medium w-fit">
                    <ArrowLeft size={18} /> 목록으로 돌아가기
                </button>

                <div className="space-y-6">
                    {/* Top: Report Writing Section - Compact */}
                    <div className="bg-white border border-slate-200 rounded-xl p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center">
                                <Wand2 size={20} />
                            </div>
                            <div>
                                <h2 className="text-lg font-bold text-slate-900">매칭 보고서 작성</h2>
                                <p className="text-xs text-slate-500">의뢰 내용 분석 및 파트너 후보 도출</p>
                            </div>
                        </div>

                        <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 mb-4">
                            <h4 className="font-bold text-xs text-slate-700 mb-2">1차 분석 결과 (자동)</h4>
                            <div className="space-y-1.5 text-xs">
                                <div className="flex justify-between">
                                    <span className="text-slate-500">핵심 키워드</span>
                                    <span className="font-medium text-slate-900">반도체, 식각공정, 자동화</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-500">추천 카테고리</span>
                                    <span className="font-medium text-slate-900">기술 컨설팅 &gt; R&D 협력</span>
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={handleStartReport}
                            className="w-full py-3 bg-primary-600 text-white rounded-lg font-bold hover:bg-primary-700 shadow-sm transition-all flex items-center justify-center gap-2"
                        >
                            <BookOpen size={18} />
                            매칭 보고서 작성 시작
                        </button>
                    </div>

                    {/* Bottom: Request Context (Chat History) */}
                    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                        <div className="p-4 border-b border-slate-100 bg-slate-50">
                            <h3 className="font-bold text-slate-900">의뢰 내용 (채팅 기록)</h3>
                        </div>
                        <div className="p-6 space-y-4 bg-slate-50 max-h-[600px] overflow-y-auto">
                            {selectedRequest?.chatHistory.map((msg) => (
                                <div key={msg.id} className={`flex gap-3 ${msg.sender === 'user' ? '' : ''}`}>
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.sender === 'user' ? 'bg-slate-200' : 'bg-indigo-100'}`}>
                                        {msg.sender === 'user' ? <User size={16} /> : <Bot size={16} />}
                                    </div>
                                    <div className="flex-1">
                                        <div className="bg-white p-4 rounded-xl border border-slate-200 text-sm shadow-sm">
                                            <p className="text-slate-600 font-bold text-xs mb-2">{msg.sender === 'user' ? '(주)월드뷰에이아이' : 'AI Bot'}</p>
                                            <p className="text-slate-800 whitespace-pre-wrap">{msg.text}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (view === 'report') {
        return (
            <div className="container mx-auto max-w-7xl py-8 px-4 h-[calc(100vh-64px)] flex flex-col">
                <div className="flex items-center justify-between mb-4">
                    <button onClick={() => setView('detail')} className="flex items-center gap-2 text-slate-500 hover:text-slate-900 font-medium">
                        <ArrowLeft size={18} /> 상세 화면으로
                    </button>
                    <div className="flex items-center gap-3">
                        <span className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded-full">
                            v{selectedRequest?.report?.currentVersion?.toFixed(1) || '0.0'} (Draft)
                        </span>
                        <button
                            onClick={() => setShowVersionHistory(!showVersionHistory)}
                            className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg text-sm font-bold hover:bg-slate-50 flex items-center gap-2"
                        >
                            <History size={16} /> 버전 기록 ({selectedRequest?.report?.history?.length || 0})
                        </button>
                        <button
                            onClick={handleSaveVersion}
                            className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg text-sm font-bold hover:bg-slate-50 flex items-center gap-2"
                        >
                            <History size={16} /> 저장 (v0.1)
                        </button>
                        <button
                            onClick={handleFinalShare}
                            className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-bold hover:bg-green-700 flex items-center gap-2 shadow-sm"
                        >
                            <Share2 size={16} /> 최종본 공유 (완료처리)
                        </button>
                    </div>
                </div>

                <div className="flex-1 flex gap-6 overflow-hidden">
                    {/* Version History Sidebar */}
                    {showVersionHistory && (
                        <div className="w-80 bg-white border border-slate-200 rounded-xl flex flex-col shadow-sm">
                            <div className="p-4 border-b border-slate-100 bg-slate-50">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2 font-bold text-slate-900">
                                        <History size={18} /> 버전 기록
                                    </div>
                                    <button
                                        onClick={() => setShowVersionHistory(false)}
                                        className="text-slate-400 hover:text-slate-600"
                                    >
                                        ✕
                                    </button>
                                </div>
                            </div>
                            <div className="flex-1 overflow-y-auto p-4 space-y-3">
                                {selectedRequest?.report?.history?.length === 0 ? (
                                    <p className="text-sm text-slate-500 text-center py-8">저장된 버전이 없습니다.</p>
                                ) : (
                                    selectedRequest?.report?.history?.slice().reverse().map((ver, idx) => (
                                        <div key={idx} className="bg-slate-50 p-4 rounded-lg border border-slate-200 hover:border-primary-300 transition-colors">
                                            <div className="flex items-start justify-between mb-2">
                                                <div>
                                                    <span className="font-bold text-sm text-slate-900">v{ver.version.toFixed(1)}</span>
                                                    <p className="text-xs text-slate-500 mt-1">
                                                        {new Date(ver.timestamp).toLocaleString('ko-KR')}
                                                    </p>
                                                </div>
                                                <button
                                                    onClick={() => handleLoadVersion(ver.content)}
                                                    className="px-3 py-1 bg-primary-600 text-white text-xs rounded hover:bg-primary-700 font-medium"
                                                >
                                                    불러오기
                                                </button>
                                            </div>
                                            <p className="text-xs text-slate-600 line-clamp-2 mt-2">
                                                {ver.content.substring(0, 80)}...
                                            </p>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    )}

                    {/* Editor Main */}
                    <div className="flex-1 bg-white border border-slate-200 rounded-xl shadow-sm flex flex-col">
                        <div className="border-b border-slate-100 p-3 flex gap-2 overflow-x-auto">
                            {['H1', 'H2', 'Bold', 'List', 'Table'].map(tool => (
                                <button key={tool} className="px-3 py-1.5 bg-slate-50 hover:bg-slate-100 rounded text-xs font-medium text-slate-600 border border-slate-200">
                                    {tool}
                                </button>
                            ))}
                        </div>
                        <textarea
                            className="flex-1 w-full p-8 outline-none resize-none font-mono text-sm leading-relaxed text-slate-800"
                            value={reportContent}
                            onChange={(e) => setReportContent(e.target.value)}
                        />
                    </div>

                    {/* AI Assistant Panel */}
                    <div className="w-80 bg-white border border-slate-200 rounded-xl flex flex-col shadow-sm">
                        <div className="p-4 border-b border-slate-100 bg-indigo-50/50">
                            <div className="flex items-center gap-2 font-bold text-indigo-900">
                                <Wand2 size={18} /> AI 에디터
                            </div>
                        </div>
                        <div className="flex-1 p-4 space-y-4 overflow-y-auto">
                            <div className="bg-slate-50 p-3 rounded-lg text-sm text-slate-600 border border-slate-100">
                                <p>보고서 작성을 도와드립니다. 수정하고 싶은 내용을 입력하면 AI가 내용을 업데이트합니다.</p>
                            </div>
                        </div>
                        <div className="p-4 border-t border-slate-100 bg-slate-50 rounded-b-xl">
                            <div className="relative">
                                <textarea
                                    className="w-full resize-none border border-slate-200 rounded-lg p-3 pr-10 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                                    rows={3}
                                    placeholder="예: 3번 전문가 프로필을 좀 더 상세하게 기술해줘..."
                                    value={editPrompt}
                                    onChange={(e) => setEditPrompt(e.target.value)}
                                />
                                <button
                                    onClick={handleAiEdit}
                                    disabled={isGenerating || !editPrompt.trim()}
                                    className="absolute bottom-3 right-3 p-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50"
                                >
                                    {isGenerating ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Send size={16} />}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return <div>Error: Unknown View</div>;
};
