import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const UserProfile = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('profile');

    const handleWithdrawal = () => {
        if (window.confirm('정말로 탈퇴하시겠습니까? 모든 데이터가 삭제됩니다.')) {
            logout();
            navigate('/');
        }
    };

    return (
        <div className="pt-24 pb-20 container mx-auto px-4 max-w-4xl">
            <h1 className="text-2xl font-bold text-slate-900 mb-8">계정 설정</h1>

            <div className="flex flex-col md:flex-row gap-8">
                <div className="w-full md:w-64 flex-shrink-0">
                    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                        {['profile', 'security', 'notifications', 'withdrawal'].map(tab => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`w-full text-left px-6 py-3 text-sm font-medium transition-colors ${activeTab === tab ? 'bg-primary-50 text-primary-600 border-l-2 border-primary-600' : 'text-slate-600 hover:bg-slate-50'}`}
                            >
                                {tab === 'profile' && '프로필 편집'}
                                {tab === 'security' && '보안 및 로그인'}
                                {tab === 'notifications' && '알림 설정'}
                                {tab === 'withdrawal' && '회원 탈퇴'}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex-1 bg-white rounded-xl border border-slate-200 p-8 shadow-sm">
                    {activeTab === 'profile' && (
                        <div>
                            <h2 className="text-xl font-bold text-slate-900 mb-6">프로필 편집</h2>
                            <div className="flex items-center gap-6 mb-8">
                                <img src={user?.avatar} alt="Profile" className="w-20 h-20 rounded-full bg-slate-100" />
                                <button className="px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50">사진 변경</button>
                            </div>
                            <div className="space-y-4 max-w-md">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">이름</label>
                                    <input type="text" defaultValue={user?.name} className="w-full px-4 py-2 border border-slate-200 rounded-lg" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">이메일</label>
                                    <input type="email" defaultValue={user?.email} disabled className="w-full px-4 py-2 border border-slate-200 rounded-lg bg-slate-50 text-slate-500" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">직함/소개</label>
                                    <textarea className="w-full px-4 py-2 border border-slate-200 rounded-lg h-24" placeholder="자신을 소개해주세요." />
                                </div>
                                <button className="px-6 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700">저장하기</button>
                            </div>
                        </div>
                    )}

                    {activeTab === 'withdrawal' && (
                        <div>
                            <h2 className="text-xl font-bold text-red-600 mb-4">회원 탈퇴</h2>
                            <div className="bg-red-50 p-6 rounded-xl border border-red-100 mb-6">
                                <h3 className="font-bold text-red-800 mb-2">탈퇴 시 유의사항</h3>
                                <ul className="list-disc list-inside text-sm text-red-700 space-y-1">
                                    <li>모든 개인 정보 및 프로필이 삭제됩니다.</li>
                                    <li>작성한 프로젝트 및 문서 데이터는 복구할 수 없습니다.</li>
                                    <li>소속된 조직에서 자동 탈퇴 처리됩니다.</li>
                                </ul>
                            </div>
                            <button onClick={handleWithdrawal} className="px-6 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700">
                                계정 영구 삭제
                            </button>
                        </div>
                    )}

                    {(activeTab === 'security' || activeTab === 'notifications') && (
                        <div className="text-slate-400 text-center py-10">준비 중인 기능입니다.</div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default UserProfile;
