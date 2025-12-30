import React from 'react';
import { Network, Users, MessageSquare } from 'lucide-react';

const Cooperation = () => {
    return (
        <div className="pt-24 pb-20 container mx-auto px-4 max-w-6xl">
            <h1 className="text-2xl font-bold text-slate-900 mb-6">협업 공간 (Cooperation Space)</h1>

            <div className="flex gap-6 h-[700px]">
                {/* Channel List */}
                <div className="w-64 shrink-0 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
                    <div className="p-4 border-b border-slate-100">
                        <h2 className="font-bold text-slate-900 mb-1">채널 목록</h2>
                    </div>
                    <div className="flex-1 overflow-y-auto p-2 space-y-1">
                        <div className="px-3 py-2 bg-primary-50 text-primary-700 rounded-lg text-sm font-bold flex items-center justify-between">
                            <span># 일반</span>
                            <span className="w-5 h-5 bg-primary-200 rounded-full text-[10px] flex items-center justify-center">2</span>
                        </div>
                        <div className="px-3 py-2 text-slate-600 hover:bg-slate-50 rounded-lg text-sm"># 프로젝트_알파_공유</div>
                        <div className="px-3 py-2 text-slate-600 hover:bg-slate-50 rounded-lg text-sm"># 투자사_커뮤니케이션</div>
                        <div className="px-3 py-2 text-slate-600 hover:bg-slate-50 rounded-lg text-sm"># 공지사항</div>
                    </div>
                    <div className="p-4 border-t border-slate-100">
                        <button className="w-full py-2 border border-slate-200 rounded-lg text-sm hover:bg-slate-50">+ 채널 추가</button>
                    </div>
                </div>

                {/* Chat Area */}
                <div className="flex-1 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
                    <div className="h-16 border-b border-slate-100 flex items-center justify-between px-6">
                        <div>
                            <h2 className="font-bold text-slate-900 flex items-center gap-2">
                                <Network size={18} className="text-primary-600" /> 프로젝트_알파_공유
                            </h2>
                            <p className="text-xs text-slate-500">참여자 5명 • 스타트업 A, 컨설턴트 B, VC 심사역 C</p>
                        </div>
                        <div className="flex -space-x-2">
                            {[1, 2, 3, 4].map(i => <div key={i} className={`w-8 h-8 rounded-full border-2 border-white bg-slate-200 z-${10 - i}`}></div>)}
                            <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-xs text-slate-500 font-bold z-0">+1</div>
                        </div>
                    </div>

                    <div className="flex-1 bg-slate-50 p-6 overflow-y-auto space-y-6">
                        {/* Messages */}
                        <div className="flex gap-3">
                            <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold font-mono">ST</div>
                            <div>
                                <div className="flex items-baseline gap-2 mb-1">
                                    <span className="font-bold text-slate-900">김대표 (TechStarter)</span>
                                    <span className="text-xs text-slate-400">오전 10:23</span>
                                </div>
                                <div className="bg-white border border-slate-200 p-3 rounded-2xl rounded-tl-none text-slate-700 text-sm shadow-sm">
                                    안녕하세요. 요청하신 기술 명세서 수정본 공유드립니다. 확인 부탁드립니다.
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-3 flex-row-reverse">
                            <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold font-mono">VC</div>
                            <div className="text-right">
                                <div className="flex items-baseline gap-2 mb-1 justify-end">
                                    <span className="text-xs text-slate-400">오전 10:45</span>
                                    <span className="font-bold text-slate-900">박심사역 (NextVC)</span>
                                </div>
                                <div className="bg-primary-600 text-white p-3 rounded-2xl rounded-tr-none text-sm shadow-sm text-left">
                                    네, 확인했습니다. 기술 독창성 부분이 잘 보강된 것 같네요.<br />
                                    다음주 IC 회의 안건으로 상정하겠습니다. 고생 많으셨습니다.
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="p-4 bg-white border-t border-slate-100">
                        <div className="relative">
                            <input type="text" placeholder="메시지를 입력하세요 (Shift + Enter 줄바꿈)" className="w-full pl-4 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500" />
                            <button className="absolute right-2 top-2 p-1.5 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
                                <MessageSquare size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cooperation;
