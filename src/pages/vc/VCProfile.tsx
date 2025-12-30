import React from 'react';
import { Building, Shield, Target } from 'lucide-react';

const VCProfile = () => {
    return (
        <div className="pt-24 pb-20 container mx-auto px-4 max-w-5xl">
            <h1 className="text-2xl font-bold text-slate-900 mb-8">투자사 프로필 (VC Profile)</h1>

            <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-1 space-y-6">
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-center">
                        <div className="w-24 h-24 bg-slate-900 rounded-xl mx-auto mb-4 flex items-center justify-center">
                            <Building className="text-white" size={40} />
                        </div>
                        <h2 className="text-xl font-bold text-slate-900 mb-1">넥스트 벤처스</h2>
                        <p className="text-sm text-slate-500 mb-4">Seoul, Korea</p>
                        <div className="flex flex-wrap gap-2 justify-center mb-6">
                            <span className="px-2 py-1 bg-slate-100 rounded text-xs font-medium text-slate-600">Series A</span>
                            <span className="px-2 py-1 bg-slate-100 rounded text-xs font-medium text-slate-600">Deep Tech</span>
                        </div>
                        <button className="w-full py-2 border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50">기본 정보 수정</button>
                    </div>

                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                        <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                            <Shield size={16} /> 컴플라이언스
                        </h3>
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-slate-500">등록번호</span>
                                <span className="font-mono text-slate-900">2024-VC-042</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-slate-500">전문인력</span>
                                <span className="font-mono text-slate-900">5명 / 3명 (충족)</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="md:col-span-2 space-y-8">
                    <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
                        <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                            <Target size={20} className="text-red-500" /> 투자 철학 및 선호도
                        </h3>

                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">투자 철학 (AI 학습용)</label>
                                <textarea
                                    className="w-full h-32 px-4 py-3 border border-slate-200 rounded-xl resize-none text-sm leading-relaxed"
                                    defaultValue="우리는 세상을 바꿀 혁신적인 기술에 투자합니다. 특히 AI, 로보틱스, 우주 산업 등 당장의 수익보다는 미래의 파괴적 혁신을 주도할 수 있는 창업팀을 선호합니다. 창업자의 회복탄력성(Resilience)과 시장에 대한 집요함을 가장 중요하게 평가합니다."
                                />
                                <p className="text-xs text-slate-400 mt-2 text-right">이 내용은 딜 스크리닝 AI 에이전트의 판단 기준으로 활용됩니다.</p>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">선호 투자 단계</label>
                                    <div className="flex gap-2">
                                        {['Seed', 'Pre-A', 'Series A'].map(stage => (
                                            <button key={stage} className="flex-1 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-bold border border-blue-100">{stage}</button>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">Ticket Size</label>
                                    <div className="flex items-center gap-2">
                                        <input type="text" className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" defaultValue="5억" />
                                        <span className="text-slate-400">~</span>
                                        <input type="text" className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" defaultValue="30억" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-bold text-slate-900">심사역(Reviewer) 관리</h3>
                            <button className="text-sm text-primary-600 font-bold">+ 심사역 초대</button>
                        </div>
                        <ul className="divide-y divide-slate-100">
                            {[1, 2, 3].map((i) => (
                                <li key={i} className="py-4 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-slate-100"></div>
                                        <div>
                                            <p className="font-bold text-slate-900">James Lee</p>
                                            <p className="text-xs text-slate-500">Partner • james@nextvc.com</p>
                                        </div>
                                    </div>
                                    <button className="text-slate-400 hover:text-red-500 text-sm">관리</button>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VCProfile;
