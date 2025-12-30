import React from 'react';
import { Layout, Users, Calendar, ArrowRight } from 'lucide-react';

const ConsultantProjects = () => {
    return (
        <div className="pt-24 pb-20 container mx-auto px-4 max-w-6xl">
            <h1 className="text-2xl font-bold text-slate-900 mb-8">프로젝트 관리</h1>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-4 mb-8">
                {[
                    { label: '진행 중', value: '4', color: 'text-blue-600' },
                    { label: '검토 대기', value: '2', color: 'text-amber-600' },
                    { label: '완료 임박', value: '1', color: 'text-red-600' },
                    { label: '이번 달 수주', value: '₩1,200만', color: 'text-slate-900' },
                ].map((stat, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-center">
                        <p className="text-slate-500 text-sm mb-1">{stat.label}</p>
                        <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                    </div>
                ))}
            </div>

            {/* Kanban / List */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                    <h2 className="font-bold text-slate-900">프로젝트 목록</h2>
                    <div className="flex gap-2">
                        <select className="bg-slate-50 border border-slate-200 rounded-lg text-sm px-3 py-1.5 focus:outline-none">
                            <option>전체 보기</option>
                            <option>내 담당</option>
                        </select>
                    </div>
                </div>

                <table className="w-full text-left">
                    <thead className="bg-slate-50 text-slate-500 text-sm font-medium">
                        <tr>
                            <th className="px-6 py-4">프로젝트명</th>
                            <th className="px-6 py-4">고객사</th>
                            <th className="px-6 py-4">기간</th>
                            <th className="px-6 py-4">진척률</th>
                            <th className="px-6 py-4">상태</th>
                            <th className="px-6 py-4"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        <tr className="hover:bg-slate-50 transition-colors group">
                            <td className="px-6 py-4">
                                <div className="font-bold text-slate-900">2025 R&D 과제 기획</div>
                                <div className="text-xs text-slate-400">#정부지원사업 #기술특례</div>
                            </td>
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-2">
                                    <div className="w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center text-[10px] font-bold text-indigo-600">A</div>
                                    <span className="text-sm font-medium text-slate-700">에이아이랩</span>
                                </div>
                            </td>
                            <td className="px-6 py-4 text-sm text-slate-500">24.12.01 ~ 25.01.31</td>
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-2">
                                    <div className="w-24 bg-slate-100 h-1.5 rounded-full">
                                        <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: '45%' }}></div>
                                    </div>
                                    <span className="text-xs text-blue-600 font-bold">45%</span>
                                </div>
                            </td>
                            <td className="px-6 py-4">
                                <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-bold">정상 진행</span>
                            </td>
                            <td className="px-6 py-4 text-right">
                                <button className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-full transition-colors">
                                    <ArrowRight size={18} />
                                </button>
                            </td>
                        </tr>
                        {/* More rows */}
                        <tr className="hover:bg-slate-50 transition-colors group">
                            <td className="px-6 py-4">
                                <div className="font-bold text-slate-900">시리즈 A 투자 유치 자문</div>
                                <div className="text-xs text-slate-400">#IR #Valuation</div>
                            </td>
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-2">
                                    <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center text-[10px] font-bold text-orange-600">B</div>
                                    <span className="text-sm font-medium text-slate-700">비트솔루션</span>
                                </div>
                            </td>
                            <td className="px-6 py-4 text-sm text-slate-500">24.11.15 ~ 25.02.28</td>
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-2">
                                    <div className="w-24 bg-slate-100 h-1.5 rounded-full">
                                        <div className="bg-green-500 h-1.5 rounded-full" style={{ width: '70%' }}></div>
                                    </div>
                                    <span className="text-xs text-green-600 font-bold">70%</span>
                                </div>
                            </td>
                            <td className="px-6 py-4">
                                <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-bold">자료 제출</span>
                            </td>
                            <td className="px-6 py-4 text-right">
                                <button className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-full transition-colors">
                                    <ArrowRight size={18} />
                                </button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ConsultantProjects;
