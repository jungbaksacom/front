import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, Database, Server, GitMerge, AlertCircle, CheckCircle } from 'lucide-react';

const AdminDashboard = () => {
    const navigate = useNavigate();

    return (
        <div className="pt-24 pb-20 container mx-auto px-4 max-w-6xl">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Admin & Operations</h1>
                    <p className="text-slate-600">플랫폼 운영 상태 모니터링 및 관리</p>
                </div>
                <div className="flex gap-2">
                    <span className="flex items-center gap-1 text-xs font-bold text-green-600 bg-green-100 px-3 py-1 rounded-full">
                        <span className="w-2 h-2 rounded-full bg-green-600 animate-pulse"></span> All Systems Operational
                    </span>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
                {/* Status Cards */}
                <div onClick={() => navigate('/admin/matching')} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-blue-500 cursor-pointer transition-colors group">
                    <div className="flex justify-between items-center mb-4">
                        <div className="p-3 bg-blue-50 text-blue-600 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-colors">
                            <GitMerge size={24} />
                        </div>
                        <span className="text-xs font-bold text-slate-400">Real-time</span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-1">매칭 엔진</h3>
                    <div className="flex justify-between items-end">
                        <p className="text-2xl font-bold text-slate-900">98.5%</p>
                        <p className="text-xs text-slate-500 mb-1">매칭 성공률</p>
                    </div>
                </div>

                <div onClick={() => navigate('/admin/system')} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-purple-500 cursor-pointer transition-colors group">
                    <div className="flex justify-between items-center mb-4">
                        <div className="p-3 bg-purple-50 text-purple-600 rounded-xl group-hover:bg-purple-600 group-hover:text-white transition-colors">
                            <Database size={24} />
                        </div>
                        <span className="text-xs font-bold text-slate-400">Daily Sync</span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-1">데이터 동기화</h3>
                    <div className="flex justify-between items-end">
                        <p className="text-2xl font-bold text-slate-900">OK</p>
                        <p className="text-xs text-slate-500 mb-1">Last: 10m ago</p>
                    </div>
                </div>

                <div onClick={() => navigate('/admin/system')} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-indigo-500 cursor-pointer transition-colors group">
                    <div className="flex justify-between items-center mb-4">
                        <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                            <Server size={24} />
                        </div>
                        <span className="text-xs font-bold text-slate-400">v2.1.0</span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-1">AI 파이프라인</h3>
                    <div className="flex justify-between items-end">
                        <p className="text-2xl font-bold text-slate-900">4 / 5</p>
                        <p className="text-xs text-slate-500 mb-1">Active Models</p>
                    </div>
                </div>
            </div>

            {/* Recent Alerts */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm">
                <div className="p-6 border-b border-slate-100">
                    <h3 className="font-bold text-slate-900">최근 시스템 알림</h3>
                </div>
                <div className="p-4 space-y-3">
                    <div className="flex items-start gap-3 p-3 bg-red-50 rounded-lg border border-red-100">
                        <AlertCircle className="text-red-500 mt-1 shrink-0" size={18} />
                        <div>
                            <p className="text-sm font-bold text-slate-900">외부 API 응답 지연 감지 (K-Startup)</p>
                            <p className="text-xs text-slate-600">10분 전 • 응답시간 2500ms 초과</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg border border-slate-100">
                        <CheckCircle className="text-green-500 mt-1 shrink-0" size={18} />
                        <div>
                            <p className="text-sm font-bold text-slate-900">일일 데이터 백업 완료</p>
                            <p className="text-xs text-slate-500">2시간 전 • Knowledge DB</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
