import React from 'react';
import { BarChart3, Search, FileText } from 'lucide-react';

const MatchingAnalysis = () => {
    return (
        <div className="pt-24 pb-20 container mx-auto px-4">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 mb-8">
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 bg-indigo-100 text-indigo-600 rounded-xl">
                        <BarChart3 size={24} />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">매칭 의뢰 분석</h1>
                        <p className="text-slate-500">스타트업과 전문가/투자자 간의 매칭 의뢰 현황을 분석합니다.</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                        <h3 className="font-semibold text-slate-700 mb-2">신규 매칭 요청</h3>
                        <p className="text-3xl font-bold text-indigo-600">24건</p>
                        <p className="text-sm text-slate-500 mt-1">전일 대비 +3건</p>
                    </div>
                    <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                        <h3 className="font-semibold text-slate-700 mb-2">진행 중인 매칭</h3>
                        <p className="text-3xl font-bold text-blue-600">12건</p>
                        <p className="text-sm text-slate-500 mt-1">평균 진행 기간 5일</p>
                    </div>
                    <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                        <h3 className="font-semibold text-slate-700 mb-2">매칭 완료율</h3>
                        <p className="text-3xl font-bold text-emerald-600">85%</p>
                        <p className="text-sm text-slate-500 mt-1">최근 30일 기준</p>
                    </div>
                </div>

                <div className="flex items-center justify-center py-12 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50/50">
                    <div className="text-center">
                        <BarChart3 className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                        <h3 className="text-lg font-medium text-slate-600 mb-1">상세 분석 차트 준비 중</h3>
                        <p className="text-slate-400">데이터 시각화 기능이 곧 업데이트될 예정입니다.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MatchingAnalysis;
