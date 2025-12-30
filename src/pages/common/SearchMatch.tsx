import React, { useState } from 'react';
import { Search, MapPin, Briefcase, Star, ArrowRight } from 'lucide-react';

const SearchMatch = () => {
    const [query, setQuery] = useState('');

    return (
        <div className="pt-24 pb-20 container mx-auto px-4 max-w-5xl">
            <div className="text-center mb-12">
                <h1 className="text-3xl font-bold text-slate-900 mb-4">전문가 및 파트너 찾기</h1>
                <p className="text-slate-600 mb-8 max-w-2xl mx-auto">
                    AI가 귀사의 프로젝트에 딱 맞는 전문가와 투자사를 매칭해드립니다.<br />
                    자연어 검색으로 원하는 프로필을 찾아보세요.
                </p>

                <div className="max-w-2xl mx-auto relative cursor-text group">
                    <div className="absolute inset-0 bg-primary-500 opacity-20 blur-xl rounded-full scale-95 group-hover:scale-100 transition-transform"></div>
                    <div className="relative bg-white rounded-full shadow-lg border border-slate-200 flex items-center p-2">
                        <Search className="ml-4 text-slate-400" size={24} />
                        <input
                            type="text"
                            className="flex-1 px-4 py-3 bg-transparent focus:outline-none text-lg"
                            placeholder="예: 바이오 헬스케어 분야 시리즈 A 투자 심사역"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                        />
                        <button className="px-6 py-3 bg-primary-600 text-white rounded-full font-bold hover:bg-primary-700 transition-colors">
                            검색
                        </button>
                    </div>
                </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-lg transition-shadow cursor-pointer group">
                        <div className="flex items-start justify-between mb-4">
                            <div className="flex gap-4">
                                <div className="w-12 h-12 bg-slate-100 rounded-full"></div>
                                <div>
                                    <h3 className="font-bold text-slate-900">Expert Name {i}</h3>
                                    <p className="text-sm text-slate-500">경영 컨설턴트</p>
                                </div>
                            </div>
                            <span className="flex items-center gap-1 text-sm font-bold text-amber-500">
                                <Star size={14} fill="currentColor" /> 4.9
                            </span>
                        </div>
                        <p className="text-sm text-slate-600 mb-4 line-clamp-2">
                            10년 이상의 IT 스타트업 컨설팅 경험을 보유하고 있으며, 특히 TIPS 프로그램 선정 전략에 강점이 있습니다.
                        </p>
                        <div className="flex flex-wrap gap-2 mb-4">
                            {['TIPS', 'R&D', 'IT서비스'].map(tag => (
                                <span key={tag} className="px-2 py-1 bg-slate-50 text-slate-500 text-xs rounded">{tag}</span>
                            ))}
                        </div>
                        <button className="w-full py-2 border border-slate-200 rounded-lg text-sm font-bold text-slate-600 hover:bg-slate-50 group-hover:text-primary-600 group-hover:border-primary-200 transition-colors">
                            프로필 보기
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SearchMatch;
