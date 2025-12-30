import React, { useState } from 'react';
import { type Project, MOCK_CHATS } from '../projectData';
import { Send, User, Hash, Paperclip, FileText, Bot } from 'lucide-react';
import DocumentEditor from './DocumentEditor';

interface Props {
    project: Project;
}

interface Artifact {
    id: string;
    title: string;
    type: 'markdown' | 'code' | 'text';
    content: string;
    timestamp: string;
}

const ProjectChat = ({ project }: Props) => {
    const [messages, setMessages] = useState(MOCK_CHATS.filter(c => c.projectId === project.id));
    const [input, setInput] = useState('');
    const [activeChannel, setActiveChannel] = useState('general');
    const [viewMode, setViewMode] = useState<'chat' | 'editor'>('chat');
    const [currentArtifact, setCurrentArtifact] = useState<Artifact | null>(null);

    const channels = ['general', '공지사항', '자료공유', '일정논의'];

    // Mock artifacts for demo
    const mockArtifacts: Record<string, Artifact> = {
        'doc-1': {
            id: 'doc-1',
            title: 'Q3 마케팅 전략 기획안',
            type: 'markdown',
            content: `# Q3 마케팅 전략 기획안\n\n## 1. 개요\n본 문서는 3분기 마케팅 전략의 핵심 방향성을 정의합니다.\n\n## 2. 주요 목표\n- 신규 사용자 유입 30% 증대\n- 브랜드 인지도 설문 점수 4.5점 달성\n\n## 3. 실행 방안\n1. 소셜 미디어 캠페인 강화\n2. 인플루언서 제휴 확대\n3. 오프라인 팝업 스토어 운영\n`,
            timestamp: new Date().toISOString()
        }
    };

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;

        const newMsg = {
            id: Date.now().toString(),
            projectId: project.id,
            channel: activeChannel,
            senderId: 'me', // Mock current user
            content: input,
            timestamp: new Date().toISOString()
        };
        setMessages([...messages, newMsg]);
        setInput('');

        // Simulate AI response with artifact (demo trigger)
        if (input.includes('/doc')) {
            setTimeout(() => {
                const aiMsg = {
                    id: (Date.now() + 1).toString(),
                    projectId: project.id,
                    channel: activeChannel,
                    senderId: 'AI Assistant',
                    content: '요청하신 마케팅 전략 기획안 초안을 생성했습니다.',
                    timestamp: new Date().toISOString(),
                    artifactId: 'doc-1'
                };
                setMessages(prev => [...prev, aiMsg]);
            }, 1000);
        }
    };

    const handleArtifactClick = (artifactId: string) => {
        const artifact = mockArtifacts[artifactId];
        if (artifact) {
            setCurrentArtifact(artifact);
            setViewMode('editor');
        }
    };

    const handleBackToChat = () => {
        setViewMode('chat');
        setCurrentArtifact(null);
    };

    if (viewMode === 'editor') {
        return <DocumentEditor artifact={currentArtifact} onBack={handleBackToChat} />;
    }

    return (
        <div className="h-full flex overflow-hidden">
            {/* Channel List - Preserved on the left */}
            <div className="w-64 bg-slate-50 border-r border-slate-200 flex flex-col shrink-0">
                <div className="p-4 border-b border-slate-200">
                    <h3 className="font-bold text-slate-700">채널 목록</h3>
                </div>
                <div className="p-2 space-y-1 overflow-y-auto">
                    {channels.map(channel => (
                        <button
                            key={channel}
                            onClick={() => setActiveChannel(channel)}
                            className={`w-full flex items-center gap-2 px-3 py-2 text-sm rounded-lg transition-colors ${activeChannel === channel ? 'bg-white shadow-sm text-slate-900 font-bold' : 'text-slate-600 hover:bg-slate-100'
                                }`}
                        >
                            <Hash size={16} className="text-slate-400" />
                            {channel}
                        </button>
                    ))}
                    <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-500 hover:bg-slate-100 rounded-lg mt-4 border-t border-slate-200 pt-4">
                        <span className="text-lg">+</span> 채널 생성
                    </button>
                </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 flex flex-col bg-white overflow-hidden">
                <div className="h-14 border-b border-slate-200 flex items-center px-6 justify-between shrink-0">
                    <div className="flex items-center gap-2 font-bold text-slate-700">
                        <Hash size={20} className="text-slate-400" />
                        {activeChannel}
                    </div>
                    <div className="text-xs text-slate-500">
                        {project.participants.length}명 참여중
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {messages.filter(m => m.channel === activeChannel).map(msg => (
                        <div key={msg.id} className={`flex gap-3 ${msg.senderId === 'me' ? 'flex-row-reverse' : ''}`}>
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-slate-500 shrink-0 ${msg.senderId === 'AI Assistant' ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-200'
                                }`}>
                                {msg.senderId === 'AI Assistant' ? <Bot size={20} /> : <User size={20} />}
                            </div>
                            <div className={`max-w-[85%] space-y-1 ${msg.senderId === 'me' ? 'items-end flex flex-col' : ''}`}>
                                <div className="flex items-center gap-2 text-xs text-slate-500">
                                    <span className="font-bold text-slate-700">{msg.senderId === 'me' ? '나' : msg.senderId}</span>
                                    <span>{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                </div>
                                <div className={`p-3 rounded-2xl text-sm leading-relaxed ${msg.senderId === 'me' ? 'bg-primary-600 text-white rounded-tr-none' :
                                    msg.senderId === 'AI Assistant' ? 'bg-indigo-50 text-slate-800 rounded-tl-none border border-indigo-100' :
                                        'bg-slate-100 text-slate-800 rounded-tl-none'
                                    }`}>
                                    {msg.content}
                                    {/* Artifact Attachment Styled Button */}
                                    {(msg as any).artifactId && (
                                        <div className="mt-3">
                                            <button
                                                onClick={() => handleArtifactClick((msg as any).artifactId)}
                                                className="flex items-center gap-3 p-3 bg-white rounded-xl border border-indigo-200 shadow-sm hover:shadow-md hover:border-indigo-300 transition-all group w-full text-left"
                                            >
                                                <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600 group-hover:bg-indigo-100 transition-colors">
                                                    <FileText size={20} />
                                                </div>
                                                <div>
                                                    <p className="font-bold text-slate-900 group-hover:text-indigo-700 transition-colors">
                                                        {mockArtifacts[(msg as any).artifactId]?.title}
                                                    </p>
                                                    <p className="text-xs text-slate-500">
                                                        클릭하여 문서 편집하기
                                                    </p>
                                                </div>
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="p-4 border-t border-slate-200 shrink-0">
                    <form onSubmit={handleSend} className="relative flex items-center gap-2">
                        <button type="button" className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
                            <Paperclip size={20} />
                        </button>
                        <input
                            type="text"
                            className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
                            placeholder={`#${activeChannel}에 메시지 보내기... (/doc 입력 시 문서 생성 데모)`}
                            value={input}
                            onChange={e => setInput(e.target.value)}
                        />
                        <button type="submit" className="p-3 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-colors">
                            <Send size={18} />
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ProjectChat;
