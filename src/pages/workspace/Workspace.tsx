import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Briefcase, Building, Search, Network } from 'lucide-react';
import StartupDashboard from '../dashboard/StartupDashboard';
import ConsultingDashboard from '../dashboard/ConsultingDashboard';
import AcceleratorDashboard from '../dashboard/AcceleratorDashboard';

const Workspace = () => {
    const { user, currentOrg } = useAuth();
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const navigate = useNavigate();

    // Render Dashboard based on Organization Type
    if (currentOrg?.type === 'startup') {
        return <StartupDashboard />;
    }
    if (currentOrg?.type === 'consulting') {
        return <ConsultingDashboard />;
    }
    if (currentOrg?.type === 'accelerator' || currentOrg?.type === 'kocc') {
        return <AcceleratorDashboard />;
    }

    // Default Workspace (or for other types not implemented yet)
    return (
        <div className="pt-24 pb-20 container mx-auto px-4">
            <div className="bg-slate-900 rounded-2xl p-8 shadow-sm mb-8 text-white flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold mb-2">안녕하세요, {user?.name}님! 👋</h1>
                    <p className="text-slate-400">조직을 선택하여 대시보드에 접근하세요.</p>
                </div>
            </div>
            <div className="text-center text-slate-500 py-20">
                <p>좌측 상단의 로고를 클릭하거나, <button onClick={() => navigate('/select-org')} className="text-primary-600 font-bold hover:underline">조직 선택 페이지</button>로 돌아가세요.</p>
            </div>
        </div>
    );
};

export default Workspace;
