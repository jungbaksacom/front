import { useState, useEffect, useRef, type ChangeEvent } from 'react';
import { useMatching, type CardData, type ChatMessage } from '../../context/MatchingContext';
import { useAuth } from '../../context/AuthContext';
import { Send, Plus, Bot, User, FileText, CheckCircle2, Paperclip, X, Building2, ExternalLink, MessageSquare, ChevronDown, ChevronRight, MoreHorizontal } from 'lucide-react';

export const ConsultingRequestPage = () => {
    const { currentOrg } = useAuth();
    const { requests, createRequest, addMessage, getRequestsByOrg, updateRequestStatus, seedDemoData, startCollaborationChat, addCollaborationMessage } = useMatching();

    // Selection State
    const [selectedRequestId, setSelectedRequestId] = useState<string | null>(null);
    const [activeCollabChatId, setActiveCollabChatId] = useState<string | null>(null);

    // AI Chat State
    const [input, setInput] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Collab Chat State
    const [collabInput, setCollabInput] = useState('');
    const [collabFile, setCollabFile] = useState<File | null>(null);
    const collabFileInputRef = useRef<HTMLInputElement>(null);

    // Profile Modal State
    const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
    const [viewingProfile, setViewingProfile] = useState<CardData | null>(null);

    // Derived State
    const myRequests = getRequestsByOrg(currentOrg?.id || '');
    const selectedRequest = requests.find(r => r.id === selectedRequestId);
    const activeCollabChat = selectedRequest?.collaborationChats?.find(c => c.id === activeCollabChatId);

    // Auto-scroll for AI chat
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [selectedRequest?.chatHistory, isProcessing]);

    // Handlers
    const handleNewRequest = () => {
        if (!currentOrg) return;
        const newId = createRequest(currentOrg.id, currentOrg.name, "새로운 컨설팅 요청");
        seedDemoData(currentOrg.id, currentOrg.name); // For demo purposes
        setSelectedRequestId(newId);
        setActiveCollabChatId(null);
    };

    const handleSendMessage = (text: string) => {
        if (!text.trim() && !selectedFile) return;
        if (!selectedRequestId) return;

        addMessage(selectedRequestId, {
            sender: 'user',
            text: text,
            type: 'text'
        });
        setInput('');
        setSelectedFile(null);
        setIsProcessing(true);

        // Simulate AI Response
        setTimeout(() => {
            if (selectedFile) {
                addMessage(selectedRequestId, {
                    sender: 'ai',
                    text: `파일(${selectedFile.name})을 분석하여 요청하신 내용을 파악했습니다. 관련 전문가를 추천해드리겠습니다.`
                });
            } else {
                addMessage(selectedRequestId, {
                    sender: 'ai',
                    text: "요청하신 내용을 바탕으로 적합한 파트너를 분석 중입니다."
                });
            }
            setIsProcessing(false);
        }, 1000);
    };

    const handleCollabSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if ((!collabInput.trim() && !collabFile) || !selectedRequestId || !activeCollabChatId) return;

        let messageText = collabInput;
        if (collabFile) {
            messageText = `[파일] ${collabFile.name}\n${collabInput}`;
        }

        addCollaborationMessage(selectedRequestId, activeCollabChatId, {
            sender: 'user',
            text: messageText,
            type: 'text'
        });
        setCollabInput('');
        setCollabFile(null);
        if (collabFileInputRef.current) collabFileInputRef.current.value = '';
    };

    const handleCollabFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setCollabFile(e.target.files[0]);
        }
    };

    const handleFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setSelectedFile(e.target.files[0]);
        }
    };

    const openProfile = (card: CardData) => {
        setViewingProfile(card);
        setIsProfileModalOpen(true);
    };

    const handleProposeCollaboration = () => {
        if (!viewingProfile || !selectedRequestId) return;

        const chatId = startCollaborationChat(selectedRequestId, viewingProfile);
        setActiveCollabChatId(chatId);
        setIsProfileModalOpen(false);
    };

    // Legacy Handler for Options (Keeping it for compatibility with Mock Data structure)
    const handleOptionClick = (option: any) => {
        if (!selectedRequestId) return;

        addMessage(selectedRequestId, {
            sender: 'user',
            text: `[선택] ${option.label}`,
            type: 'text'
        });

        setIsProcessing(true);
        setTimeout(() => {
            if (option.action === 'request_kocc') {
                addMessage(selectedRequestId, {
                    sender: 'ai',
                    text: "✅ AI매칭센터에 분석 의뢰가 접수되었습니다. 담당 코디네이터가 배정되면 알림을 드리겠습니다.",
                    type: 'text'
                });
                updateRequestStatus(selectedRequestId, 'analyzing');
            }
            setIsProcessing(false);
        }, 1000);
    };


    if (!currentOrg) return <div>Org required</div>;

    return (
        <div className="flex h-[calc(100vh-6rem)] bg-slate-50 overflow-hidden">
            {/* Left Sidebar: Requests & Nested Chats */}
            <div className="w-80 bg-white border-r border-slate-200 flex flex-col shrink-0 z-20">
                <div className="p-4 border-b border-slate-100">
                    <button
                        onClick={handleNewRequest}
                        className="w-full py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-colors shadow-sm"
                    >
                        <Plus size={20} />
                        신규 컨설팅 요청
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-2 space-y-2">
                    {myRequests.map(req => (
                        <div key={req.id} className="space-y-1">
                            {/* Request Item */}
                            <div
                                onClick={() => {
                                    setSelectedRequestId(req.id);
                                    setActiveCollabChatId(null);
                                }}
                                className={`p-3 rounded-lg cursor-pointer transition-all border ${selectedRequestId === req.id && !activeCollabChatId
                                    ? 'bg-primary-50 border-primary-200 shadow-sm'
                                    : 'hover:bg-slate-50 border-transparent'
                                    }`}
                            >
                                <div className="flex justify-between items-start mb-1">
                                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${req.status === 'completed' ? 'bg-green-100 text-green-700' :
                                        req.status === 'analyzing' ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-600'
                                        }`}>
                                        {req.status === 'completed' ? '완료' : req.status === 'analyzing' ? '분석중' : '진행중'}
                                    </span>
                                    <span className="text-xs text-slate-400">{new Date(req.createdAt).toLocaleDateString()}</span>
                                </div>
                                <h4 className={`font-bold text-sm line-clamp-1 mb-1 ${selectedRequestId === req.id ? 'text-primary-900' : 'text-slate-900'}`}>{req.title}</h4>
                            </div>

                            {/* Nested Collaboration Chats */}
                            {req.collaborationChats && req.collaborationChats.length > 0 && (
                                <div className="pl-4 space-y-1">
                                    {req.collaborationChats.map(chat => (
                                        <div
                                            key={chat.id}
                                            onClick={() => {
                                                setSelectedRequestId(req.id); // Ensure parent is selected
                                                setActiveCollabChatId(chat.id);
                                            }}
                                            className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer text-sm transition-colors ${activeCollabChatId === chat.id
                                                ? 'bg-slate-100 text-slate-900 font-bold'
                                                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
                                                }`}
                                        >
                                            <div className="w-1.5 h-1.5 rounded-full bg-green-500 shrink-0" />
                                            <span className="truncate flex-1">{chat.targetProfile.title}</span>
                                            {chat.messages.length > 0 && (
                                                <span className="text-[10px] bg-slate-200 px-1.5 rounded-full">{chat.messages.length}</span>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Center: AI Analysis Chat (Main Context) */}
            <div className="flex-1 flex flex-col bg-slate-50 relative min-w-0 border-r border-slate-200">
                {!selectedRequestId ? (
                    <div className="flex-1 flex flex-col items-center justify-center text-slate-400 p-8 text-center max-w-lg mx-auto">
                        <div className="w-20 h-20 bg-white rounded-3xl shadow-sm flex items-center justify-center mb-6">
                            <Bot className="w-10 h-10 text-primary-500" />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900 mb-3">무엇을 도와드릴까요?</h2>
                        <div className="w-full bg-white p-4 rounded-xl shadow-lg border border-slate-100 relative mt-4">
                            <input
                                type="text"
                                className="w-full bg-transparent outline-none text-slate-900 placeholder:text-slate-400 py-2"
                                placeholder="예: 반도체 공정 전문가를 찾고 싶어..."
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleNewRequest()}
                            />
                            <div className="absolute right-3 top-3">
                                <button onClick={handleNewRequest} className="p-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
                                    <Send size={16} />
                                </button>
                            </div>
                        </div>
                    </div>
                ) : (
                    <>
                        {/* Header */}
                        <div className="bg-white border-b border-slate-200 p-4 flex justify-between items-center shadow-sm z-10 shrink-0 h-16">
                            <div>
                                <h3 className="font-bold text-slate-900">{selectedRequest?.title}</h3>
                                <p className="text-xs text-slate-500">AI 매칭 분석 중</p>
                            </div>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-6">
                            {selectedRequest?.chatHistory.map((msg) => (
                                <div key={msg.id} className={`flex gap-4 ${msg.sender === 'user' ? 'justify-end' : ''}`}>
                                    {msg.sender === 'ai' && (
                                        <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0">
                                            <Bot size={18} className="text-indigo-600" />
                                        </div>
                                    )}
                                    <div className={`max-w-[80%] space-y-2`}>
                                        {msg.text && (
                                            <div className={`p-4 rounded-2xl whitespace-pre-wrap leading-relaxed shadow-sm ${msg.sender === 'user'
                                                ? 'bg-primary-600 text-white rounded-tr-none'
                                                : 'bg-white text-slate-800 border border-slate-100 rounded-tl-none'
                                                }`}>
                                                {msg.text}
                                            </div>
                                        )}
                                        {/* Card List Rendering */}
                                        {msg.type === 'card_list' && msg.cards && (
                                            <div className="grid grid-cols-1 xl:grid-cols-2 gap-3 mt-3 w-full">
                                                {msg.cards.map((card) => (
                                                    <div key={card.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all">
                                                        <div className="flex items-start justify-between mb-2">
                                                            <div className="flex items-center gap-2">
                                                                <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500">
                                                                    <Building2 size={16} />
                                                                </div>
                                                                <div>
                                                                    <h4 className="font-bold text-slate-900 text-sm">{card.title}</h4>
                                                                    <p className="text-xs text-primary-600 font-medium">{card.subtitle}</p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <button
                                                            onClick={() => openProfile(card)}
                                                            className="w-full py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-1 mt-2"
                                                        >
                                                            <ExternalLink size={12} />
                                                            상세보기
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                        {/* Options */}
                                        {msg.options && (
                                            <div className="flex flex-col gap-2 mt-2">
                                                {msg.options.map((opt: any) => (
                                                    <button
                                                        key={opt.id}
                                                        onClick={() => handleOptionClick(opt)}
                                                        className="px-4 py-3 bg-white border border-primary-200 text-primary-700 rounded-xl hover:bg-primary-50 text-left text-sm font-medium transition-colors flex items-center gap-2"
                                                    >
                                                        <CheckCircle2 size={16} />
                                                        {opt.label}
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                    {msg.sender === 'user' && (
                                        <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center flex-shrink-0">
                                            <User size={18} className="text-slate-500" />
                                        </div>
                                    )}
                                </div>
                            ))}
                            {isProcessing && (
                                <div className="flex justify-start">
                                    <div className="bg-white p-4 rounded-2xl rounded-tl-none border border-slate-100 flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" />
                                        <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-100" />
                                        <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-200" />
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Area (Only active if no chat selected or AI session) */}
                        <div className="p-4 bg-white border-t border-slate-200 shrink-0">
                            <div className="max-w-4xl mx-auto flex gap-3">
                                <button onClick={() => fileInputRef.current?.click()} className="p-3 text-slate-400 hover:text-primary-600 hover:bg-slate-100 rounded-xl transition-colors">
                                    <Paperclip size={20} />
                                </button>
                                <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileSelect} />
                                <input
                                    type="text"
                                    className="flex-1 bg-slate-100 focus:bg-white border border-transparent focus:border-primary-500 rounded-xl px-4 py-3 outline-none transition-all"
                                    placeholder="AI에게 추가 요청하기..."
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(input)}
                                />
                                <button onClick={() => handleSendMessage(input)} className="px-4 py-2 bg-primary-600 text-white rounded-xl hover:bg-primary-700">
                                    <Send size={20} />
                                </button>
                            </div>
                        </div>
                    </>
                )}
            </div>

            {/* Right Sidebar: Contextual Collaboration Chat (25% Width) */}
            {activeCollabChat && (
                <div className="w-[400px] bg-white border-l border-slate-200 flex flex-col shrink-0 z-10 transition-all duration-300">
                    {/* Header */}
                    <div className="h-16 border-b border-slate-200 px-4 flex items-center justify-between bg-white">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center overflow-hidden">
                                {activeCollabChat.targetProfile.imageUrl ? (
                                    <img src={activeCollabChat.targetProfile.imageUrl} alt="" className="w-full h-full object-cover" />
                                ) : (
                                    <Building2 size={16} className="text-slate-500" />
                                )}
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900 text-sm line-clamp-1">{activeCollabChat.targetProfile.title}</h4>
                                <p className="text-xs text-primary-600">협업 논의중</p>
                            </div>
                        </div>
                        <button onClick={() => setActiveCollabChatId(null)} className="text-slate-400 hover:text-slate-600">
                            <X size={20} />
                        </button>
                    </div>

                    {/* Chat Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
                        {activeCollabChat.messages.length === 0 ? (
                            <div className="text-center py-8 text-slate-400 text-sm">
                                <p>대화가 시작되었습니다.</p>
                                <p>자유롭게 협업을 제안해보세요.</p>
                            </div>
                        ) : (
                            activeCollabChat.messages.map((msg, idx) => (
                                <div key={idx} className={`flex gap-2 ${msg.sender === 'user' ? 'justify-end' : ''}`}>
                                    <div className={`max-w-[85%] p-3 rounded-xl text-sm ${msg.sender === 'user'
                                        ? 'bg-primary-600 text-white rounded-tr-none'
                                        : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none'
                                        }`}>
                                        {msg.text}
                                    </div>
                                </div>
                            ))
                        )}
                        {/* Dummy scroll anchor */}
                        <div />
                    </div>

                    {/* Input */}
                    <div className="p-3 border-t border-slate-200 bg-white">
                        {collabFile && (
                            <div className="flex items-center gap-2 mb-2 p-2 bg-slate-50 rounded-lg text-xs text-slate-600">
                                <Paperclip size={12} />
                                <span className="truncate flex-1">{collabFile.name}</span>
                                <button onClick={() => {
                                    setCollabFile(null);
                                    if (collabFileInputRef.current) collabFileInputRef.current.value = '';
                                }} className="text-slate-400 hover:text-red-500">
                                    <X size={12} />
                                </button>
                            </div>
                        )}
                        <form onSubmit={handleCollabSendMessage} className="flex gap-2 items-center">
                            <button
                                type="button"
                                onClick={() => collabFileInputRef.current?.click()}
                                className="p-2 text-slate-400 hover:text-primary-600 hover:bg-slate-100 rounded-lg transition-colors"
                            >
                                <Paperclip size={18} />
                            </button>
                            <input type="file" ref={collabFileInputRef} className="hidden" onChange={handleCollabFileSelect} />

                            <input
                                type="text"
                                className="flex-1 bg-slate-100 border-none rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-primary-500"
                                placeholder="메시지 입력..."
                                value={collabInput}
                                onChange={(e) => setCollabInput(e.target.value)}
                            />
                            <button type="submit" className="p-2 bg-primary-100 text-primary-600 rounded-lg hover:bg-primary-200">
                                <Send size={16} />
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* Profile Modal */}
            {isProfileModalOpen && viewingProfile && (
                <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/50 p-4 animate-fade-in">
                    <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto relative shadow-2xl">
                        <button
                            onClick={() => setIsProfileModalOpen(false)}
                            className="absolute right-4 top-4 p-2 hover:bg-slate-100 rounded-full transition-colors z-10"
                        >
                            <X size={24} className="text-slate-500" />
                        </button>

                        <div className="p-8">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-20 h-20 bg-primary-100 rounded-2xl flex items-center justify-center text-primary-600">
                                    <Building2 size={40} />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs font-bold rounded-md">기업/전문가</span>
                                        <h2 className="text-2xl font-bold text-slate-900">{viewingProfile.title}</h2>
                                    </div>
                                    <p className="text-slate-500 font-medium">{viewingProfile.subtitle}</p>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                                    <h3 className="font-bold text-slate-900 mb-3">핵심 역량 및 소개</h3>
                                    <p className="text-slate-600 leading-relaxed whitespace-pre-wrap">{viewingProfile.description}</p>
                                    <div className="mt-4 flex flex-wrap gap-2">
                                        {viewingProfile.tags?.map(tag => (
                                            <span key={tag} className="px-3 py-1 bg-white border border-slate-200 rounded-full text-sm text-slate-600 font-medium">#{tag}</span>
                                        ))}
                                    </div>
                                </div>
                                <button
                                    onClick={handleProposeCollaboration}
                                    className="w-full py-4 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl shadow-lg shadow-primary-200 transition-all text-lg"
                                >
                                    협업 제안하기
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
