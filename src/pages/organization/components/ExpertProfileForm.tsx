import React, { useState } from 'react';
import { Save, ArrowRight, Building2, Cpu, Award, Briefcase, Handshake, CheckCircle2, ChevronUp, ChevronDown, Users } from 'lucide-react';
import { StartupProfileStep } from './StartupProfileStep';
import { MOCK_EXPERT_PROFILE, type ExpertProfile } from './ExpertProfileInterfaces';

// Field Helper Components (Duplicated for isolation)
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

// New Helper for Array Fields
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

export const ExpertProfileForm = () => {
    // State
    const [profile, setProfile] = useState<ExpertProfile>(MOCK_EXPERT_PROFILE);
    const [activePhase, setActivePhase] = useState<number>(0);
    const [phaseStatus, setPhaseStatus] = useState([false, false, false]); // 3 Phases

    // File Upload States
    const [phase1Files, setPhase1Files] = useState<File[]>([]);
    const [phase2Files, setPhase2Files] = useState<File[]>([]);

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
        if (phaseIndex === 1) setPhase2Files(files);
        simulateAnalysis();
    };

    const updateProfile = (section: keyof ExpertProfile, field: string, value: any) => {
        setProfile(prev => ({
            ...prev,
            [section]: {
                ...prev[section],
                [field]: value
            }
        }));
    };

    const addArrayItem = (section: keyof ExpertProfile, field: string, newItem: any) => {
        setProfile(prev => ({
            ...prev,
            [section]: {
                ...prev[section],
                [field]: [...(prev[section] as any)[field], newItem]
            }
        }));
    };

    const removeArrayItem = (section: keyof ExpertProfile, field: string, index: number) => {
        setProfile(prev => ({
            ...prev,
            [section]: {
                ...prev[section],
                [field]: (prev[section] as any)[field].filter((_: any, i: number) => i !== index)
            }
        }));
    };

    const updateArrayItem = (section: keyof ExpertProfile, field: string, index: number, subField: string, value: any) => {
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
                <h1 className="text-2xl font-bold text-slate-900">전문가 프로필 관리 (컨설팅사)</h1>
                <p className="text-slate-500 mt-1">보유한 전문성과 수행 실적을 입력하여 최적의 파트너를 찾으세요.</p>
            </div>

            {/* Phase 1: General Info, Business, Tech, HR */}
            <StartupProfileStep
                title="1. 기업 일반 현황 및 사업 역량"
                description="기본 정보 및 사업/기술 전문성 정보를 입력하세요."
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
                    {/* A. Company Overview */}
                    <div className="space-y-6">
                        <SectionHeader title="기본 정보" icon={Building2} />
                        <div className="grid grid-cols-2 gap-4">
                            <InputField label="기업명" value={profile.overview.company_name} onChange={(v: string) => updateProfile('overview', 'company_name', v)} />
                            <InputField label="사업자등록번호" value={profile.overview.business_number} onChange={(v: string) => updateProfile('overview', 'business_number', v)} />
                            <InputField label="대표자명" value={profile.overview.ceo_name} onChange={(v: string) => updateProfile('overview', 'ceo_name', v)} />
                            <InputField label="설립일" value={profile.overview.founded_date} onChange={(v: string) => updateProfile('overview', 'founded_date', v)} placeholder="YYYY-MM-DD" />
                            <InputField label="업태" value={profile.overview.business_type} onChange={(v: string) => updateProfile('overview', 'business_type', v)} />
                            <InputField label="종목" value={profile.overview.business_item} onChange={(v: string) => updateProfile('overview', 'business_item', v)} />
                        </div>
                        <div className="pt-2">
                            <h5 className="text-xs font-semibold text-slate-500 mb-2">홈페이지 및 SNS 채널</h5>
                            <InputField className="mb-2" placeholder="홈페이지 주소 (https://...)" value={profile.overview.homepage} onChange={(v: string) => updateProfile('overview', 'homepage', v)} />
                            <ArrayFieldHelper
                                items={profile.overview.sns_channels}
                                onAdd={() => updateProfile('overview', 'sns_channels', [...profile.overview.sns_channels, ""])}
                                onRemove={(idx) => updateProfile('overview', 'sns_channels', profile.overview.sns_channels.filter((_, i) => i !== idx))}
                                addButtonText="SNS 채널 추가"
                                renderItem={(item, idx) => (
                                    <InputField
                                        placeholder="SNS 주소 (LinkedIn, Blog 등)"
                                        value={item}
                                        onChange={(v: string) => {
                                            const newSns = [...profile.overview.sns_channels];
                                            newSns[idx] = v;
                                            updateProfile('overview', 'sns_channels', newSns);
                                        }}
                                    />
                                )}
                            />
                        </div>

                        {/* Workplace */}
                        <div className="pt-4 border-t border-slate-100">
                            <SectionHeader title="사업장 현황" />
                            <ArrayFieldHelper
                                items={profile.overview.workplaces}
                                onAdd={() => addArrayItem('overview', 'workplaces', { type: "본사", address: "" })}
                                onRemove={(idx) => removeArrayItem('overview', 'workplaces', idx)}
                                addButtonText="사업장 추가"
                                renderItem={(item, idx) => (
                                    <div className="grid grid-cols-4 gap-4">
                                        <InputField className="col-span-1" label="구분" value={item.type} onChange={(v: string) => updateArrayItem('overview', 'workplaces', idx, 'type', v)} placeholder="예: 본사, 연구소" />
                                        <InputField className="col-span-3" label="소재지(주소)" value={item.address} onChange={(v: string) => updateArrayItem('overview', 'workplaces', idx, 'address', v)} />
                                    </div>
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

                    {/* B. Business & Market */}
                    <div className="space-y-6 pt-4 border-t border-slate-100">
                        <SectionHeader title="사업 및 시장" icon={Briefcase} />

                        {/* Products/Services */}
                        <div>
                            <h5 className="text-sm font-bold text-slate-700 mb-3">제품 및 서비스</h5>
                            <ArrayFieldHelper
                                items={profile.business_market.products}
                                onAdd={() => addArrayItem('business_market', 'products', { name: "", stage: "상용화", description: "", market_share: "", growth_rate: "" })}
                                onRemove={(idx) => removeArrayItem('business_market', 'products', idx)}
                                addButtonText="서비스/제품 추가"
                                renderItem={(item, idx) => (
                                    <div className="space-y-3">
                                        <div className="flex gap-4">
                                            <InputField className="flex-1" label="명칭" value={item.name} onChange={(v: string) => updateArrayItem('business_market', 'products', idx, 'name', v)} />
                                            <InputField className="w-32" label="단계" value={item.stage} onChange={(v: string) => updateArrayItem('business_market', 'products', idx, 'stage', v)} />
                                        </div>
                                        <TextAreaField label="설명" value={item.description} onChange={(v: string) => updateArrayItem('business_market', 'products', idx, 'description', v)} />
                                        <div className="grid grid-cols-2 gap-4">
                                            <InputField label="시장 점유율" value={item.market_share} onChange={(v: string) => updateArrayItem('business_market', 'products', idx, 'market_share', v)} />
                                            <InputField label="성장률" value={item.growth_rate} onChange={(v: string) => updateArrayItem('business_market', 'products', idx, 'growth_rate', v)} />
                                        </div>
                                    </div>
                                )}
                            />
                        </div>

                        {/* Clients & References */}
                        <div className="pt-4">
                            <h5 className="text-sm font-bold text-slate-700 mb-3">고객 및 레퍼런스</h5>
                            <ArrayFieldHelper
                                items={profile.business_market.clients}
                                onAdd={() => addArrayItem('business_market', 'clients', { name: "", delivery_item: "" })}
                                onRemove={(idx) => removeArrayItem('business_market', 'clients', idx)}
                                addButtonText="고객사/레퍼런스 추가"
                                renderItem={(item, idx) => (
                                    <div className="grid grid-cols-2 gap-4">
                                        <InputField label="고객사명" value={item.name} onChange={(v: string) => updateArrayItem('business_market', 'clients', idx, 'name', v)} />
                                        <InputField label="수행 용역/제품" value={item.delivery_item} onChange={(v: string) => updateArrayItem('business_market', 'clients', idx, 'delivery_item', v)} />
                                    </div>
                                )}
                            />
                        </div>

                        {/* Partner Network */}
                        <div className="pt-4">
                            <h5 className="text-sm font-bold text-slate-700 mb-3">파트너 네트워크</h5>
                            <ArrayFieldHelper
                                items={profile.business_market.partners}
                                onAdd={() => addArrayItem('business_market', 'partners', { name: "", type: "", country: "대한민국" })}
                                onRemove={(idx) => removeArrayItem('business_market', 'partners', idx)}
                                addButtonText="파트너 추가"
                                renderItem={(item, idx) => (
                                    <div className="grid grid-cols-3 gap-4">
                                        <InputField label="파트너명" value={item.name} onChange={(v: string) => updateArrayItem('business_market', 'partners', idx, 'name', v)} />
                                        <InputField label="유형" value={item.type} onChange={(v: string) => updateArrayItem('business_market', 'partners', idx, 'type', v)} />
                                        <InputField label="국가" value={item.country} onChange={(v: string) => updateArrayItem('business_market', 'partners', idx, 'country', v)} />
                                    </div>
                                )}
                            />
                        </div>
                    </div>

                    {/* C. Tech & Equipment */}
                    <div className="space-y-6 pt-4 border-t border-slate-100">
                        <SectionHeader title="기술 및 설비" icon={Cpu} />

                        {/* Core Technologies */}
                        <div>
                            <h5 className="text-sm font-bold text-slate-700 mb-3">핵심 기술/방법론</h5>
                            <ArrayFieldHelper
                                items={profile.tech_equipment.core_technologies}
                                onAdd={() => addArrayItem('tech_equipment', 'core_technologies', { name: "", description: "", advantages: "" })}
                                onRemove={(idx) => removeArrayItem('tech_equipment', 'core_technologies', idx)}
                                addButtonText="기술/방법론 추가"
                                renderItem={(item, idx) => (
                                    <div className="space-y-3">
                                        <InputField label="명칭" value={item.name} onChange={(v: string) => updateArrayItem('tech_equipment', 'core_technologies', idx, 'name', v)} />
                                        <TextAreaField label="개요" value={item.description} onChange={(v: string) => updateArrayItem('tech_equipment', 'core_technologies', idx, 'description', v)} />
                                        <TextAreaField label="특장점" value={item.advantages} onChange={(v: string) => updateArrayItem('tech_equipment', 'core_technologies', idx, 'advantages', v)} />
                                    </div>
                                )}
                            />
                        </div>

                        {/* Equipments */}
                        <div className="pt-4">
                            <h5 className="text-sm font-bold text-slate-700 mb-3">장비 및 생산설비</h5>
                            <ArrayFieldHelper
                                items={profile.tech_equipment.equipments}
                                onAdd={() => addArrayItem('tech_equipment', 'equipments', { name: "", description: "", capacity: "" })}
                                onRemove={(idx) => removeArrayItem('tech_equipment', 'equipments', idx)}
                                addButtonText="장비/설비 추가"
                                renderItem={(item, idx) => (
                                    <div className="space-y-3">
                                        <div className="flex gap-4">
                                            <InputField className="flex-1" label="장비/설비명" value={item.name} onChange={(v: string) => updateArrayItem('tech_equipment', 'equipments', idx, 'name', v)} />
                                            <InputField className="w-32" label="생산능력(CAPA)" value={item.capacity} onChange={(v: string) => updateArrayItem('tech_equipment', 'equipments', idx, 'capacity', v)} />
                                        </div>
                                        <TextAreaField label="설명" value={item.description} onChange={(v: string) => updateArrayItem('tech_equipment', 'equipments', idx, 'description', v)} />
                                    </div>
                                )}
                            />
                        </div>
                    </div>

                    {/* D. Human Resources */}
                    <div className="space-y-6 pt-4 border-t border-slate-100">
                        <SectionHeader title="인적자원" icon={Users} />

                        {/* Stats */}
                        <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 space-y-4">
                            <h5 className="text-sm font-bold text-slate-700">조직 현황</h5>
                            <div className="grid grid-cols-3 gap-4">
                                <InputField label="총원" value={profile.human_resources.total_employees} onChange={(v: string) => updateProfile('human_resources', 'total_employees', v)} />
                                <InputField label="석사 수" value={profile.human_resources.masters_count} onChange={(v: string) => updateProfile('human_resources', 'masters_count', v)} />
                                <InputField label="박사 수" value={profile.human_resources.phd_count} onChange={(v: string) => updateProfile('human_resources', 'phd_count', v)} />
                            </div>
                            <TextAreaField label="부서별 인원 현황" value={profile.human_resources.department_stats} onChange={(v: string) => updateProfile('human_resources', 'department_stats', v)} rows={3} placeholder="예: 컨설팅 20명, R&D 10명..." />
                        </div>

                        {/* Key Personnel */}
                        <div className="pt-4">
                            <h5 className="text-sm font-bold text-slate-700 mb-3">핵심인력 프로필</h5>
                            <ArrayFieldHelper
                                items={profile.human_resources.key_personnel}
                                onAdd={() => addArrayItem('human_resources', 'key_personnel', { name: "", title: "", role: "", expertise: [], career: [] })}
                                onRemove={(idx) => removeArrayItem('human_resources', 'key_personnel', idx)}
                                addButtonText="핵심인력 추가"
                                renderItem={(item, idx) => (
                                    <div className="space-y-3">
                                        <div className="grid grid-cols-3 gap-4">
                                            <InputField label="이름" value={item.name} onChange={(v: string) => updateArrayItem('human_resources', 'key_personnel', idx, 'name', v)} />
                                            <InputField label="직책" value={item.title} onChange={(v: string) => updateArrayItem('human_resources', 'key_personnel', idx, 'title', v)} />
                                            <InputField label="담당 역할" value={item.role} onChange={(v: string) => updateArrayItem('human_resources', 'key_personnel', idx, 'role', v)} />
                                        </div>
                                        <InputField
                                            label="전문분야 (쉼표로 구분)"
                                            value={item.expertise.join(', ')}
                                            onChange={(v: string) => updateArrayItem('human_resources', 'key_personnel', idx, 'expertise', v.split(',').map(s => s.trim()))}
                                        />
                                        <TextAreaField
                                            label="주요 경력 (줄바꿈으로 구분)"
                                            value={item.career.join('\n')}
                                            onChange={(v: string) => updateArrayItem('human_resources', 'key_personnel', idx, 'career', v.split('\n'))}
                                            rows={2}
                                        />
                                    </div>
                                )}
                            />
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

            {/* Phase 2: Evidence & History */}
            <StartupProfileStep
                title="2. 인증, 실적 및 수상"
                description="인증서, 특허증, 용역수행이력 확인서/계약서, 수상 증서 등을 업로드하세요."
                isActive={activePhase === 1}
                isCompleted={phaseStatus[1]}
                onToggle={() => setActivePhase(1)}
                fileTypes={['PDF']}
                uploadedFiles={phase2Files}
                onFileUpload={(files) => handleFileUpload(1, files)}
                isAnalyzing={analyzing && activePhase === 1}
                analysisProgress={progress}
            >
                <div className="space-y-8">
                    <SectionHeader title="인증 및 실적" icon={Award} />

                    {/* Certifications */}
                    <div>
                        <h5 className="text-sm font-bold text-slate-700 mb-3">인증 현황</h5>
                        <ArrayFieldHelper
                            items={profile.achievements.certifications}
                            onAdd={() => addArrayItem('achievements', 'certifications', { name: "", issuer: "", expiry_date: "", status: "유효" })}
                            onRemove={(idx) => removeArrayItem('achievements', 'certifications', idx)}
                            addButtonText="인증 추가"
                            renderItem={(item, idx) => (
                                <div className="grid grid-cols-4 gap-4">
                                    <InputField className="col-span-1" label="인증명" value={item.name} onChange={(v: string) => updateArrayItem('achievements', 'certifications', idx, 'name', v)} />
                                    <InputField className="col-span-1" label="발급기관" value={item.issuer} onChange={(v: string) => updateArrayItem('achievements', 'certifications', idx, 'issuer', v)} />
                                    <InputField className="col-span-1" label="유효기간" value={item.expiry_date} onChange={(v: string) => updateArrayItem('achievements', 'certifications', idx, 'expiry_date', v)} placeholder="YYYY-MM-DD" />
                                    <InputField className="col-span-1" label="상태" value={item.status} onChange={(v: string) => updateArrayItem('achievements', 'certifications', idx, 'status', v)} />
                                </div>
                            )}
                        />
                    </div>

                    {/* IP Rights */}
                    <div className="pt-4">
                        <h5 className="text-sm font-bold text-slate-700 mb-3">지식재산권</h5>
                        <ArrayFieldHelper
                            items={profile.achievements.ip_rights}
                            onAdd={() => addArrayItem('achievements', 'ip_rights', { number: "", name: "", status: "등록", country: "대한민국", summary: "" })}
                            onRemove={(idx) => removeArrayItem('achievements', 'ip_rights', idx)}
                            addButtonText="지식재산권 추가"
                            renderItem={(item, idx) => (
                                <div className="space-y-3">
                                    <div className="grid grid-cols-4 gap-4">
                                        <InputField label="출원/등록번호" value={item.number} onChange={(v: string) => updateArrayItem('achievements', 'ip_rights', idx, 'number', v)} />
                                        <InputField className="col-span-2" label="명칭" value={item.name} onChange={(v: string) => updateArrayItem('achievements', 'ip_rights', idx, 'name', v)} />
                                        <InputField label="상태" value={item.status} onChange={(v: string) => updateArrayItem('achievements', 'ip_rights', idx, 'status', v)} />
                                    </div>
                                    <TextAreaField label="요약" value={item.summary} onChange={(v: string) => updateArrayItem('achievements', 'ip_rights', idx, 'summary', v)} rows={2} />
                                </div>
                            )}
                        />
                    </div>

                    {/* Service History */}
                    <div className="pt-4 border-t border-slate-100">
                        <SectionHeader title="주요 용역/사업 수행 이력" icon={Briefcase} />
                        <ArrayFieldHelper
                            items={profile.achievements.service_history}
                            onAdd={() => addArrayItem('achievements', 'service_history', { project_name: "", client: "", type: "", budget: "", start_date: "", end_date: "", role: "", summary: "" })}
                            onRemove={(idx) => removeArrayItem('achievements', 'service_history', idx)}
                            addButtonText="용역 이력 추가"
                            renderItem={(item, idx) => (
                                <div className="space-y-3">
                                    <div className="grid grid-cols-2 gap-4">
                                        <InputField label="용역명" value={item.project_name} onChange={(v: string) => updateArrayItem('achievements', 'service_history', idx, 'project_name', v)} />
                                        <InputField label="발주처" value={item.client} onChange={(v: string) => updateArrayItem('achievements', 'service_history', idx, 'client', v)} />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <InputField label="유형" value={item.type} onChange={(v: string) => updateArrayItem('achievements', 'service_history', idx, 'type', v)} />
                                        <InputField label="예산" value={item.budget} onChange={(v: string) => updateArrayItem('achievements', 'service_history', idx, 'budget', v)} />
                                    </div>
                                    <div className="grid grid-cols-3 gap-4">
                                        <InputField label="기간(시작)" value={item.start_date} onChange={(v: string) => updateArrayItem('achievements', 'service_history', idx, 'start_date', v)} placeholder="YYYY.MM" />
                                        <InputField label="기간(종료)" value={item.end_date} onChange={(v: string) => updateArrayItem('achievements', 'service_history', idx, 'end_date', v)} placeholder="YYYY.MM" />
                                        <InputField label="역할" value={item.role} onChange={(v: string) => updateArrayItem('achievements', 'service_history', idx, 'role', v)} />
                                    </div>
                                    <TextAreaField label="내용 요약" value={item.summary} onChange={(v: string) => updateArrayItem('achievements', 'service_history', idx, 'summary', v)} rows={2} />
                                </div>
                            )}
                        />
                    </div>

                    {/* Awards */}
                    <div className="pt-4 border-t border-slate-100">
                        <h5 className="text-sm font-bold text-slate-700 mb-3">수상 이력</h5>
                        <ArrayFieldHelper
                            items={profile.achievements.awards}
                            onAdd={() => addArrayItem('achievements', 'awards', { name: "", issuer: "", date: "" })}
                            onRemove={(idx) => removeArrayItem('achievements', 'awards', idx)}
                            addButtonText="수상 이력 추가"
                            renderItem={(item, idx) => (
                                <div className="grid grid-cols-3 gap-4">
                                    <InputField label="수상명" value={item.name} onChange={(v: string) => updateArrayItem('achievements', 'awards', idx, 'name', v)} />
                                    <InputField label="발급기관" value={item.issuer} onChange={(v: string) => updateArrayItem('achievements', 'awards', idx, 'issuer', v)} />
                                    <InputField label="수상일" value={item.date} onChange={(v: string) => updateArrayItem('achievements', 'awards', idx, 'date', v)} placeholder="YYYY-MM-DD" />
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
                                3. 매칭 니즈 (직접 입력)
                            </h3>
                            {activePhase === 2 && <p className="text-sm text-slate-500 mt-1">협력 희망 분야와 조건을 입력하세요.</p>}
                        </div>
                    </div>
                    {activePhase === 2 ? <ChevronUp className="text-slate-400" /> : <ChevronDown className="text-slate-400" />}
                </button>

                {activePhase === 2 && (
                    <div className="px-6 pb-8 animate-fade-in-down">
                        <SectionHeader title="협력 희망 조건" icon={Handshake} />
                        <div className="space-y-6">
                            <TextAreaField
                                label="협력 필요 역량 (찾는 파트너)"
                                value={profile.matching_needs.needed_competencies}
                                onChange={(v: string) => updateProfile('matching_needs', 'needed_competencies', v)}
                                placeholder="예: 반도체 장비 제조사, 후공정 패키징 기업 등"
                            />
                            <TextAreaField
                                label="제공 가능 역량 (당사의 강점)"
                                value={profile.matching_needs.offered_competencies}
                                onChange={(v: string) => updateProfile('matching_needs', 'offered_competencies', v)}
                                placeholder="예: 차량용 반도체 품질 인증 컨설팅, 수율 분석 등"
                            />
                            <TextAreaField
                                label="선호 협력 방식"
                                value={profile.matching_needs.preferred_collaboration}
                                onChange={(v: string) => updateProfile('matching_needs', 'preferred_collaboration', v)}
                                placeholder="예: 컨소시엄 구성, 기술 제휴 등"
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

