import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Building2, Search, Plus, UserPlus, Trash2, KeyRound } from 'lucide-react';
import { motion } from 'framer-motion';

const Onboarding = () => {
    const { createOrg, joinOrg } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    // Initialize step based on navigation state or default to 'select'
    // location.state might be null, so we default safely
    const [step, setStep] = useState<'select' | 'create' | 'join'>(
        (location.state as any)?.mode || 'select'
    );

    const [orgName, setOrgName] = useState('');
    const [orgType, setOrgType] = useState<'' | 'enterprise' | 'expert' | 'investor'>('');
    const [businessNumber, setBusinessNumber] = useState('');
    const [hasNoBusinessNumber, setHasNoBusinessNumber] = useState(false);
    const [representatives, setRepresentatives] = useState(['']);
    const [searchQuery, setSearchQuery] = useState('');
    const [inviteCode, setInviteCode] = useState('');

    const resetForm = () => {
        setOrgName('');
        setOrgType('');
        setBusinessNumber('');
        setHasNoBusinessNumber(false);
        setRepresentatives(['']);
        setSearchQuery('');
        setInviteCode('');
    };

    const handleCreate = (e: React.FormEvent) => {
        e.preventDefault();
        if (orgName && (hasNoBusinessNumber || businessNumber) && representatives[0] && orgType) {
            // Map types for context
            const typeMap: Record<string, 'startup' | 'consulting' | 'accelerator'> = {
                enterprise: 'startup',
                expert: 'consulting',
                investor: 'accelerator'
            };

            createOrg(orgName, typeMap[orgType]);
            navigate('/workspace');
        }
    };

    const addRepresentative = () => {
        setRepresentatives([...representatives, '']);
    };

    const removeRepresentative = (index: number) => {
        if (representatives.length > 1) {
            setRepresentatives(representatives.filter((_, i) => i !== index));
        }
    };

    const updateRepresentative = (index: number, value: string) => {
        const newReps = [...representatives];
        newReps[index] = value;
        setRepresentatives(newReps);
    };

    const handleJoin = (org: string) => {
        joinOrg(org);
        navigate('/workspace');
    };

    const handleInviteJoin = () => {
        if (inviteCode.trim()) {
            joinOrg('Invited Organization');
            navigate('/workspace');
        }
    };

    return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center py-12 px-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-2xl bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden"
            >
                <div className="p-8 md:p-12">
                    {step === 'select' && (
                        <>
                            <h1 className="text-3xl font-bold text-slate-900 mb-4 text-center">환영합니다!</h1>
                            <p className="text-slate-600 mb-10 text-center">서비스를 이용하기 위해 소속을 설정해주세요.</p>

                            <div className="grid md:grid-cols-2 gap-6">
                                <button
                                    onClick={() => {
                                        resetForm();
                                        setStep('create');
                                    }}
                                    className="flex flex-col items-center p-8 rounded-2xl border-2 border-slate-100 hover:border-primary-500 hover:bg-primary-50 transition-all group"
                                >
                                    <div className="w-16 h-16 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                        <Plus size={32} />
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900 mb-2">새로운 조직 생성</h3>
                                    <p className="text-sm text-slate-500 text-center">대표자로서 우리 회사의 워크스페이스를<br />새로 개설합니다.</p>
                                </button>

                                <button
                                    onClick={() => setStep('join')}
                                    className="flex flex-col items-center p-8 rounded-2xl border-2 border-slate-100 hover:border-primary-500 hover:bg-primary-50 transition-all group"
                                >
                                    <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                        <UserPlus size={32} />
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900 mb-2">기존 조직 합류</h3>
                                    <p className="text-sm text-slate-500 text-center">초대 링크를 받았거나,<br />이미 등록된 회사를 찾아 가입합니다.</p>
                                </button>
                            </div>
                        </>
                    )}

                    {step === 'create' && (
                        <form onSubmit={handleCreate}>
                            <button
                                type="button"
                                onClick={() => {
                                    resetForm();
                                    setStep('select');
                                }}
                                className="text-slate-400 hover:text-slate-600 mb-6 text-sm flex items-center gap-1 group"
                            >
                                <span className="group-hover:-translate-x-1 transition-transform">&larr;</span> 돌아가기
                            </button>
                            <h2 className="text-2xl font-bold text-slate-900 mb-8 px-1">조직 정보 입력</h2>

                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2 px-1">조직 유형</label>
                                    <select
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all appearance-none cursor-pointer"
                                        value={orgType}
                                        onChange={(e) => setOrgType(e.target.value as any)}
                                        required
                                    >
                                        <option value="">유형을 선택하세요</option>
                                        <option value="enterprise">기업 (예비창업자, 스타트업, 중소/중견/대기업 등)</option>
                                        <option value="expert">전문가 (컨설팅/회계/법무/세무/지식재산/기술 등, 프리랜서 포함)</option>
                                        <option value="investor">투자사 (엑셀러레이터, 벤처캐피탈 등)</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2 px-1">기업/조직명</label>
                                    <div className="relative">
                                        <Building2 className="absolute left-4 top-3.5 text-slate-400" size={18} />
                                        <input
                                            type="text"
                                            className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                                            placeholder="예: 앤티그라비티"
                                            value={orgName}
                                            onChange={(e) => setOrgName(e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex justify-between items-center px-1">
                                        <label className="block text-sm font-semibold text-slate-700">사업자등록번호</label>
                                        <label className="flex items-center gap-2 cursor-pointer group">
                                            <input
                                                type="checkbox"
                                                className="w-4 h-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
                                                checked={hasNoBusinessNumber}
                                                onChange={(e) => {
                                                    setHasNoBusinessNumber(e.target.checked);
                                                    if (e.target.checked) setBusinessNumber('');
                                                }}
                                            />
                                            <span className="text-xs text-slate-500 group-hover:text-slate-700 transition-colors">사업자등록번호 없음 (예비창업자, 프리랜서 등)</span>
                                        </label>
                                    </div>
                                    <input
                                        type="text"
                                        disabled={hasNoBusinessNumber}
                                        className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all ${hasNoBusinessNumber
                                            ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                                            : 'bg-slate-50 border-slate-200'
                                            }`}
                                        placeholder="'-' 없이 10자리 숫자 입력"
                                        value={businessNumber}
                                        onChange={(e) => setBusinessNumber(e.target.value.replace(/[^0-9]/g, '').slice(0, 10))}
                                        required={!hasNoBusinessNumber}
                                    />
                                    {hasNoBusinessNumber && (
                                        <p className="text-[11px] text-blue-600 px-1">
                                            ⓘ 사업자등록번호가 없는 경우, 시스템에서 임시 코드가 자동으로 생성됩니다.
                                        </p>
                                    )}
                                </div>

                                <div className="space-y-3">
                                    <label className="block text-sm font-semibold text-slate-700 px-1">대표자명</label>
                                    <div className="space-y-3">
                                        {representatives.map((rep, index) => (
                                            <div key={index} className="flex gap-2">
                                                <input
                                                    type="text"
                                                    className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                                                    placeholder="대표자 성함 (외국인 포함)"
                                                    value={rep}
                                                    onChange={(e) => updateRepresentative(index, e.target.value)}
                                                    required
                                                />
                                                {representatives.length > 1 && (
                                                    <button
                                                        type="button"
                                                        onClick={() => removeRepresentative(index)}
                                                        className="px-3 text-slate-400 hover:text-red-500 transition-colors"
                                                    >
                                                        <Trash2 size={18} />
                                                    </button>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                    <button
                                        type="button"
                                        onClick={addRepresentative}
                                        className="w-full py-3 border-2 border-dashed border-slate-200 rounded-xl text-slate-500 hover:border-primary-300 hover:text-primary-600 hover:bg-primary-50 transition-all text-sm font-medium flex items-center justify-center gap-2"
                                    >
                                        <Plus size={16} /> 대표자 추가
                                    </button>
                                </div>

                                <div className="pt-4">
                                    <button
                                        type="submit"
                                        className="w-full py-4 bg-primary-600 text-white rounded-xl font-bold hover:bg-primary-700 shadow-lg shadow-primary-200 transition-all active:scale-[0.98]"
                                    >
                                        워크스페이스 생성 완료
                                    </button>
                                </div>
                            </div>
                        </form>
                    )}

                    {step === 'join' && (
                        <div>
                            <button onClick={() => setStep('select')} className="text-slate-400 hover:text-slate-600 mb-6 text-sm flex items-center gap-1 group">
                                <span className="group-hover:-translate-x-1 transition-transform">&larr;</span> 돌아가기
                            </button>
                            <h2 className="text-2xl font-bold text-slate-900 mb-8">기존 조직 참여</h2>

                            <div className="space-y-8">
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-3 flex items-center gap-2">
                                        <KeyRound size={16} className="text-primary-600" />
                                        초대 코드로 참여
                                    </label>
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            placeholder="초대 코드를 입력하세요"
                                            className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                                            value={inviteCode}
                                            onChange={(e) => setInviteCode(e.target.value)}
                                        />
                                        <button
                                            onClick={handleInviteJoin}
                                            disabled={!inviteCode.trim()}
                                            className="px-6 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                                        >
                                            참여
                                        </button>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="h-px bg-slate-200 flex-1"></div>
                                    <span className="text-sm text-slate-400 font-medium">또는</span>
                                    <div className="h-px bg-slate-200 flex-1"></div>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-3 flex items-center gap-2">
                                        <Search size={16} className="text-primary-600" />
                                        직접 검색하여 참여
                                    </label>
                                    <div className="relative mb-6">
                                        <Search className="absolute left-4 top-3.5 text-slate-400" size={20} />
                                        <input
                                            type="text"
                                            className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                                            placeholder="조직명 또는 사업자번호 검색"
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                        />
                                    </div>

                                    <div className="space-y-3">
                                        {searchQuery ? (
                                            <>
                                                <p className="text-sm text-slate-500 font-medium mb-3">검색 결과</p>
                                                <div className="border border-slate-200 rounded-xl divide-y divide-slate-100 overflow-hidden">
                                                    <div className="p-4 flex justify-between items-center hover:bg-slate-50 transition-colors">
                                                        <div className="flex items-center gap-3">
                                                            <div className="w-10 h-10 bg-slate-200 rounded-lg flex items-center justify-center">
                                                                <Building2 size={20} className="text-slate-400" />
                                                            </div>
                                                            <div>
                                                                <p className="font-bold text-slate-900">{searchQuery} Corp.</p>
                                                                <p className="text-xs text-slate-400">대표자: 김대표 | 사업자번호: ***-**-*****</p>
                                                            </div>
                                                        </div>
                                                        <button
                                                            onClick={() => handleJoin(searchQuery + ' Corp.')}
                                                            className="px-4 py-2 bg-white border border-slate-200 text-primary-600 rounded-lg text-sm font-bold hover:bg-primary-50 hover:border-primary-200 transition-all"
                                                        >
                                                            가입 신청
                                                        </button>
                                                    </div>
                                                </div>
                                            </>
                                        ) : (
                                            <div className="text-center py-8 bg-slate-50 rounded-xl border border-dashed border-slate-200 text-slate-400 text-sm">
                                                검색어를 입력하여 조직을 찾아보세요.
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </motion.div>
        </div>
    );
};

export default Onboarding;
