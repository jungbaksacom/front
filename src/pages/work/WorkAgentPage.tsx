import React, { useState, useRef, useEffect } from 'react';
import {
    MessageSquare, Plus, Search, Settings,
    Send, Paperclip, Bot, User, Sparkles,
    FileText, X, ChevronRight, History, Download,
    MoreHorizontal, Edit3
} from 'lucide-react';

// Types
interface Message {
    id: number;
    role: 'bot' | 'user' | 'system';
    content: string;
    attachments?: string[];
    mode?: 'general' | 'document' | 'analysis';
    hasArtifact?: boolean;
}

interface Thread {
    id: string;
    title: string;
    lastMessage: string;
    date: string;
}

interface DocVersion {
    version: number;
    content: string;
    timestamp: string;
}

const MOCK_THREADS: Thread[] = [
    { id: '1', title: '사업계획서 초안 작성', lastMessage: '수정된 버전입니다.', date: '2023.12.17' },
    { id: '2', title: '시장 조사 분석', lastMessage: '경쟁사 분석 완료', date: '2023.12.16' },
];

const WorkAgentPage = () => {
    // State
    const [activeThreadId, setActiveThreadId] = useState<string | null>('1');
    const [threads, setThreads] = useState<Thread[]>(MOCK_THREADS);
    const [messages, setMessages] = useState<Message[]>([
        { id: 1, role: 'bot', content: '안녕하세요! AI 업무 비서입니다. 어떤 업무를 도와드릴까요? (문서 작성, 시장 분석, 전략 수립 등)', mode: 'general' }
    ]);
    const [input, setInput] = useState('');
    const [isArtifactOpen, setIsArtifactOpen] = useState(false);
    const [editorContent, setEditorContent] = useState('');
    const [docVersions, setDocVersions] = useState<DocVersion[]>([]);
    const [currentVersion, setCurrentVersion] = useState(1);

    // Refs
    const scrollRef = useRef<HTMLDivElement>(null);

    // Scroll Logic
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    // Handlers
    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg: Message = { id: Date.now(), role: 'user', content: input };
        setMessages(prev => [...prev, userMsg]);
        setInput('');

        // Simulation Logic
        setTimeout(() => {
            let responseMsg: Message = { id: Date.now() + 1, role: 'bot', content: '알겠습니다. 잠시만 기다려주세요.' };

            // Simple keyword detection for demo
            if (input.includes('사업계획서') || input.includes('문서')) {
                responseMsg = {
                    id: Date.now() + 1,
                    role: 'bot',
                    content: '사업계획서 초안을 작성했습니다. 우측 에디터에서 확인 및 수정이 가능합니다.',
                    mode: 'document',
                    hasArtifact: true
                };
                setEditorContent('# 사업계획서\n\n## 1. 개요\n이 사업은...\n\n## 2. 목표\n...');
                setDocVersions(prev => [...prev, { version: 1, content: '# 사업계획서\n\n## 1. 개요\n이 사업은...\n\n## 2. 목표\n...', timestamp: new Date().toISOString() }]);
                setIsArtifactOpen(true);
            }

            setMessages(prev => [...prev, responseMsg]);
        }, 1000);
    };

    const handleNewThread = () => {
        const newThreadId = Date.now().toString();
        const newThread: Thread = { id: newThreadId, title: '새로운 대화', lastMessage: '', date: 'Today' };
        setThreads(prev => [newThread, ...prev]);
        setActiveThreadId(newThreadId);
        setMessages([{ id: Date.now(), role: 'bot', content: '새로운 대화가 시작되었습니다. 무엇을 도와드릴까요?', mode: 'general' }]);
        setIsArtifactOpen(false);
    };

    return (
        <div className="flex h-screen bg-slate-50 pt-16">
            {/* Sidebar - Thread List */}
            <div className="w-64 bg-white border-r border-slate-200 flex flex-col shrink-0">
                <div className="p-4">
                    <button
                        onClick={handleNewThread}
                        className="w-full flex items-center justify-center gap-2 bg-primary-600 text-white px-4 py-2.5 rounded-xl hover:bg-primary-700 transition-colors font-medium shadow-sm"
                    >
                        <Plus size={18} />
                        <span>새로운 대화</span>
                    </button>
                </div>

                <div className="px-4 pb-2">
                    <div className="relative">
                        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                            type="text"
                            placeholder="대화 검색..."
                            className="w-full pl-9 pr-4 py-2 bg-slate-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-100 text-slate-600"
                        />
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto px-2 py-2 space-y-1">
                    {threads.map(thread => (
                        <button
                            key={thread.id}
                            onClick={() => setActiveThreadId(thread.id)}
                            className={`w-full text-left p-3 rounded-xl transition-all ${activeThreadId === thread.id
                                    ? 'bg-primary-50 text-primary-900 shadow-sm ring-1 ring-primary-100'
                                    : 'text-slate-600 hover:bg-slate-100'
                                }`}
                        >
                            <div className="text-sm font-semibold truncate mb-1">{thread.title}</div>
                            <div className="text-xs text-slate-400 truncate">{thread.lastMessage || '대화 시작...'}</div>
                        </button>
                    ))}
                </div>

                <div className="p-4 border-t border-slate-200">
                    <button className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700">
                        <Settings size={16} />
                        <span>설정</span>
                    </button>
                </div>
            </div>

            {/* Main Chat Area */}
            <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${isArtifactOpen ? 'hidden lg:flex lg:w-1/3 border-r border-slate-200' : 'w-full'}`}>
                {/* Chat Header */}
                <div className="h-14 border-b border-slate-200 bg-white px-6 flex items-center justify-between shrink-0">
                    <div className="font-semibold text-slate-800">
                        {threads.find(t => t.id === activeThreadId)?.title || '새로운 대화'}
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                            General Agent
                        </span>
                    </div>
                </div>

                {/* Messages */}
                <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-6 bg-slate-50/50">
                    {messages.map((msg) => (
                        <div key={msg.id} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'bot' ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-white'
                                }`}>
                                {msg.role === 'bot' ? <Bot size={16} /> : <User size={16} />}
                            </div>
                            <div className={`max-w-[85%] space-y-2 ${msg.role === 'user' ? 'items-end flex flex-col' : ''}`}>
                                <div className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${msg.role === 'user'
                                        ? 'bg-slate-900 text-white rounded-tr-none'
                                        : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none'
                                    }`}>
                                    {msg.content}
                                    {msg.hasArtifact && (
                                        <button
                                            onClick={() => setIsArtifactOpen(true)}
                                            className="mt-4 flex items-center gap-3 w-full bg-indigo-50 hover:bg-indigo-100 p-3 rounded-xl transition-colors border border-indigo-100 group"
                                        >
                                            <div className="bg-white p-2 rounded-lg text-indigo-600 shadow-sm">
                                                <FileText size={18} />
                                            </div>
                                            <div className="text-left flex-1">
                                                <div className="font-semibold text-indigo-900 text-sm">문서 생성 완료</div>
                                                <div className="text-xs text-indigo-600">클릭하여 에디터 열기</div>
                                            </div>
                                            <ChevronRight size={16} className="text-indigo-400 group-hover:translate-x-1 transition-transform" />
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Input Area */}
                <div className="p-4 bg-white border-t border-slate-200 shrink-0">
                    <div className="relative flex flex-col gap-2 bg-slate-50 border border-slate-200 rounded-2xl p-2 focus-within:ring-2 focus-within:ring-primary-100 focus-within:border-primary-400 transition-all">
                        <textarea
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' && !e.shiftKey) {
                                    e.preventDefault();
                                    handleSend(e);
                                }
                            }}
                            placeholder="무엇을 도와드릴까요? (Shift+Enter로 줄바꿈)"
                            className="w-full bg-transparent border-none p-2 min-h-[50px] max-h-[200px] resize-none focus:ring-0 text-sm"
                        />
                        <div className="flex items-center justify-between px-2 pb-1">
                            <div className="flex items-center gap-1">
                                <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-200 rounded-lg transition-colors" title="파일 첨부">
                                    <Paperclip size={18} />
                                </button>
                                <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-200 rounded-lg transition-colors" title="AI 모드 설정">
                                    <Sparkles size={18} />
                                </button>
                            </div>
                            <button
                                onClick={handleSend}
                                disabled={!input.trim()}
                                className="p-2 bg-slate-900 text-white rounded-lg hover:bg-slate-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <Send size={16} />
                            </button>
                        </div>
                    </div>
                    <div className="text-center mt-2">
                        <span className="text-xs text-slate-400">AI는 실수할 수 있습니다. 중요한 정보는 확인해 주세요.</span>
                    </div>
                </div>
            </div>

            {/* Document Editor Area (Artifact) */}
            {isArtifactOpen && (
                <div className="flex-1 lg:w-1/2 bg-white flex flex-col shadow-xl animate-in slide-in-from-right-10 duration-300 border-l border-slate-200 z-10 w-full absolute lg:relative h-full">
                    {/* Editor Toolbar */}
                    <div className="h-14 border-b border-slate-200 flex items-center justify-between px-4 shrink-0 bg-slate-50">
                        <div className="flex items-center gap-3">
                            <button onClick={() => setIsArtifactOpen(false)} className="lg:hidden p-2 text-slate-500 hover:bg-slate-200 rounded-lg">
                                <ChevronRight className="rotate-180" size={20} />
                            </button>
                            <div className="flex items-center gap-2">
                                <FileText size={18} className="text-indigo-600" />
                                <span className="font-semibold text-slate-700 text-sm">사업계획서_v{currentVersion}.md</span>
                            </div>
                            <span className="px-2 py-0.5 bg-slate-200 text-slate-600 text-xs rounded-md">Edited</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <button className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-200 rounded-lg transition-colors">
                                <History size={14} />
                                <span>버전 관리</span>
                            </button>
                            <div className="h-4 w-px bg-slate-300 mx-1" />
                            <button className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-200 rounded-lg transition-colors">
                                <Download size={14} />
                                <span>다운로드</span>
                            </button>
                            <button className="px-3 py-1.5 bg-indigo-600 text-white text-xs font-bold rounded-lg hover:bg-indigo-700 shadow-sm">
                                저장
                            </button>
                            <button onClick={() => setIsArtifactOpen(false)} className="hidden lg:block p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg ml-1">
                                <X size={18} />
                            </button>
                        </div>
                    </div>

                    {/* Editor Content */}
                    <div className="flex-1 overflow-y-auto bg-slate-50 p-8">
                        <div className="max-w-4xl mx-auto bg-white min-h-[800px] shadow-sm border border-slate-200 p-12 rounded-xl">
                            <textarea
                                value={editorContent}
                                onChange={(e) => setEditorContent(e.target.value)}
                                className="w-full h-full min-h-[700px] resize-none focus:outline-none text-slate-800 leading-relaxed font-mono p-4"
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default WorkAgentPage;
