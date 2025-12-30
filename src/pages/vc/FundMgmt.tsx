import React from 'react';
import { PieChart, TrendingUp, DollarSign } from 'lucide-react';

const FundMgmt = () => {
    return (
        <div className="pt-24 pb-20 container mx-auto px-4 max-w-6xl">
            <h1 className="text-2xl font-bold text-slate-900 mb-8">펀드 운용 (Fund Operations)</h1>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="bg-slate-900 text-white p-8 rounded-2xl col-span-2 relative overflow-hidden">
                    <div className="relative z-10">
                        <p className="text-slate-400 mb-2">운용사 전체 AUM</p>
                        <h2 className="text-4xl font-bold mb-6">₩ 450.0 억</h2>
                        <div className="flex gap-8">
                            <div>
                                <p className="text-xs text-slate-400 mb-1">투자 집행율</p>
                                <p className="font-bold text-xl text-green-400">42%</p>
                            </div>
                            <div>
                                <p className="text-xs text-slate-400 mb-1">잔여 투자 여력 (Dry Powder)</p>
                                <p className="font-bold text-xl">₩ 261.0 억</p>
                            </div>
                        </div>
                    </div>
                    <div className="absolute right-0 bottom-0 opacity-10">
                        <TrendingUp size={200} />
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center">
                    <h3 className="font-bold text-slate-900 mb-4">펀드 구성</h3>
                    <div className="flex items-center gap-4 mb-2">
                        <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                        <div className="flex-1 text-sm text-slate-600">넥스트 1호 스마트펀드</div>
                        <div className="font-bold text-slate-900">30%</div>
                    </div>
                    <div className="flex items-center gap-4 mb-2">
                        <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                        <div className="flex-1 text-sm text-slate-600">딥테크 혁신 2호</div>
                        <div className="font-bold text-slate-900">50%</div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="w-3 h-3 rounded-full bg-slate-300"></div>
                        <div className="flex-1 text-sm text-slate-600">청년창업 3호 (결성중)</div>
                        <div className="font-bold text-slate-900">20%</div>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                    <h3 className="font-bold text-slate-900">운용 펀드 리스트</h3>
                    <button className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-bold shadow-sm hover:bg-primary-700">
                        + 신규 조합 결성
                    </button>
                </div>
                <table className="w-full text-left">
                    <thead className="bg-slate-50 text-slate-500 text-sm font-medium">
                        <tr>
                            <th className="px-6 py-4">조합명</th>
                            <th className="px-6 py-4">결성총액</th>
                            <th className="px-6 py-4">결성일 / 만기일</th>
                            <th className="px-6 py-4">투자 기업 수</th>
                            <th className="px-6 py-4">상태</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        <tr className="hover:bg-slate-50">
                            <td className="px-6 py-4 font-bold text-slate-900">넥스트 1호 스마트펀드</td>
                            <td className="px-6 py-4">150억</td>
                            <td className="px-6 py-4 text-sm text-slate-500">2023.01.01 ~ 2030.12.31</td>
                            <td className="px-6 py-4">12개사</td>
                            <td className="px-6 py-4">
                                <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-bold">운용 중</span>
                            </td>
                        </tr>
                        <tr className="hover:bg-slate-50">
                            <td className="px-6 py-4 font-bold text-slate-900">딥테크 혁신 2호 펀드</td>
                            <td className="px-6 py-4">200억</td>
                            <td className="px-6 py-4 text-sm text-slate-500">2024.06.01 ~ 2032.05.31</td>
                            <td className="px-6 py-4">3개사</td>
                            <td className="px-6 py-4">
                                <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-bold">운용 중</span>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default FundMgmt;
