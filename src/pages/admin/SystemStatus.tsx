import React from 'react';
import { Database, Server, RefreshCw, CheckCircle, XCircle } from 'lucide-react';

const SystemStatus = () => {
    return (
        <div className="pt-24 pb-20 container mx-auto px-4 max-w-6xl">
            <h1 className="text-2xl font-bold text-slate-900 mb-8">시스템 상태 및 데이터 관리</h1>

            <div className="grid md:grid-cols-2 gap-8">
                {/* External API Sync */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                        <h2 className="font-bold text-slate-900 flex items-center gap-2">
                            <Database size={18} /> 외부 데이터 연동
                        </h2>
                        <button className="text-xs flex items-center gap-1 text-slate-500 hover:text-slate-900">
                            <RefreshCw size={12} /> Sync Now
                        </button>
                    </div>
                    <div className="p-6 space-y-4">
                        {[
                            { name: 'K-Startup 지원사업 DB', status: 'normal', last: '10분 전' },
                            { name: 'KIPRIS 특허 정보', status: 'normal', last: '1시간 전' },
                            { name: 'DART 기업 공시', status: 'error', last: '5시간 전' },
                            { name: 'NICE 신용평가 정보', status: 'normal', last: '1일 전' },
                        ].map((api, idx) => (
                            <div key={idx} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                                <div>
                                    <p className="font-bold text-slate-900 text-sm">{api.name}</p>
                                    <p className="text-xs text-slate-500">Last Sync: {api.last}</p>
                                </div>
                                {api.status === 'normal' ? (
                                    <span className="flex items-center gap-1 text-xs font-bold text-green-600 bg-green-100 px-2 py-1 rounded">
                                        <CheckCircle size={12} /> 정상
                                    </span>
                                ) : (
                                    <span className="flex items-center gap-1 text-xs font-bold text-red-600 bg-red-100 px-2 py-1 rounded">
                                        <XCircle size={12} /> 오류
                                    </span>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* AI Pipeline Status */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-slate-100">
                        <h2 className="font-bold text-slate-900 flex items-center gap-2">
                            <Server size={18} /> AI 모델 파이프라인
                        </h2>
                    </div>
                    <div className="p-6">
                        <table className="w-full text-left text-sm">
                            <thead>
                                <tr className="text-slate-400 border-b border-slate-100">
                                    <th className="pb-3 font-medium">모델명</th>
                                    <th className="pb-3 font-medium">버전</th>
                                    <th className="pb-3 font-medium">상태</th>
                                    <th className="pb-3 font-medium text-right">부하</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                <tr>
                                    <td className="py-4 font-bold text-slate-700">Corp-LLM-Pro</td>
                                    <td className="py-4 text-slate-500">v2.1.0</td>
                                    <td className="py-4"><span className="text-green-600">Running</span></td>
                                    <td className="py-4 text-right">42%</td>
                                </tr>
                                <tr>
                                    <td className="py-4 font-bold text-slate-700">Match-Embedder</td>
                                    <td className="py-4 text-slate-500">v1.0.5</td>
                                    <td className="py-4"><span className="text-green-600">Running</span></td>
                                    <td className="py-4 text-right">15%</td>
                                </tr>
                                <tr>
                                    <td className="py-4 font-bold text-slate-700">Doc-Analyzer</td>
                                    <td className="py-4 text-slate-500">v3.0.0-beta</td>
                                    <td className="py-4"><span className="text-amber-600">Deploying..</span></td>
                                    <td className="py-4 text-right">-</td>
                                </tr>
                            </tbody>
                        </table>

                        <div className="mt-6 p-4 bg-slate-900 text-white rounded-xl text-center">
                            <p className="text-xs text-slate-400 mb-2">GPU Cluster Status</p>
                            <div className="flex justify-center gap-2">
                                {[1, 2, 3, 4].map(i => <div key={i} className="w-8 h-2 bg-green-500 rounded-full animate-pulse"></div>)}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SystemStatus;
