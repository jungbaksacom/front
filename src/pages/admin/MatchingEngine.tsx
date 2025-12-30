import React from 'react';
import { GitMerge, User, Building, ArrowRight, RefreshCw } from 'lucide-react';

const MatchingEngine = () => {
    return (
        <div className="pt-24 pb-20 container mx-auto px-4 max-w-6xl">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-2xl font-bold text-slate-900">매칭 엔진 모니터링</h1>
                <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm hover:bg-slate-50">
                    <RefreshCw size={14} /> 새로고침
                </button>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                {/* Live Matching Feed */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden h-[600px] flex flex-col">
                    <div className="p-4 border-b border-slate-100 bg-slate-50">
                        <h2 className="font-bold text-slate-900 flex items-center gap-2">
                            <GitMerge size={18} /> 실시간 매칭 로그
                        </h2>
                    </div>
                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <div key={i} className="flex flex-col gap-2 p-4 bg-slate-50 rounded-xl border border-slate-100 text-sm">
                                <div className="flex justify-between text-xs text-slate-400 mb-1">
                                    <span>ID: #MATCH-{20240000 + i}</span>
                                    <span>Just now</span>
                                </div>
                                <div className="flex items-center justify-between gap-4">
                                    <div className="flex items-center gap-2 flex-1">
                                        <div className="w-8 h-8 rounded bg-white border border-slate-200 flex items-center justify-center">
                                            <Building size={16} className="text-slate-400" />
                                        </div>
                                        <div className="font-bold text-slate-700">스타트업 A</div>
                                    </div>
                                    <ArrowRight size={14} className="text-slate-300" />
                                    <div className="flex items-center gap-2 flex-1 justify-end">
                                        <div className="font-bold text-indigo-600">전문가 B</div>
                                        <div className="w-8 h-8 rounded bg-indigo-50 border border-indigo-100 flex items-center justify-center">
                                            <User size={16} className="text-indigo-500" />
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-2 pt-2 border-t border-slate-200 flex justify-between items-center">
                                    <span className="text-xs text-slate-500">키워드: #SaaS #Global</span>
                                    <span className="text-xs font-bold text-green-600">적합도 92%</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Configuration */}
                <div className="space-y-6">
                    <div className="bg-slate-900 text-white p-6 rounded-2xl">
                        <h3 className="font-bold mb-4">매칭 가중치 설정</h3>
                        <div className="space-y-6">
                            <div>
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-slate-400">전문 분야 일치도</span>
                                    <span className="font-bold">40%</span>
                                </div>
                                <input type="range" className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer" defaultValue="40" />
                            </div>
                            <div>
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-slate-400">과거 프로젝트 평점</span>
                                    <span className="font-bold">30%</span>
                                </div>
                                <input type="range" className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer" defaultValue="30" />
                            </div>
                            <div>
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-slate-400">응답 속도</span>
                                    <span className="font-bold">20%</span>
                                </div>
                                <input type="range" className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer" defaultValue="20" />
                            </div>
                            <div className="pt-4 flex justify-end">
                                <button className="px-4 py-2 bg-indigo-600 rounded-lg text-sm font-bold hover:bg-indigo-500">설정 적용</button>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                        <h3 className="font-bold text-slate-900 mb-4">통계 요약 (Weekly)</h3>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <span className="text-slate-600 text-sm">총 매칭 시도</span>
                                <span className="font-bold text-slate-900">1,240건</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-slate-600 text-sm">성사율 (매칭 → 미팅)</span>
                                <span className="font-bold text-blue-600">24.5%</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-slate-600 text-sm">평균 소요 시간</span>
                                <span className="font-bold text-slate-900">1.2초</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MatchingEngine;
