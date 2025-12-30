import React from 'react';
import { Filter, Star, MessageCircle, FileText } from 'lucide-react';

const DealFlow = () => {
    return (
        <div className="pt-24 pb-20 container mx-auto px-4 max-w-7xl h-screen flex flex-col">
            <div className="flex justify-between items-center mb-6 shrink-0">
                <h1 className="text-2xl font-bold text-slate-900">Deal Flow (Pipeline)</h1>
                <div className="flex gap-2">
                    <button className="px-4 py-2 border border-slate-200 rounded-lg text-sm flex items-center gap-2 hover:bg-slate-50">
                        <Filter size={16} /> 필터
                    </button>
                    <button className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-bold hover:bg-primary-700">
                        + 딜 등록
                    </button>
                </div>
            </div>

            {/* AI Insight Widget */}
            <div className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white p-4 rounded-xl mb-6 flex items-center justify-between shrink-0 shadow-lg">
                <div className="flex items-center gap-4">
                    <div className="p-2 bg-white/20 rounded-lg">
                        <Star className="text-yellow-300" fill="currentColor" />
                    </div>
                    <div>
                        <p className="font-bold">AI Recommendation</p>
                        <p className="text-sm text-white/80">현재 파이프라인 중 '테크스타터' 기업의 성공 확률이 85%로 예측됩니다.</p>
                    </div>
                </div>
                <button className="px-3 py-1.5 bg-white text-indigo-600 rounded text-sm font-bold hover:bg-indigo-50">분석 리포트 보기</button>
            </div>

            {/* Kanban Board */}
            <div className="flex-1 overflow-x-auto overflow-y-hidden pb-4">
                <div className="flex gap-6 h-full min-w-[1200px]">
                    {/* Column 1: Screening */}
                    <div className="flex-1 flex flex-col bg-slate-100 rounded-2xl p-4">
                        <div className="flex justify-between items-center mb-4 px-2">
                            <h3 className="font-bold text-slate-700">스크리닝 (5)</h3>
                            <span className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-xs font-bold text-slate-500">5</span>
                        </div>
                        <div className="flex-1 overflow-y-auto space-y-3">
                            {/* Card */}
                            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 hover:shadow-md cursor-pointer group">
                                <div className="flex justify-between mb-2">
                                    <span className="text-[10px] bg-slate-100 px-2 py-0.5 rounded text-slate-500">SaaS</span>
                                    <span className="text-xs text-slate-400">어제</span>
                                </div>
                                <h4 className="font-bold text-slate-900 mb-1 group-hover:text-primary-600">클라우드웍스</h4>
                                <p className="text-xs text-slate-500 mb-3 line-clamp-2">중소기업을 위한 노코드 ERP 솔루션 개발사...</p>
                                <div className="flex items-center justify-between pt-3 border-t border-slate-50">
                                    <div className="flex -space-x-2">
                                        <div className="w-6 h-6 rounded-full bg-blue-100 border-2 border-white"></div>
                                    </div>
                                    <div className="flex gap-2 text-slate-400">
                                        <FileText size={14} />
                                        <MessageCircle size={14} />
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 hover:shadow-md cursor-pointer">
                                <div className="flex justify-between mb-2">
                                    <span className="text-[10px] bg-slate-100 px-2 py-0.5 rounded text-slate-500">Bio</span>
                                    <span className="text-xs text-slate-400">2일 전</span>
                                </div>
                                <h4 className="font-bold text-slate-900 mb-1">진바이오</h4>
                                <p className="text-xs text-slate-500 mb-3">암 진단 AI 솔루션</p>
                            </div>
                        </div>
                    </div>

                    {/* Column 2: IR/Meeting */}
                    <div className="flex-1 flex flex-col bg-slate-100 rounded-2xl p-4">
                        <div className="flex justify-between items-center mb-4 px-2">
                            <h3 className="font-bold text-slate-700">IR 미팅 (3)</h3>
                            <span className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-xs font-bold text-slate-500">3</span>
                        </div>
                        <div className="flex-1 overflow-y-auto space-y-3">
                            <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-blue-500">
                                <h4 className="font-bold text-slate-900 mb-1">테크스타터</h4>
                                <p className="text-xs text-slate-500 mb-2">AI 기반 교육 플랫폼</p>
                                <div className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded inline-block mb-2">
                                    AI Score: 85점
                                </div>
                                <p className="text-[10px] text-slate-400">다음주 화요일 미팅 예정</p>
                            </div>
                        </div>
                    </div>

                    {/* Column 3: Due Diligence */}
                    <div className="flex-1 flex flex-col bg-slate-100 rounded-2xl p-4">
                        <div className="flex justify-between items-center mb-4 px-2">
                            <h3 className="font-bold text-slate-700">실사 (Due Diligence) (1)</h3>
                            <span className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-xs font-bold text-slate-500">1</span>
                        </div>
                        <div className="flex-1 overflow-y-auto space-y-3">
                            <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-amber-500">
                                <h4 className="font-bold text-slate-900 mb-1">퓨처모빌리티</h4>
                                <p className="text-xs text-slate-500 mb-2">자율주행 센서 개발</p>
                                <div className="w-full bg-slate-100 rounded-full h-1.5 mb-2">
                                    <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: '60%' }}></div>
                                </div>
                                <span className="text-[10px] text-slate-400">기술성 평가 진행 중</span>
                            </div>
                        </div>
                    </div>

                    {/* Column 4: IC */}
                    <div className="flex-1 flex flex-col bg-slate-100 rounded-2xl p-4">
                        <div className="flex justify-between items-center mb-4 px-2">
                            <h3 className="font-bold text-slate-700">투자심의 (IC) (0)</h3>
                            <span className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-xs font-bold text-slate-500">0</span>
                        </div>
                        <div className="flex-1 flex items-center justify-center text-slate-400 text-sm">
                            대기 중인 딜이 없습니다.
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DealFlow;
