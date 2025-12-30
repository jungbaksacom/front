import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Building2, Plus, ArrowRight, UserPlus } from 'lucide-react';
import { motion } from 'framer-motion';

const OrganizationSelect = () => {
    const { user, organizations, selectOrg } = useAuth();
    const navigate = useNavigate();

    const handleOrgSelect = (orgId: string) => {
        selectOrg(orgId);
        navigate('/workspace');
    };

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden"
            >
                <div className="p-8 border-b border-slate-100 text-center bg-white">
                    <h1 className="text-2xl font-bold text-slate-900 mb-2">환영합니다, {user?.name}님!</h1>
                    <p className="text-slate-500">작업하실 조직을 선택하거나 새로운 조직을 만들어보세요.</p>
                </div>

                <div className="p-8 bg-slate-50/50">
                    <div className="grid gap-4">
                        {organizations.map((org) => (
                            <motion.button
                                key={org.id}
                                whileHover={{ scale: 1.01 }}
                                whileTap={{ scale: 0.99 }}
                                onClick={() => handleOrgSelect(org.id)}
                                className="flex items-center justify-between p-5 bg-white rounded-xl border border-slate-200 shadow-sm hover:border-primary-500 hover:shadow-md transition-all group text-left"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-slate-100 rounded-lg group-hover:bg-primary-50 transition-colors">
                                        <Building2 className="w-6 h-6 text-slate-600 group-hover:text-primary-600" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg text-slate-900 group-hover:text-primary-700">{org.name}</h3>
                                        <div className="flex gap-2 mt-1">
                                            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-500">
                                                {org.role === 'admin' ? '관리자' : '멤버'}
                                            </span>
                                            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 border border-blue-100">
                                                {org.type === 'startup' && '스타트업'}
                                                {org.type === 'consulting' && '컨설팅사'}
                                                {org.type === 'accelerator' && '엑셀러레이터'}
                                                {org.type === 'kocc' && 'AI매칭센터'}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-primary-500 transition-colors" />
                            </motion.button>
                        ))}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                            <button
                                onClick={() => navigate('/onboarding', { state: { mode: 'create' } })}
                                className="flex items-center justify-center gap-2 p-4 border border-dashed border-slate-300 rounded-xl text-slate-500 hover:text-primary-600 hover:border-primary-300 hover:bg-primary-50/50 transition-all font-medium"
                            >
                                <Plus className="w-5 h-5" />
                                새로운 조직 생성
                            </button>

                            <button
                                onClick={() => navigate('/onboarding', { state: { mode: 'join' } })}
                                className="flex items-center justify-center gap-2 p-4 border border-dashed border-slate-300 rounded-xl text-slate-500 hover:text-primary-600 hover:border-primary-300 hover:bg-primary-50/50 transition-all font-medium"
                            >
                                <UserPlus className="w-5 h-5" />
                                기존 조직 참여
                            </button>
                        </div>
                    </div>
                </div>

                <div className="p-4 border-t border-slate-100 bg-white text-center">
                    <button
                        onClick={() => navigate('/login')} // In real app, logout function
                        className="text-sm text-slate-500 hover:text-slate-800"
                    >
                        다른 계정으로 로그인
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default OrganizationSelect;
