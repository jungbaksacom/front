import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { CompanyProfileForm } from './components/CompanyProfileForm';
import { ExpertProfileForm } from './components/ExpertProfileForm';
import { InvestorProfileForm } from './components/InvestorProfileForm';
import { Building2, UserSquare2, LineChart } from 'lucide-react';

const OrganizationProfile = () => {
    const { currentOrg } = useAuth();

    // Header title/icon mapping based on type
    const getHeaderInfo = () => {
        switch (currentOrg?.type) {
            case 'startup':
                return {
                    title: "기업 프로필 관리",
                    icon: <Building2 className="w-6 h-6 text-primary-600" />,
                    description: "기업의 기본 정보, 재무, 기술 역량 등을 관리합니다."
                };
            case 'consulting':
                return {
                    title: "전문가 프로필 관리",
                    icon: <UserSquare2 className="w-6 h-6 text-primary-600" />,
                    description: "전문가의 경력, 실적, 자문 서비스 정보를 관리합니다."
                };
            case 'accelerator':
            case 'kocc':
                return {
                    title: "투자기관 프로필 관리",
                    icon: <LineChart className="w-6 h-6 text-primary-600" />,
                    description: "펀드 정보, 투자 전략, 포트폴리오를 관리합니다."
                };
            default:
                return {
                    title: "조직 프로필 관리",
                    icon: <Building2 className="w-6 h-6 text-slate-400" />,
                    description: "조직 정보를 관리합니다."
                };
        }
    };

    const headerInfo = getHeaderInfo();

    if (!currentOrg) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
                <Building2 className="w-16 h-16 text-slate-300 mb-4" />
                <h2 className="text-xl font-bold text-slate-900 mb-2">선택된 조직이 없습니다</h2>
                <p className="text-slate-600 mb-8">조직 프로필을 관리하려면 먼저 조직을 선택해주세요.</p>
                <Link to="/select-org" className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
                    조직 선택하러 가기
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8 max-w-7xl">
            <div className="mb-8">
                <div className="flex items-center gap-3 mb-2">
                    {headerInfo.icon}
                    <h1 className="text-2xl font-bold text-slate-900">{headerInfo.title}</h1>
                </div>
                <p className="text-slate-600">{headerInfo.description}</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden min-h-[600px]">
                {currentOrg.type === 'startup' && <CompanyProfileForm />}
                {currentOrg.type === 'consulting' && <ExpertProfileForm />}
                {(currentOrg.type === 'accelerator' || currentOrg.type === 'kocc') && <InvestorProfileForm />}
            </div>
        </div>
    );
};

export default OrganizationProfile;
