import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Calendar, Building2, ChevronRight, Download } from 'lucide-react';
import { MOCK_GOV_PROJECTS } from './govSupportData';

const GovSupportList = () => {
    const navigate = useNavigate();
    const [filterCategory, setFilterCategory] = useState('전체');
    const [searchTerm, setSearchTerm] = useState('');

    const categories = ['전체', '금융', '기술', '인력', '수출', '내수', '창업', '경영', '기타'];

    const filteredProjects = MOCK_GOV_PROJECTS.filter(p => {
        const matchCategory = filterCategory === '전체' || p.category === filterCategory;
        const matchSearch = p.title.includes(searchTerm) || p.department.includes(searchTerm);
        return matchCategory && matchSearch;
    });

    return (
        <div className="min-h-screen bg-slate-50 pt-20 pb-12">
            <div className="container mx-auto px-4 md:px-6">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-slate-900 mb-4">정부지원사업</h1>
                    <p className="text-slate-600">
                        중소벤처기업부 및 각 지자체에서 제공하는 다양한 지원사업을 한눈에 확인하세요.
                    </p>
                </div>

                {/* Search & Filter */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-8">
                    <div className="flex flex-col gap-6 mb-6">
                        <div className="relative w-full">
                            <div className="relative">
                                <Search className="absolute left-4 top-4 text-slate-400" size={20} />
                                <textarea
                                    placeholder="어떤 지원사업을 찾고 계신가요? (예: 초기 창업기업을 위한 마케팅 지원사업 찾아줘)"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full pl-12 pr-4 py-3 min-h-[100px] bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-100 transition-all resize-none text-slate-700"
                                />
                            </div>
                            <div className="text-right mt-2">
                                <button className="bg-slate-900 text-white px-6 py-2 rounded-lg hover:bg-slate-700 transition-colors text-sm font-medium">
                                    AI 검색
                                </button>
                            </div>
                        </div>
                        <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setFilterCategory(cat)}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${filterCategory === cat
                                        ? 'bg-primary-600 text-white'
                                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* List */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-slate-50 border-b border-slate-200">
                                <tr>
                                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600 w-24">상태</th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">사업명</th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600 w-48">소관부처/기관</th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600 w-64">신청기간</th>
                                    <th className="px-6 py-4 text-center text-sm font-semibold text-slate-600 w-24">조회수</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {filteredProjects.map(project => (
                                    <tr
                                        key={project.id}
                                        onClick={() => navigate(`/gov-support/${project.id}`)}
                                        className="hover:bg-slate-50 cursor-pointer transition-colors group"
                                    >
                                        <td className="px-6 py-4">
                                            <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${project.status === '접수중' ? 'bg-blue-100 text-blue-700' :
                                                project.status === '접수마감' ? 'bg-slate-100 text-slate-600' :
                                                    'bg-amber-100 text-amber-700'
                                                }`}>
                                                {project.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <span className="text-slate-400 text-xs border border-slate-200 px-1.5 py-0.5 rounded">{project.category}</span>
                                                <span className="font-medium text-slate-900 group-hover:text-primary-600 transition-colors line-clamp-1">{project.title}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-sm text-slate-900">{project.department}</div>
                                            <div className="text-xs text-slate-500">{project.agency}</div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2 text-sm text-slate-600">
                                                <Calendar size={14} />
                                                {project.period}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-center text-sm text-slate-500">
                                            {project.views.toLocaleString()}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {filteredProjects.length === 0 && (
                        <div className="p-12 text-center text-slate-500">
                            검색 결과가 없습니다.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default GovSupportList;
