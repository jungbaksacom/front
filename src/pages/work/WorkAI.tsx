import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, FileText, ChevronRight, X, Sparkles, Layout, Paperclip } from 'lucide-react';

const WorkAI = () => {
    interface Message {
        id: number;
        role: 'bot' | 'user' | 'ai';
        content: string;
        hasArtifact?: boolean;
    }

    const [messages, setMessages] = useState<Message[]>([
        { id: 1, role: 'bot', content: '안녕하세요! 오늘은 어떤 업무를 도와드릴까요? 사업계획서 작성, 시장 조사, 법률 자문 등 무엇이든 물어보세요.' },
    ]);
    const [input, setInput] = useState('');
    const [isArtifactOpen, setIsArtifactOpen] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg: Message = { id: Date.now(), role: 'user', content: input };
        setMessages(prev => [...prev, userMsg]);
        setInput('');

        // Mock AI Response triggers Artifact
        setTimeout(() => {
            const botMsg: Message = { id: Date.now() + 1, role: 'bot', content: '요청하신 사업계획서 초안을 작성했습니다. 우측 에디터에서 확인해주세요.', hasArtifact: true };
            setMessages(prev => [...prev, botMsg]);
            setIsArtifactOpen(true);
        }, 1000);
    };

    return (
        <div className="flex h-full overflow-hidden bg-white">
            {/* Chat Area */}
            <div className={`flex-1 flex flex-col bg-slate-50 transition-all duration-300 ${isArtifactOpen ? 'hidden md:flex md:w-1/2 lg:w-1/3 border-r border-slate-200' : 'w-full'}`}>
                <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
                    {messages.map((msg) => (
                        <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'ai' ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-600'}`}>
                                {msg.role === 'ai' ? <Bot size={16} /> : <User size={16} />}
                            </div>
                            <div className={`max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed ${msg.role === 'user' ? 'bg-slate-900 text-white rounded-tr-none' : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none shadow-sm'
                                }`}>
                                {msg.content}
                                {msg.hasArtifact && (
                                    <button
                                        onClick={() => setIsArtifactOpen(true)}
                                        className="mt-3 flex items-center gap-2 px-3 py-2 bg-indigo-50 text-indigo-700 rounded-lg hover:bg-indigo-100 transition-colors w-full"
                                    >
                                        <Sparkles size={14} />
                                        <span className="font-bold">생성된 문서 보기</span>
                                        <ChevronRight size={14} className="ml-auto" />
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="p-4 bg-white border-t border-slate-200 shrink-0">
                    <form onSubmit={handleSend} className="relative flex items-center gap-2">
                        <button type="button" className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
                            <Paperclip size={20} />
                        </button>
                        <input
                            type="text"
                            className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            placeholder="AI에게 업무를 요청해보세요..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                        />
                        <button type="submit" className="p-3 bg-slate-900 text-white rounded-xl hover:bg-slate-700 transition-colors">
                            <Send size={18} />
                        </button>
                    </form>
                </div>
            </div>

            {/* Artifact Panel */}
            {isArtifactOpen && (
                <div className="flex-1 md:w-1/2 lg:w-2/3 bg-white flex flex-col animate-slide-in-right h-full overflow-hidden">
                    <div className="h-14 border-b border-slate-200 flex items-center justify-between px-6 shrink-0">
                        <div className="flex items-center gap-2 font-bold text-slate-800">
                            <FileText size={20} className="text-indigo-600" />
                            사업계획서_초안_v1.docx
                        </div>
                        <div className="flex items-center gap-2">
                            <button className="px-3 py-1.5 text-sm bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">저장</button>
                            <button onClick={() => setIsArtifactOpen(false)} className="p-2 text-slate-400 hover:text-slate-600 rounded-lg">
                                <X size={20} />
                            </button>
                        </div>
                    </div>
                    <div className="flex-1 overflow-y-auto p-8 bg-slate-50">
                        <div className="max-w-3xl mx-auto bg-white min-h-[800px] shadow-sm border border-slate-200 p-12">
                            <h1 className="text-3xl font-bold text-slate-900 mb-8">사업계획서</h1>
                            <div className="space-y-6 text-slate-700 leading-relaxed">
                                <h2 className="text-xl font-bold text-slate-900">1. 사업 개요</h2>
                                <p>본 프로젝트는 인공지능 기반의 컨설팅 지원 플랫폼을 구축하여...</p>
                                <h2 className="text-xl font-bold text-slate-900">2. 시장 분석</h2>
                                <p>국내 컨설팅 시장은 매년 15% 이상 성장하고 있으며, 특히 DX(디지털 전환) 분야의 수요가 급증하고 있습니다...</p>
                                <div className="bg-slate-100 p-6 rounded-xl my-8 text-center text-slate-500">
                                    [추가 콘텐츠 생성 중...]
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default WorkAI;
