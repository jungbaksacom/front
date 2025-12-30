import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, Trash2, Clock, Mail, ChevronRight, Bell, Settings } from 'lucide-react';
import { MOCK_CONDITIONS, MOCK_NEWSLETTERS } from './newsletterData';
import type { SearchCondition } from './newsletterData';

const NewsletterPage = () => {
    const navigate = useNavigate();
    const [conditions, setConditions] = useState<SearchCondition[]>(MOCK_CONDITIONS);
    const [searchTerm, setSearchTerm] = useState('');

    return (
        <div className="min-h-screen bg-slate-50 pt-20 pb-12">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Left Sidebar: Search Conditions */}
                    <div className="w-full lg:w-1/3 space-y-6">
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                                    <Bell className="text-primary-600" size={20} />
                                    검색 조건
                                </h2>
                                <button className="p-2 bg-primary-50 text-primary-600 rounded-lg hover:bg-primary-100 transition-colors">
                                    <Plus size={20} />
                                </button>
                            </div>

                            {/* Add Condition (Simple Input) */}
                            <div className="mb-6">
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                    <input
                                        type="text"
                                        placeholder="새로운 키워드 추가..."
                                        className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-100 transition-all"
                                    />
                                </div>
                            </div>

                            {/* Condition List */}
                            <div className="space-y-3">
                                {conditions.map(condition => (
                                    <div key={condition.id} className="flex items-center justify-between p-3 bg-white border border-slate-200 rounded-xl hover:border-primary-200 transition-colors group">
                                        <div>
                                            <div className="font-semibold text-slate-800">{condition.keyword}</div>
                                            <div className="text-xs text-slate-500 flex items-center gap-2 mt-1">
                                                <span className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-600">{condition.frequency}</span>
                                                <span>{condition.sources.join(', ')}</span>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg">
                                                <Settings size={16} />
                                            </button>
                                            <button className="p-1.5 text-slate-400 hover:text-red-500 rounded-lg">
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Info Box */}
                        <div className="bg-indigo-50 rounded-2xl p-6 border border-indigo-100">
                            <h3 className="font-semibold text-indigo-900 mb-2">맞춤형 인사이트</h3>
                            <p className="text-sm text-indigo-700 leading-relaxed">
                                설정한 키워드에 맞춰 매일/매주 최신 트렌드와 뉴스를 수집하여 브리핑해 드립니다.
                                중요한 정보를 놓치지 마세요.
                            </p>
                        </div>
                    </div>

                    {/* Right Main: Newsletter History */}
                    <div className="w-full lg:w-2/3">
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                            <div className="p-6 border-b border-slate-200 flex items-center justify-between">
                                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                                    <Mail className="text-slate-600" size={24} />
                                    발행된 뉴스레터
                                </h2>
                                <div className="text-sm text-slate-500">최근 30일 내역</div>
                            </div>

                            <div className="divide-y divide-slate-100">
                                {MOCK_NEWSLETTERS.map(issue => (
                                    <div
                                        key={issue.id}
                                        onClick={() => navigate(`/newsletters/${issue.id}`)}
                                        className="p-6 hover:bg-slate-50 transition-colors cursor-pointer group"
                                    >
                                        <div className="flex items-start justify-between mb-2">
                                            <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary-600 transition-colors">
                                                {issue.title}
                                            </h3>
                                            <ChevronRight className="text-slate-300 group-hover:text-primary-400 transition-colors" size={20} />
                                        </div>
                                        <div className="flex items-center gap-4 text-sm text-slate-500 mb-3">
                                            <span className="flex items-center gap-1">
                                                <Clock size={16} />
                                                {issue.dateGenerated}
                                            </span>
                                            <span className="bg-slate-100 px-2 py-0.5 rounded text-slate-600 font-medium text-xs">
                                                {issue.items.length}개의 기사
                                            </span>
                                        </div>
                                        <div className="text-slate-600 text-sm line-clamp-2">
                                            {issue.items[0].title}, {issue.items[1].title}...
                                        </div>
                                    </div>
                                ))}
                            </div>
                            {MOCK_NEWSLETTERS.length === 0 && (
                                <div className="p-12 text-center text-slate-500">
                                    발행된 뉴스레터가 없습니다.
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NewsletterPage;
