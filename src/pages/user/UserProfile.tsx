import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { User, Bell, Shield, Phone, MessageSquare } from 'lucide-react';

const UserProfile = () => {
    const { user } = useAuth();

    // Mock user settings
    const [settings, setSettings] = useState({
        phoneNumber: '010-1234-5678',
        marketingConsent: true,
        emailNotification: true
    });

    const handleToggle = (key: keyof typeof settings) => {
        setSettings(prev => ({
            ...prev,
            [key]: !prev[key]
        }));
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSettings(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    return (
        <div className="pt-24 pb-20 container mx-auto px-4 md:px-6 max-w-4xl">
            <h1 className="text-2xl font-bold text-slate-900 mb-2">기본 프로필 관리</h1>
            <p className="text-slate-500 mb-8">사용자 기본 계정 정보를 관리할 수 있습니다.</p>

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden mb-8">
                <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                    <h2 className="font-bold text-lg text-slate-800 flex items-center gap-2">
                        <User className="w-5 h-5 text-primary-600" />
                        기본 정보
                    </h2>
                </div>
                <div className="p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">이름</label>
                            <input
                                type="text"
                                value={user?.name || ''}
                                disabled
                                className="w-full px-4 py-2 bg-slate-100 border border-slate-200 rounded-lg text-slate-500 cursor-not-allowed"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">이메일</label>
                            <input
                                type="email"
                                value={user?.email || ''}
                                disabled
                                className="w-full px-4 py-2 bg-slate-100 border border-slate-200 rounded-lg text-slate-500 cursor-not-allowed"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">휴대폰 번호</label>
                            <div className="relative">
                                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                <input
                                    type="text"
                                    name="phoneNumber"
                                    value={settings.phoneNumber}
                                    onChange={handleChange}
                                    className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                    <h2 className="font-bold text-lg text-slate-800 flex items-center gap-2">
                        <Shield className="w-5 h-5 text-primary-600" />
                        계정 설정 및 수신 동의
                    </h2>
                </div>
                <div className="p-6 divide-y divide-slate-100">
                    <div className="py-4 flex items-center justify-between first:pt-0 last:pb-0">
                        <div>
                            <h3 className="text-sm font-medium text-slate-900 flex items-center gap-2">
                                <MessageSquare className="w-4 h-4 text-slate-400" />
                                홍보 메시지 수신 허용
                            </h3>
                            <p className="text-xs text-slate-500 mt-1">이벤트, 프로모션 등 마케팅 정보 수신에 동의합니다.</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                checked={settings.marketingConsent}
                                onChange={() => handleToggle('marketingConsent')}
                                className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                        </label>
                    </div>
                    <div className="py-4 flex items-center justify-between first:pt-0 last:pb-0">
                        <div>
                            <h3 className="text-sm font-medium text-slate-900 flex items-center gap-2">
                                <Bell className="w-4 h-4 text-slate-400" />
                                이메일 알림 수신
                            </h3>
                            <p className="text-xs text-slate-500 mt-1">주요 업무 및 시스템 공지사항을 이메일로 받습니다.</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                checked={settings.emailNotification}
                                onChange={() => handleToggle('emailNotification')}
                                className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                        </label>
                    </div>
                </div>
            </div>

            <div className="mt-8 flex justify-end">
                <button className="px-6 py-2 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors shadow-sm">
                    설정 저장하기
                </button>
            </div>
        </div>
    );
};

export default UserProfile;
