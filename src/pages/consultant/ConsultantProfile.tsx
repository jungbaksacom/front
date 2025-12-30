import React from 'react';
import { User, Award, BookOpen, Share2 } from 'lucide-react';

const ConsultantProfile = () => {
    return (
        <div className="pt-24 pb-20 container mx-auto px-4 max-w-4xl">
            <h1 className="text-2xl font-bold text-slate-900 mb-8">전문가 프로필 관리</h1>

            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                <div className="h-32 bg-gradient-to-r from-blue-600 to-indigo-600 relative">
                    <button className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 text-white px-3 py-1 rounded text-sm backdrop-blur-sm transition-colors">
                        커버 이미지 변경
                    </button>
                </div>
                <div className="px-8 pb-8">
                    <div className="relative -mt-16 mb-6 flex justify-between items-end">
                        <div className="w-32 h-32 bg-white rounded-full p-1 shadow-lg">
                            <div className="w-full h-full bg-slate-100 rounded-full flex items-center justify-center text-slate-300">
                                <User size={48} />
                            </div>
                        </div>
                        <div className="flex gap-2 mb-2">
                            <button className="px-4 py-2 border border-slate-200 rounded-lg text-slate-600 text-sm hover:bg-slate-50 flex items-center gap-2">
                                <Share2 size={16} /> 프로필 공유
                            </button>
                            <button className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm hover:bg-primary-700">
                                변경사항 저장
                            </button>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-bold text-slate-900 mb-2">이름 / 직함</label>
                                <div className="flex gap-2">
                                    <input type="text" className="flex-1 px-4 py-2 border border-slate-200 rounded-lg" defaultValue="김전문" />
                                    <input type="text" className="w-1/3 px-4 py-2 border border-slate-200 rounded-lg" defaultValue="수석 컨설턴트" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-900 mb-2">전문 분야</label>
                                <div className="flex flex-wrap gap-2 mb-2">
                                    {['경영전략', '투자유치', '마케팅'].map(tag => (
                                        <span key={tag} className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm font-medium flex items-center gap-1">
                                            {tag} <button className="hover:text-blue-800">×</button>
                                        </span>
                                    ))}
                                    <button className="px-3 py-1 border border-dashed border-slate-300 text-slate-400 rounded-full text-sm hover:border-primary-500 hover:text-primary-600">+ 추가</button>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-900 mb-2">소개글</label>
                                <textarea className="w-full px-4 py-2 border border-slate-200 rounded-lg h-32" defaultValue="10년차 경영 컨설턴트로서 스타트업의 초기 성장 전략 수립을 전문으로 하고 있습니다." />
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                                <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                                    <Award size={18} className="text-amber-500" /> 주요 이력 및 자격
                                </h3>
                                <ul className="space-y-3">
                                    <li className="flex items-center gap-2 text-sm text-slate-600 bg-white p-3 rounded border border-slate-200">
                                        <div className="w-2 h-2 rounded-full bg-slate-400"></div>
                                        (전) 맥킨지 코리아, Associate
                                    </li>
                                    <li className="flex items-center gap-2 text-sm text-slate-600 bg-white p-3 rounded border border-slate-200">
                                        <div className="w-2 h-2 rounded-full bg-slate-400"></div>
                                        경영지도사 1급 보유
                                    </li>
                                    <button className="w-full text-center py-2 text-sm text-primary-600 hover:bg-white rounded border border-transparent hover:border-slate-200 transition-all">
                                        + 이력 추가
                                    </button>
                                </ul>
                            </div>

                            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                                <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                                    <BookOpen size={18} className="text-emerald-500" /> 등록된 방법론
                                </h3>
                                <div className="text-center py-6 text-slate-400 text-sm">
                                    아직 등록된 나만의 방법론이 없습니다.<br />
                                    <button className="text-primary-600 underline mt-2 hover:text-primary-700">방법론 등록하기</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ConsultantProfile;
