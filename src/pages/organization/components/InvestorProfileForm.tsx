import React, { useState } from 'react';
import { Save, ArrowRight, Building2, CheckCircle2, ChevronUp, ChevronDown, Briefcase, DollarSign, Target, PieChart } from 'lucide-react';
import { StartupProfileStep } from './StartupProfileStep';
import { MOCK_INVESTOR_PROFILE, type InvestorProfile } from './InvestorProfileInterfaces';

// Field Helper Components (Duplicated for isolation as per previous pattern)
// --- Helper Components ---
const SectionHeader = ({ title, icon: Icon, description }: { title: string, icon?: any, description?: string }) => (
    <div className="mb-6 mt-8 first:mt-0">
        <div className="flex items-center gap-2 mb-1">
            {Icon && <Icon size={18} className="text-primary-600" />}
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">{title}</h4>
        </div>
        {description && <p className="text-xs text-slate-500 ml-6">{description}</p>}
    </div>
);

const InputField = ({ label, value, onChange, placeholder, className = "", type = "text", disabled = false }: any) => (
    <div className={`space-y-1.5 ${className}`}>
        {label && <label className="text-xs font-semibold text-slate-500">{label}</label>}
        <input
            type={type}
            disabled={disabled}
            className={`w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-800 placeholder:text-slate-300 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all outline-none ${disabled ? 'bg-slate-50 text-slate-400' : ''}`}
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
        />
    </div>
);

const TextAreaField = ({ label, value, onChange, placeholder, rows = 3, className = "" }: any) => (
    <div className={`space-y-1.5 ${className}`}>
        {label && <label className="text-xs font-semibold text-slate-500">{label}</label>}
        <textarea
            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-800 placeholder:text-slate-300 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all outline-none resize-none"
            rows={rows}
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
        />
    </div>
);

// Helper for Array Fields
const ArrayFieldHelper = ({ items, onAdd, onRemove, renderItem, addButtonText }: { items: any[], onAdd: () => void, onRemove: (idx: number) => void, renderItem: (item: any, idx: number) => React.ReactNode, addButtonText: string }) => (
    <div className="space-y-4">
        {items.map((item, idx) => (
            <div key={idx} className="relative bg-slate-50 p-4 rounded-lg border border-slate-100 group">
                <button
                    onClick={() => onRemove(idx)}
                    className="absolute top-2 right-2 p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-all opacity-0 group-hover:opacity-100"
                >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18m-2 0v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6m3 0V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg>
                </button>
                {renderItem(item, idx)}
            </div>
        ))}
        <button
            onClick={onAdd}
            className="w-full py-2 border-2 border-dashed border-slate-200 rounded-lg text-slate-400 hover:text-primary-600 hover:border-primary-200 hover:bg-primary-50 transition-all text-xs font-medium flex items-center justify-center gap-1"
        >
            <span className="text-lg">+</span> {addButtonText}
        </button>
    </div>
);

export const InvestorProfileForm = () => {
    // State
    const [profile, setProfile] = useState<InvestorProfile>(MOCK_INVESTOR_PROFILE);
    const [activePhase, setActivePhase] = useState<number>(0);
    const [phaseStatus, setPhaseStatus] = useState([false, false, false]); // 3 Phases

    // File Upload States
    const [phase1Files, setPhase1Files] = useState<File[]>([]); // Investor Introduction
    // Phase 2, 3 usually have less file needs, but can add if needed.
    // Spec says: "투자사 소개서, 스타트업 육성 프로그램 소개서 중 보유한 파일(PDF 포맷으로 업로드)" -> Phase 1.

    // Analysis Simulation
    const [analyzing, setAnalyzing] = useState(false);
    const [progress, setProgress] = useState(0);

    const simulateAnalysis = () => {
        setAnalyzing(true);
        setProgress(0);
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setAnalyzing(false);
                    return 100;
                }
                return prev + 10;
            });
        }, 200);
    };

    const handleFileUpload = (phaseIndex: number, files: File[]) => {
        if (phaseIndex === 0) setPhase1Files(files);
        simulateAnalysis();
    };

    const updateProfile = (section: keyof InvestorProfile, field: string, value: any) => {
        setProfile(prev => ({
            ...prev,
            [section]: {
                ...prev[section],
                [field]: value
            }
        }));
    };

    const addArrayItem = (section: keyof InvestorProfile, field: string, newItem: any) => {
        setProfile(prev => ({
            ...prev,
            [section]: {
                ...prev[section],
                [field]: [...(prev[section] as any)[field], newItem]
            }
        }));
    };

    const removeArrayItem = (section: keyof InvestorProfile, field: string, index: number) => {
        setProfile(prev => ({
            ...prev,
            [section]: {
                ...prev[section],
                [field]: (prev[section] as any)[field].filter((_: any, i: number) => i !== index)
            }
        }));
    };

    const updateArrayItem = (section: keyof InvestorProfile, field: string, index: number, subField: string, value: any) => {
        setProfile(prev => {
            const list = [...(prev[section] as any)[field]];
            list[index] = { ...list[index], [subField]: value };
            return {
                ...prev,
                [section]: {
                    ...prev[section],
                    [field]: list
                }
            };
        });
    };

    return (
        <div className="max-w-5xl mx-auto space-y-8 pb-20">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-slate-900">투자사 프로필 관리 (AC/VC)</h1>
                <p className="text-slate-500 mt-1">투자 철학과 운용 성과를 등록하고 유망한 스타트업을 매칭 받으세요.</p>
            </div>

            {/* Phase 1: Overview & Strategy */}
            <StartupProfileStep
                title="1. 투자자 개요 및 전략"
                description="투자사 소개서, 육성 프로그램 소개서를 업로드하면 기본 정보와 전략을 자동으로 정리합니다."
                isActive={activePhase === 0}
                isCompleted={phaseStatus[0]}
                onToggle={() => setActivePhase(0)}
                fileTypes={['PDF']}
                uploadedFiles={phase1Files}
                onFileUpload={(files) => handleFileUpload(0, files)}
                isAnalyzing={analyzing && activePhase === 0}
                analysisProgress={progress}
            >
                <div className="space-y-8">
                    {/* A. Overview */}
                    <div className="space-y-6">
                        <SectionHeader title="기본 정보" icon={Building2} />
                        <div className="grid grid-cols-2 gap-4">
                            <InputField label="법인명" value={profile.overview.organization_name} onChange={(v: string) => updateProfile('overview', 'organization_name', v)} />
                            <InputField label="사업자등록번호" value={profile.overview.business_number} onChange={(v: string) => updateProfile('overview', 'business_number', v)} />
                            <InputField label="투자사 구분" value={profile.overview.investor_type} onChange={(v: string) => updateProfile('overview', 'investor_type', v)} />
                            <InputField label="등록번호" value={profile.overview.registration_number} onChange={(v: string) => updateProfile('overview', 'registration_number', v)} />
                            <InputField label="대표자명" value={profile.overview.ceo_name} onChange={(v: string) => updateProfile('overview', 'ceo_name', v)} />
                            <InputField label="설립일" value={profile.overview.founded_date} onChange={(v: string) => updateProfile('overview', 'founded_date', v)} placeholder="YYYY-MM-DD" />
                            <InputField label="홈페이지" className="col-span-2" value={profile.overview.homepage} onChange={(v: string) => updateProfile('overview', 'homepage', v)} />
                        </div>

                        {/* Workplace */}
                        <div className="pt-4 border-t border-slate-100">
                            <SectionHeader title="사업장 현황" />
                            <ArrayFieldHelper
                                items={profile.overview.workplaces}
                                onAdd={() => addArrayItem('overview', 'workplaces', { address: "" })}
                                onRemove={(idx) => removeArrayItem('overview', 'workplaces', idx)}
                                addButtonText="사업장 추가"
                                renderItem={(item, idx) => (
                                    <InputField label="소재지(주소)" value={item.address} onChange={(v: string) => updateArrayItem('overview', 'workplaces', idx, 'address', v)} />
                                )}
                            />
                        </div>

                        {/* Executives */}
                        <div className="pt-4 border-t border-slate-100">
                            <SectionHeader title="경영진 현황" />
                            <ArrayFieldHelper
                                items={profile.overview.executives}
                                onAdd={() => addArrayItem('overview', 'executives', { name: "", title: "", expertise: [], career_highlights: [] })}
                                onRemove={(idx) => removeArrayItem('overview', 'executives', idx)}
                                addButtonText="경영진 추가"
                                renderItem={(item, idx) => (
                                    <div className="space-y-3">
                                        <div className="grid grid-cols-2 gap-4">
                                            <InputField label="성명" value={item.name} onChange={(v: string) => updateArrayItem('overview', 'executives', idx, 'name', v)} />
                                            <InputField label="직책" value={item.title} onChange={(v: string) => updateArrayItem('overview', 'executives', idx, 'title', v)} />
                                        </div>
                                        <InputField
                                            label="전문분야 (쉼표로 구분)"
                                            value={item.expertise.join(', ')}
                                            onChange={(v: string) => updateArrayItem('overview', 'executives', idx, 'expertise', v.split(',').map(s => s.trim()))}
                                        />
                                        <TextAreaField
                                            label="주요 경력 (줄바꿈으로 구분)"
                                            value={item.career_highlights.join('\n')}
                                            onChange={(v: string) => updateArrayItem('overview', 'executives', idx, 'career_highlights', v.split('\n'))}
                                            rows={2}
                                        />
                                    </div>
                                )}
                            />
                        </div>

                        {/* Matching Contact */}
                        <div className="pt-4 border-t border-slate-100">
                            <SectionHeader title="매칭 담당자 (채팅/소통 담당)" description="프로젝트 매칭 및 소통을 담당할 담당자 정보를 입력하세요. (1인)" />
                            <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-lg border border-slate-200">
                                <InputField label="성명" value={profile.overview.contact_name} onChange={(v: string) => updateProfile('overview', 'contact_name', v)} />
                                <InputField label="직책" value={profile.overview.contact_title} onChange={(v: string) => updateProfile('overview', 'contact_title', v)} />
                                <InputField label="이메일" value={profile.overview.contact_email} onChange={(v: string) => updateProfile('overview', 'contact_email', v)} />
                                <InputField label="전화번호" value={profile.overview.contact_phone} onChange={(v: string) => updateProfile('overview', 'contact_phone', v)} />
                            </div>
                        </div>
                    </div>

                    {/* B. Assets & Strategy */}
                    <div className="space-y-6 pt-4 border-t border-slate-100">
                        <SectionHeader title="운용 자산 및 전략" icon={PieChart} />
                        <div className="grid grid-cols-2 gap-4">
                            <InputField label="총 운용자산(AUM)" value={profile.assets.total_aum} onChange={(v: string) => updateProfile('assets', 'total_aum', v)} />
                            <InputField label="투자 티켓 규모" value={profile.strategy.ticket_size} onChange={(v: string) => updateProfile('strategy', 'ticket_size', v)} />
                        </div>
                        <div className="space-y-4">
                            <InputField
                                label="주력 투자 단계 (쉼표로 구분)"
                                value={profile.strategy.primary_stages.join(', ')}
                                onChange={(v: string) => updateProfile('strategy', 'primary_stages', v.split(',').map(s => s.trim()))}
                                placeholder="예: Seed, Series A, Series B"
                            />
                            <TextAreaField label="핵심 투자 분야" value={profile.strategy.core_sectors} onChange={(v: string) => updateProfile('strategy', 'core_sectors', v)} />
                            <TextAreaField label="육성 프로그램" value={profile.strategy.acceleration_programs} onChange={(v: string) => updateProfile('strategy', 'acceleration_programs', v)} />
                            <TextAreaField label="팔로온(Follow-on) 정책" value={profile.strategy.follow_on_policy} onChange={(v: string) => updateProfile('strategy', 'follow_on_policy', v)} placeholder="후속 투자 정책을 입력하세요." />
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex justify-end pt-4">
                        <button
                            onClick={() => {
                                const newStatus = [...phaseStatus];
                                newStatus[0] = true;
                                setPhaseStatus(newStatus);
                                setActivePhase(1);
                            }}
                            className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 flex items-center gap-2"
                        >
                            다음 단계로 <ArrowRight size={16} />
                        </button>
                    </div>
                </div>
            </StartupProfileStep>

            {/* Phase 2: Portfolio & Performance */}
            <StartupProfileStep
                title="2. 포트폴리오 및 펀드"
                description="주요 포트폴리오 현황과 펀드 결성 정보를 확인해주세요."
                isActive={activePhase === 1}
                isCompleted={phaseStatus[1]}
                onToggle={() => setActivePhase(1)}
                fileTypes={[]} // No file upload for this phase in this simplified version, or optional.
                uploadedFiles={[]}
                onFileUpload={() => { }}
                isAnalyzing={false}
                analysisProgress={0}
            >
                <div className="space-y-8">
                    {/* D. Portfolio */}
                    <div>
                        <SectionHeader title="주요 투자 기업 (포트폴리오)" icon={Briefcase} />
                        <ArrayFieldHelper
                            items={profile.portfolio.investments}
                            onAdd={() => addArrayItem('portfolio', 'investments', { company_name: "", investment_date: "", stage: "Series A", amount: "" })}
                            onRemove={(idx) => removeArrayItem('portfolio', 'investments', idx)}
                            addButtonText="포트폴리오 추가"
                            renderItem={(item, idx) => (
                                <div className="grid grid-cols-4 gap-4">
                                    <InputField label="기업명" value={item.company_name} onChange={(v: string) => updateArrayItem('portfolio', 'investments', idx, 'company_name', v)} />
                                    <InputField label="투자 시기" value={item.investment_date} onChange={(v: string) => updateArrayItem('portfolio', 'investments', idx, 'investment_date', v)} placeholder="YYYY.MM" />
                                    <InputField label="단계" value={item.stage} onChange={(v: string) => updateArrayItem('portfolio', 'investments', idx, 'stage', v)} />
                                    <InputField label="금액" value={item.amount} onChange={(v: string) => updateArrayItem('portfolio', 'investments', idx, 'amount', v)} />
                                </div>
                            )}
                        />
                    </div>

                    {/* Exit Performance */}
                    <div className="pt-4 border-t border-slate-100">
                        <SectionHeader title="회수(Exit) 성과" />
                        <ArrayFieldHelper
                            items={profile.portfolio.exits}
                            onAdd={() => addArrayItem('portfolio', 'exits', { company_name: "", exit_type: "M&A", performance: "" })}
                            onRemove={(idx) => removeArrayItem('portfolio', 'exits', idx)}
                            addButtonText="회수 기업 추가"
                            renderItem={(item, idx) => (
                                <div className="grid grid-cols-3 gap-4">
                                    <InputField label="기업명" value={item.company_name} onChange={(v: string) => updateArrayItem('portfolio', 'exits', idx, 'company_name', v)} />
                                    <InputField label="회수 방식" value={item.exit_type} onChange={(v: string) => updateArrayItem('portfolio', 'exits', idx, 'exit_type', v)} placeholder="IPO, M&A 등" />
                                    <InputField label="투자성과" value={item.performance} onChange={(v: string) => updateArrayItem('portfolio', 'exits', idx, 'performance', v)} placeholder="ROI, IRR 등" />
                                </div>
                            )}
                        />
                    </div>

                    {/* Funds */}
                    <div className="pt-4 border-t border-slate-100">
                        <SectionHeader title="펀드 결성 현황" icon={DollarSign} />
                        <ArrayFieldHelper
                            items={profile.assets.funds}
                            onAdd={() => addArrayItem('assets', 'funds', { fund_name: "", vintage_year: "", amount: "", status: "운용중" })}
                            onRemove={(idx) => removeArrayItem('assets', 'funds', idx)}
                            addButtonText="펀드 추가"
                            renderItem={(item, idx) => (
                                <div className="grid grid-cols-4 gap-4">
                                    <InputField className="col-span-1" label="펀드명" value={item.fund_name} onChange={(v: string) => updateArrayItem('assets', 'funds', idx, 'fund_name', v)} />
                                    <InputField className="col-span-1" label="결성년도" value={item.vintage_year} onChange={(v: string) => updateArrayItem('assets', 'funds', idx, 'vintage_year', v)} />
                                    <InputField className="col-span-1" label="규모" value={item.amount} onChange={(v: string) => updateArrayItem('assets', 'funds', idx, 'amount', v)} />
                                    <InputField className="col-span-1" label="상태" value={item.status} onChange={(v: string) => updateArrayItem('assets', 'funds', idx, 'status', v)} />
                                </div>
                            )}
                        />
                    </div>

                    {/* Key Reviewers */}
                    <div className="pt-4 border-t border-slate-100">
                        <SectionHeader title="핵심 심사역" />
                        <ArrayFieldHelper
                            items={profile.team.key_reviewers}
                            onAdd={() => addArrayItem('team', 'key_reviewers', { name: "", assigned_funds: "", phone: "", email: "" })}
                            onRemove={(idx) => removeArrayItem('team', 'key_reviewers', idx)}
                            addButtonText="심사역 추가"
                            renderItem={(item, idx) => (
                                <div className="space-y-3">
                                    <div className="grid grid-cols-2 gap-4">
                                        <InputField label="이름" value={item.name} onChange={(v: string) => updateArrayItem('team', 'key_reviewers', idx, 'name', v)} />
                                        <InputField label="담당 펀드/포트폴리오" value={item.assigned_funds} onChange={(v: string) => updateArrayItem('team', 'key_reviewers', idx, 'assigned_funds', v)} />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <InputField label="회사 전화번호" value={item.phone} onChange={(v: string) => updateArrayItem('team', 'key_reviewers', idx, 'phone', v)} />
                                        <InputField label="이메일" value={item.email} onChange={(v: string) => updateArrayItem('team', 'key_reviewers', idx, 'email', v)} />
                                    </div>
                                </div>
                            )}
                        />
                    </div>

                    <div className="flex justify-between pt-4">
                        <button onClick={() => setActivePhase(0)} className="text-slate-500 hover:text-slate-800 font-medium">이전 단계</button>
                        <button
                            onClick={() => {
                                const newStatus = [...phaseStatus];
                                newStatus[1] = true;
                                setPhaseStatus(newStatus);
                                setActivePhase(2);
                            }}
                            className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 flex items-center gap-2"
                        >
                            다음 단계로 <ArrowRight size={16} />
                        </button>
                    </div>
                </div>
            </StartupProfileStep>

            {/* Phase 3: Matching Needs */}
            <div className={`border rounded-xl transition-all duration-300 ${activePhase === 2 ? 'border-primary-200 bg-white ring-4 ring-primary-50/50 shadow-sm' : 'border-slate-200 bg-slate-50'}`}>
                <button
                    onClick={() => setActivePhase(2)}
                    className="w-full flex items-center justify-between p-6 text-left"
                >
                    <div className="flex items-center gap-4">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${phaseStatus[2] ? 'bg-green-100 text-green-600' : activePhase === 2 ? 'bg-primary-100 text-primary-600' : 'bg-slate-200 text-slate-500'}`}>
                            {phaseStatus[2] ? <CheckCircle2 size={18} /> : <span>3</span>}
                        </div>
                        <div>
                            <h3 className={`text-lg font-bold ${activePhase === 2 || phaseStatus[2] ? 'text-slate-900' : 'text-slate-500'}`}>
                                3. IR 선호 및 매칭 니즈 (직접 입력)
                            </h3>
                            {activePhase === 2 && <p className="text-sm text-slate-500 mt-1">찾으시는 스타트업의 조건을 상세히 입력해주세요.</p>}
                        </div>
                    </div>
                    {activePhase === 2 ? <ChevronUp className="text-slate-400" /> : <ChevronDown className="text-slate-400" />}
                </button>

                {activePhase === 2 && (
                    <div className="px-6 pb-8 animate-fade-in-down">
                        <SectionHeader title="투자 검토 대상" icon={Target} />
                        <div className="space-y-6">
                            <TextAreaField
                                label="희망 산업군"
                                value={profile.matching_needs.preferred_sectors}
                                onChange={(v: string) => updateProfile('matching_needs', 'preferred_sectors', v)}
                                placeholder="예: 딥테크, AI, 로봇 등"
                            />
                            <TextAreaField
                                label="필수 요건 (Must-Have)"
                                value={profile.matching_needs.requirements}
                                onChange={(v: string) => updateProfile('matching_needs', 'requirements', v)}
                                placeholder="예: 법인 설립 필수, 시제품 보유 등"
                            />
                            <TextAreaField
                                label="검토 프로세스 안내"
                                value={profile.matching_needs.review_process}
                                onChange={(v: string) => updateProfile('matching_needs', 'review_process', v)}
                            />
                            <TextAreaField
                                label="제외 대상"
                                value={profile.matching_needs.exclusions}
                                onChange={(v: string) => updateProfile('matching_needs', 'exclusions', v)}
                                placeholder="예: 도박/유흥 산업, 단순 유통업 등"
                            />
                        </div>

                        <div className="flex justify-between pt-8 border-t border-slate-100 mt-8">
                            <button onClick={() => setActivePhase(1)} className="text-slate-500 hover:text-slate-800 font-medium">이전 단계</button>
                            <button
                                onClick={() => {
                                    setPhaseStatus([...phaseStatus, true]);
                                    alert("프로필이 성공적으로 저장되었습니다!");
                                }}
                                className="px-8 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 flex items-center gap-2 font-bold shadow-lg shadow-indigo-100"
                            >
                                <Save size={18} />
                                최종 저장하기
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

