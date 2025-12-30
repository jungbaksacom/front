import React, { useState } from 'react';
import { Save, ArrowRight, Building2, TrendingUp, Cpu, Award, DollarSign, Handshake, CheckCircle2, ChevronUp, ChevronDown, UserSquare2 } from 'lucide-react';
import { StartupProfileStep } from './StartupProfileStep';
import { MOCK_STARTUP_PROFILE, type StartupProfile } from './StartupProfileInterfaces';

// Field Helper Components
const SectionHeader = ({ title, icon: Icon, description }: { title: string, icon?: any, description?: string }) => (
    <div className="mb-4 mt-8 first:mt-0 pb-2 border-b border-slate-100">
        <div className="flex items-center gap-2">
            {Icon && <Icon size={20} className="text-primary-600" />}
            <h4 className="text-base font-bold text-slate-900">{title}</h4>
        </div>
        {description && <p className="text-xs text-slate-500 mt-1 ml-7">{description}</p>}
    </div>
);

const InputField = ({ label, value, onChange, placeholder, className = "", type = "text" }: any) => (
    <div className={`space-y-1.5 ${className}`}>
        {label && <label className="text-xs font-semibold text-slate-500">{label}</label>}
        <input
            type={type}
            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-800 placeholder:text-slate-300 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all outline-none disabled:bg-slate-50"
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

// Generic Array Field Helper
const ArrayFieldHelper = <T,>({ items, onAdd, onRemove, renderItem, addButtonText }: {
    items: T[],
    onAdd: () => void,
    onRemove: (idx: number) => void,
    renderItem: (item: T, idx: number) => React.ReactNode,
    addButtonText: string
}) => (
    <div className="space-y-3">
        {items.map((item, idx) => (
            <div key={idx} className="relative group bg-slate-50 p-4 rounded-lg border border-slate-200">
                <button
                    onClick={() => onRemove(idx)}
                    className="absolute top-2 right-2 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                    <span className="sr-only">삭제</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                </button>
                {renderItem(item, idx)}
            </div>
        ))}
        <button
            onClick={onAdd}
            className="w-full py-2 border-2 border-dashed border-slate-200 rounded-lg text-slate-500 text-sm font-medium hover:border-primary-300 hover:text-primary-600 transition-colors flex items-center justify-center gap-2"
        >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="M12 5v14" /></svg>
            {addButtonText}
        </button>
    </div>
);

export const CompanyProfileForm = () => {
    // State
    const [profile, setProfile] = useState<StartupProfile>(MOCK_STARTUP_PROFILE); // Initialize with MOCK for demo
    const [activePhase, setActivePhase] = useState<number>(0); // 0: General, 1: Evidence, 2: Finance, 3: Matching
    const [phaseStatus, setPhaseStatus] = useState([false, false, false, false]); // Completion status

    // File Upload States
    const [generalFiles, setGeneralFiles] = useState<File[]>([]);
    const [evidenceFiles, setEvidenceFiles] = useState<File[]>([]);
    const [financeFiles, setFinanceFiles] = useState<File[]>([]);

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
                    // Here we would normally merge parsed data
                    return 100;
                }
                return prev + 10;
            });
        }, 200);
    };

    const handleFileUpload = (phaseIndex: number, files: File[]) => {
        if (phaseIndex === 0) setGeneralFiles(files);
        if (phaseIndex === 1) setEvidenceFiles(files);
        if (phaseIndex === 2) setFinanceFiles(files);
        simulateAnalysis();
    };

    const updateProfile = (section: keyof StartupProfile, field: string, value: any) => {
        setProfile(prev => ({
            ...prev,
            [section]: {
                ...prev[section],
                [field]: value
            }
        }));
    };

    // Generic updater for array items
    const updateArrayItem = (section: keyof StartupProfile, arrayField: string, index: number, field: string, value: any) => {
        setProfile(prev => {
            const newArray = [...(prev[section] as any)[arrayField]];
            newArray[index] = { ...newArray[index], [field]: value };
            return {
                ...prev,
                [section]: {
                    ...prev[section],
                    [arrayField]: newArray
                }
            };
        });
    };

    const addArrayItem = (section: keyof StartupProfile, arrayField: string, initialItem: any) => {
        setProfile(prev => ({
            ...prev,
            [section]: {
                ...prev[section],
                [arrayField]: [...(prev[section] as any)[arrayField], initialItem]
            }
        }));
    };

    const removeArrayItem = (section: keyof StartupProfile, arrayField: string, index: number) => {
        setProfile(prev => {
            const newArray = [...(prev[section] as any)[arrayField]];
            newArray.splice(index, 1);
            return {
                ...prev,
                [section]: {
                    ...prev[section],
                    [arrayField]: newArray
                }
            };
        });
    };

    return (
        <div className="max-w-5xl mx-auto space-y-8 pb-20">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-slate-900">기업 프로필 관리</h1>
                <p className="text-slate-500 mt-1">기업의 상세 정보를 입력하여 AI 매칭 정확도를 높이세요.</p>
            </div>

            {/* Phase 1: General Info */}
            <StartupProfileStep
                title="1. 기업 일반 현황"
                description="회사소개서, 사업계획서 등을 업로드하면 기본 정보, 사업 내용, 기술 역량 등을 자동으로 추출합니다."
                isActive={activePhase === 0}
                isCompleted={phaseStatus[0]}
                onToggle={() => setActivePhase(0)}
                fileTypes={['PDF', 'PPTX', 'DOCX']}
                uploadedFiles={generalFiles}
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
                            <div className="col-span-2 space-y-2">
                                <InputField label="홈페이지" value={profile.overview.homepage} onChange={(v: string) => updateProfile('overview', 'homepage', v)} />
                                {/* SNS Channels */}
                                <div className="space-y-2">
                                    <label className="text-xs font-semibold text-slate-500">SNS 채널 (블로그, 링크드인 등)</label>
                                    <ArrayFieldHelper
                                        items={profile.overview.sns_channels}
                                        onAdd={() => addArrayItem('overview', 'sns_channels', "")}
                                        onRemove={(idx) => removeArrayItem('overview', 'sns_channels', idx)}
                                        addButtonText="SNS 채널 추가"
                                        renderItem={(item, idx) => (
                                            <input
                                                type="text"
                                                className="w-full bg-transparent border-none p-0 text-sm focus:ring-0"
                                                value={item}
                                                onChange={(e) => {
                                                    const newArr = [...profile.overview.sns_channels];
                                                    newArr[idx] = e.target.value;
                                                    updateProfile('overview', 'sns_channels', newArr);
                                                }}
                                                placeholder="https://..."
                                            />
                                        )}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Workplaces */}
                        <div className="pt-4">
                            <h5 className="text-sm font-bold text-slate-700 mb-3">사업장 현황</h5>
                            <ArrayFieldHelper
                                items={profile.overview.workplaces}
                                onAdd={() => addArrayItem('overview', 'workplaces', { type: "본사", address: "" })}
                                onRemove={(idx) => removeArrayItem('overview', 'workplaces', idx)}
                                addButtonText="사업장 추가"
                                renderItem={(item, idx) => (
                                    <div className="grid grid-cols-4 gap-4">
                                        <div className="col-span-1">
                                            <label className="text-xs text-slate-500 mb-1 block">구분</label>
                                            <select
                                                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm"
                                                value={item.type}
                                                onChange={(e) => updateArrayItem('overview', 'workplaces', idx, 'type', e.target.value)}
                                            >
                                                <option value="본사">본사</option>
                                                <option value="지사">지사</option>
                                                <option value="공장">공장</option>
                                                <option value="연구소">연구소</option>
                                            </select>
                                        </div>
                                        <div className="col-span-3">
                                            <InputField label="소재지 (주소)" value={item.address} onChange={(v: string) => updateArrayItem('overview', 'workplaces', idx, 'address', v)} />
                                        </div>
                                    </div>
                                )}
                            />
                        </div>

                        {/* Management (Executives) */}
                        <div className="pt-4">
                            <h5 className="text-sm font-bold text-slate-700 mb-3">경영진 현황</h5>
                            <ArrayFieldHelper
                                items={profile.overview.executives}
                                onAdd={() => addArrayItem('overview', 'executives', { name: "", title: "", expertise: [], career_highlights: [] })}
                                onRemove={(idx) => removeArrayItem('overview', 'executives', idx)}
                                addButtonText="경영진/임원 추가"
                                renderItem={(item, idx) => (
                                    <div className="space-y-3">
                                        <div className="grid grid-cols-2 gap-4">
                                            <InputField label="이름" value={item.name} onChange={(v: string) => updateArrayItem('overview', 'executives', idx, 'name', v)} />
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
                            <h5 className="text-sm font-bold text-slate-700 mb-3">매칭 담당자 (채팅/소통 담당)</h5>
                            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 grid grid-cols-2 gap-4">
                                <InputField label="담당자 성명" value={profile.overview.contact_name} onChange={(v: string) => updateProfile('overview', 'contact_name', v)} />
                                <InputField label="직책" value={profile.overview.contact_title} onChange={(v: string) => updateProfile('overview', 'contact_title', v)} />
                                <InputField label="이메일" value={profile.overview.contact_email} onChange={(v: string) => updateProfile('overview', 'contact_email', v)} />
                                <InputField label="전화번호" value={profile.overview.contact_phone} onChange={(v: string) => updateProfile('overview', 'contact_phone', v)} />
                            </div>
                        </div>
                    </div>

                    {/* C. Business & Market */}
                    {/* C. Business & Market */}
                    <div className="space-y-6 pt-4 border-t border-slate-100">
                        <SectionHeader title="사업 및 시장" icon={TrendingUp} />

                        {/* Products/Services */}
                        <div>
                            <h5 className="text-sm font-bold text-slate-700 mb-3">제품/서비스</h5>
                            <ArrayFieldHelper
                                items={profile.business_market.products}
                                onAdd={() => addArrayItem('business_market', 'products', { name: "", stage: "개발중", description: "", market_share: "", growth_rate: "" })}
                                onRemove={(idx) => removeArrayItem('business_market', 'products', idx)}
                                addButtonText="제품/서비스 추가"
                                renderItem={(item, idx) => (
                                    <div className="space-y-3">
                                        <div className="flex gap-4">
                                            <InputField className="flex-1" label="제품/서비스명" value={item.name} onChange={(v: string) => updateArrayItem('business_market', 'products', idx, 'name', v)} />
                                            <InputField className="w-32" label="개발 단계" value={item.stage} onChange={(v: string) => updateArrayItem('business_market', 'products', idx, 'stage', v)} />
                                        </div>
                                        <TextAreaField label="제품 설명" value={item.description} onChange={(v: string) => updateArrayItem('business_market', 'products', idx, 'description', v)} />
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
                                        <InputField label="납품 제품/서비스" value={item.delivery_item} onChange={(v: string) => updateArrayItem('business_market', 'clients', idx, 'delivery_item', v)} />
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

                    {/* D. Tech */}
                    {/* D. Tech & Equipment */}
                    <div className="space-y-6 pt-4 border-t border-slate-100">
                        <SectionHeader title="기술 및 설비" icon={Cpu} />

                        {/* Core Technologies */}
                        <div>
                            <h5 className="text-sm font-bold text-slate-700 mb-3">핵심 기술</h5>
                            <ArrayFieldHelper
                                items={profile.tech_equipment.core_technologies}
                                onAdd={() => addArrayItem('tech_equipment', 'core_technologies', { name: "", description: "", advantages: "" })}
                                onRemove={(idx) => removeArrayItem('tech_equipment', 'core_technologies', idx)}
                                addButtonText="핵심 기술 추가"
                                renderItem={(item, idx) => (
                                    <div className="space-y-3">
                                        <InputField label="기술명" value={item.name} onChange={(v: string) => updateArrayItem('tech_equipment', 'core_technologies', idx, 'name', v)} />
                                        <TextAreaField label="기술 개요" value={item.description} onChange={(v: string) => updateArrayItem('tech_equipment', 'core_technologies', idx, 'description', v)} />
                                        <TextAreaField label="기술 특장점" value={item.advantages} onChange={(v: string) => updateArrayItem('tech_equipment', 'core_technologies', idx, 'advantages', v)} />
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

                    {/* E. Human Resources */}
                    <div className="space-y-6 pt-4 border-t border-slate-100">
                        <SectionHeader title="인적자원" icon={UserSquare2} />

                        {/* Stats */}
                        <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 space-y-4">
                            <h5 className="text-sm font-bold text-slate-700">조직 현황</h5>
                            <div className="grid grid-cols-3 gap-4">
                                <InputField label="총원" value={profile.human_resources.total_employees} onChange={(v: string) => updateProfile('human_resources', 'total_employees', v)} />
                                <InputField label="석사 수" value={profile.human_resources.masters_count} onChange={(v: string) => updateProfile('human_resources', 'masters_count', v)} />
                                <InputField label="박사 수" value={profile.human_resources.phd_count} onChange={(v: string) => updateProfile('human_resources', 'phd_count', v)} />
                            </div>
                            <TextAreaField label="부서별 인원 현황" value={profile.human_resources.department_stats} onChange={(v: string) => updateProfile('human_resources', 'department_stats', v)} rows={3} placeholder="예: R&D 5명, 영업 3명..." />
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

            {/* Phase 2: Evidence */}
            <StartupProfileStep
                title="2. 인증 및 실적"
                description="인증서, 특허증, 실적 증명원 등을 업로드하세요."
                isActive={activePhase === 1}
                isCompleted={phaseStatus[1]}
                onToggle={() => setActivePhase(1)}
                fileTypes={['PDF', 'JPG', 'PNG']}
                uploadedFiles={evidenceFiles}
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

                    {/* Patents */}
                    <div className="pt-4">
                        <h5 className="text-sm font-bold text-slate-700 mb-3">지식재산권</h5>
                        <ArrayFieldHelper
                            items={profile.achievements.ip_rights}
                            onAdd={() => addArrayItem('achievements', 'ip_rights', { number: "", title: "", status: "출원", country: "대한민국", summary: "" })}
                            onRemove={(idx) => removeArrayItem('achievements', 'ip_rights', idx)}
                            addButtonText="지식재산권 추가"
                            renderItem={(item, idx) => (
                                <div className="space-y-3">
                                    <div className="grid grid-cols-4 gap-4">
                                        <InputField label="출원/등록번호" value={item.number} onChange={(v: string) => updateArrayItem('achievements', 'ip_rights', idx, 'number', v)} />
                                        <InputField className="col-span-2" label="명칭" value={item.title} onChange={(v: string) => updateArrayItem('achievements', 'ip_rights', idx, 'title', v)} />
                                        <InputField label="상태" value={item.status} onChange={(v: string) => updateArrayItem('achievements', 'ip_rights', idx, 'status', v)} />
                                    </div>
                                    <TextAreaField label="요약" value={item.summary} onChange={(v: string) => updateArrayItem('achievements', 'ip_rights', idx, 'summary', v)} rows={2} />
                                </div>
                            )}
                        />
                    </div>

                    {/* Gov Projects */}
                    <div className="pt-4">
                        <h5 className="text-sm font-bold text-slate-700 mb-3">정부지원사업 이력</h5>
                        <ArrayFieldHelper
                            items={profile.achievements.gov_projects}
                            onAdd={() => addArrayItem('achievements', 'gov_projects', { program_name: "", project_name: "", type: "", budget: "", period: "", role: "", summary: "" })}
                            onRemove={(idx) => removeArrayItem('achievements', 'gov_projects', idx)}
                            addButtonText="정부사업 이력 추가"
                            renderItem={(item, idx) => (
                                <div className="space-y-3">
                                    <div className="grid grid-cols-2 gap-4">
                                        <InputField label="사업명" value={item.program_name} onChange={(v: string) => updateArrayItem('achievements', 'gov_projects', idx, 'program_name', v)} />
                                        <InputField label="과제명" value={item.project_name} onChange={(v: string) => updateArrayItem('achievements', 'gov_projects', idx, 'project_name', v)} />
                                    </div>
                                    <div className="grid grid-cols-4 gap-4">
                                        <InputField label="유형" value={item.type} onChange={(v: string) => updateArrayItem('achievements', 'gov_projects', idx, 'type', v)} />
                                        <InputField label="예산" value={item.budget} onChange={(v: string) => updateArrayItem('achievements', 'gov_projects', idx, 'budget', v)} />
                                        <InputField label="기간" value={item.period} onChange={(v: string) => updateArrayItem('achievements', 'gov_projects', idx, 'period', v)} />
                                        <InputField label="역할" value={item.role} onChange={(v: string) => updateArrayItem('achievements', 'gov_projects', idx, 'role', v)} />
                                    </div>
                                    <TextAreaField label="내용 요약" value={item.summary} onChange={(v: string) => updateArrayItem('achievements', 'gov_projects', idx, 'summary', v)} rows={2} />
                                </div>
                            )}
                        />
                    </div>

                    {/* Awards */}
                    <div className="pt-4">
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

            {/* Phase 3: Finance */}
            {/* Phase 3: Finance */}
            <StartupProfileStep
                title="3. 재무 정보"
                description="재무제표를 업로드하면 주요 재무 데이터를 자동으로 추출합니다."
                isActive={activePhase === 2}
                isCompleted={phaseStatus[2]}
                onToggle={() => setActivePhase(2)}
                fileTypes={['PDF', 'XLSX']}
                uploadedFiles={financeFiles}
                onFileUpload={(files) => handleFileUpload(2, files)}
                isAnalyzing={analyzing && activePhase === 2}
                analysisProgress={progress}
            >
                <div className="space-y-8">
                    <SectionHeader title="요약 재무제표 (연도별 데이터 세트)" icon={DollarSign} />

                    {/* Balance Sheet */}
                    <div>
                        <h5 className="text-sm font-bold text-slate-700 mb-3 block">재무상태표</h5>
                        <ArrayFieldHelper
                            items={profile.finance.balance_sheets}
                            onAdd={() => addArrayItem('finance', 'balance_sheets', { year: new Date().getFullYear().toString(), total_assets: "0", cash_equivalents: "0", accounts_receivable: "0", total_liabilities: "0", current_liabilities: "0", non_current_liabilities: "0", total_equity: "0", capital_stock: "0", capital_surplus: "0", retained_earnings: "0" })}
                            onRemove={(idx) => removeArrayItem('finance', 'balance_sheets', idx)}
                            addButtonText="재무상태표 연도 추가"
                            renderItem={(item, idx) => (
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                                        <div className="w-32">
                                            <InputField label="연도" value={item.year} onChange={(v: string) => updateArrayItem('finance', 'balance_sheets', idx, 'year', v)} placeholder="YYYY" />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-3 gap-4">
                                        <InputField label="자산총계" value={item.total_assets} onChange={(v: string) => updateArrayItem('finance', 'balance_sheets', idx, 'total_assets', v)} />
                                        <InputField label="현금 및 현금성자산" value={item.cash_equivalents} onChange={(v: string) => updateArrayItem('finance', 'balance_sheets', idx, 'cash_equivalents', v)} />
                                        <InputField label="매출채권" value={item.accounts_receivable} onChange={(v: string) => updateArrayItem('finance', 'balance_sheets', idx, 'accounts_receivable', v)} />

                                        <InputField label="부채총계" value={item.total_liabilities} onChange={(v: string) => updateArrayItem('finance', 'balance_sheets', idx, 'total_liabilities', v)} />
                                        <InputField label="유동부채" value={item.current_liabilities} onChange={(v: string) => updateArrayItem('finance', 'balance_sheets', idx, 'current_liabilities', v)} />
                                        <InputField label="비유동부채" value={item.non_current_liabilities} onChange={(v: string) => updateArrayItem('finance', 'balance_sheets', idx, 'non_current_liabilities', v)} />

                                        <InputField label="자본총계" value={item.total_equity} onChange={(v: string) => updateArrayItem('finance', 'balance_sheets', idx, 'total_equity', v)} />
                                        <InputField label="자본금" value={item.capital_stock} onChange={(v: string) => updateArrayItem('finance', 'balance_sheets', idx, 'capital_stock', v)} />
                                        <div className="space-y-2">
                                            <InputField label="자본잉여금" value={item.capital_surplus} onChange={(v: string) => updateArrayItem('finance', 'balance_sheets', idx, 'capital_surplus', v)} />
                                            <InputField label="이익잉여금(결손금)" value={item.retained_earnings} onChange={(v: string) => updateArrayItem('finance', 'balance_sheets', idx, 'retained_earnings', v)} />
                                        </div>
                                    </div>
                                </div>
                            )}
                        />
                    </div>

                    {/* Income Statement */}
                    <div className="pt-4 border-t border-slate-100">
                        <h5 className="text-sm font-bold text-slate-700 mb-3 block">손익계산서</h5>
                        <ArrayFieldHelper
                            items={profile.finance.income_statements}
                            onAdd={() => addArrayItem('finance', 'income_statements', { year: new Date().getFullYear().toString(), revenue: "0", operating_profit: "0", sga_expenses: "0", marketing_expenses: "0", labor_cost: "0", rd_expenses: "0", net_income: "0" })}
                            onRemove={(idx) => removeArrayItem('finance', 'income_statements', idx)}
                            addButtonText="손익계산서 연도 추가"
                            renderItem={(item, idx) => (
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                                        <div className="w-32">
                                            <InputField label="연도" value={item.year} onChange={(v: string) => updateArrayItem('finance', 'income_statements', idx, 'year', v)} placeholder="YYYY" />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-4 gap-4">
                                        <InputField label="매출액" value={item.revenue} onChange={(v: string) => updateArrayItem('finance', 'income_statements', idx, 'revenue', v)} />
                                        <InputField label="영업이익" value={item.operating_profit} onChange={(v: string) => updateArrayItem('finance', 'income_statements', idx, 'operating_profit', v)} />
                                        <InputField label="당기순이익" value={item.net_income} onChange={(v: string) => updateArrayItem('finance', 'income_statements', idx, 'net_income', v)} />
                                        <InputField label="판관비" value={item.sga_expenses} onChange={(v: string) => updateArrayItem('finance', 'income_statements', idx, 'sga_expenses', v)} />

                                        <InputField label="마케팅비" value={item.marketing_expenses} onChange={(v: string) => updateArrayItem('finance', 'income_statements', idx, 'marketing_expenses', v)} />
                                        <InputField label="인건비" value={item.labor_cost} onChange={(v: string) => updateArrayItem('finance', 'income_statements', idx, 'labor_cost', v)} />
                                        <InputField label="연구개발비" value={item.rd_expenses} onChange={(v: string) => updateArrayItem('finance', 'income_statements', idx, 'rd_expenses', v)} />
                                    </div>
                                </div>
                            )}
                        />
                    </div>

                    {/* Cash Flow */}
                    <div className="pt-4 border-t border-slate-100">
                        <h5 className="text-sm font-bold text-slate-700 mb-3 block">현금흐름표</h5>
                        <ArrayFieldHelper
                            items={profile.finance.cash_flows}
                            onAdd={() => addArrayItem('finance', 'cash_flows', { year: new Date().getFullYear().toString(), operating_cash_flow: "0", investing_cash_flow: "0", financing_cash_flow: "0", net_cash_flow: "0", ending_cash_balance: "0" })}
                            onRemove={(idx) => removeArrayItem('finance', 'cash_flows', idx)}
                            addButtonText="현금흐름표 연도 추가"
                            renderItem={(item, idx) => (
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                                        <div className="w-32">
                                            <InputField label="연도" value={item.year} onChange={(v: string) => updateArrayItem('finance', 'cash_flows', idx, 'year', v)} placeholder="YYYY" />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-3 gap-4">
                                        <InputField label="영업활동 현금흐름" value={item.operating_cash_flow} onChange={(v: string) => updateArrayItem('finance', 'cash_flows', idx, 'operating_cash_flow', v)} />
                                        <InputField label="투자활동 현금흐름" value={item.investing_cash_flow} onChange={(v: string) => updateArrayItem('finance', 'cash_flows', idx, 'investing_cash_flow', v)} />
                                        <InputField label="재무활동 현금흐름" value={item.financing_cash_flow} onChange={(v: string) => updateArrayItem('finance', 'cash_flows', idx, 'financing_cash_flow', v)} />
                                        <InputField label="순현금흐름" value={item.net_cash_flow} onChange={(v: string) => updateArrayItem('finance', 'cash_flows', idx, 'net_cash_flow', v)} />
                                        <InputField label="기말 현금자산" value={item.ending_cash_balance} onChange={(v: string) => updateArrayItem('finance', 'cash_flows', idx, 'ending_cash_balance', v)} />
                                    </div>
                                </div>
                            )}
                        />
                    </div>

                    {/* Stock Issuance */}
                    <div className="pt-4 border-t border-slate-100">
                        <SectionHeader title="주식 발행 및 재무 지표" icon={TrendingUp} />
                        <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-lg">
                            <InputField label="발행 보통주 수" value={profile.finance.common_stock_count} onChange={(v: string) => updateProfile('finance', 'common_stock_count', v)} />
                            <InputField label="발행 우선주 수" value={profile.finance.preferred_stock_count} onChange={(v: string) => updateProfile('finance', 'preferred_stock_count', v)} />
                        </div>
                    </div>

                    {/* K-Financial Metrics */}
                    <div className="grid grid-cols-3 gap-6 bg-slate-50 p-4 rounded-lg mt-0">
                        <InputField label="Burn Rate (월)" value={profile.finance.burn_rate} onChange={(v: string) => updateProfile('finance', 'burn_rate', v)} />
                        <InputField label="Runway" value={profile.finance.runway} onChange={(v: string) => updateProfile('finance', 'runway', v)} />
                        <InputField label="부채비율" value={profile.finance.debt_ratio} onChange={(v: string) => updateProfile('finance', 'debt_ratio', v)} />
                    </div>

                    {/* Investment History */}
                    <div className="pt-4 border-t border-slate-100">
                        <SectionHeader title="투자 이력" icon={DollarSign} />
                        <ArrayFieldHelper
                            items={profile.finance.investments}
                            onAdd={() => addArrayItem('finance', 'investments', { stage: "", amount: "", valuation: "", investors: "", date: "" })}
                            onRemove={(idx) => removeArrayItem('finance', 'investments', idx)}
                            addButtonText="투자 이력 추가"
                            renderItem={(item, idx) => (
                                <div className="grid grid-cols-5 gap-3">
                                    <InputField label="투자 단계" value={item.stage} onChange={(v: string) => updateArrayItem('finance', 'investments', idx, 'stage', v)} placeholder="예: Series A" />
                                    <InputField label="유치 금액" value={item.amount} onChange={(v: string) => updateArrayItem('finance', 'investments', idx, 'amount', v)} />
                                    <InputField label="기업 가치" value={item.valuation} onChange={(v: string) => updateArrayItem('finance', 'investments', idx, 'valuation', v)} />
                                    <InputField label="투자자" value={item.investors} onChange={(v: string) => updateArrayItem('finance', 'investments', idx, 'investors', v)} />
                                    <InputField label="종료일" value={item.date} onChange={(v: string) => updateArrayItem('finance', 'investments', idx, 'date', v)} placeholder="YYYY-MM-DD" />
                                </div>
                            )}
                        />
                    </div>

                    <div className="flex justify-between pt-4">
                        <button onClick={() => setActivePhase(1)} className="text-slate-500 hover:text-slate-800 font-medium">이전 단계</button>
                        <button
                            onClick={() => {
                                const newStatus = [...phaseStatus];
                                newStatus[2] = true;
                                setPhaseStatus(newStatus);
                                setActivePhase(3);
                            }}
                            className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 flex items-center gap-2"
                        >
                            다음 단계로 <ArrowRight size={16} />
                        </button>
                    </div>
                </div>
            </StartupProfileStep>

            {/* Phase 4: Matching Needs - No File Upload */}
            <div className={`border rounded-xl transition-all duration-300 ${activePhase === 3 ? 'border-primary-200 bg-white ring-4 ring-primary-50/50 shadow-sm' : 'border-slate-200 bg-slate-50'}`}>
                <button
                    onClick={() => setActivePhase(3)}
                    className="w-full flex items-center justify-between p-6 text-left"
                >
                    <div className="flex items-center gap-4">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${phaseStatus[3] ? 'bg-green-100 text-green-600' : activePhase === 3 ? 'bg-primary-100 text-primary-600' : 'bg-slate-200 text-slate-500'}`}>
                            {phaseStatus[3] ? <CheckCircle2 size={18} /> : <span>4</span>}
                        </div>
                        <div>
                            <h3 className={`text-lg font-bold ${activePhase === 3 || phaseStatus[3] ? 'text-slate-900' : 'text-slate-500'}`}>
                                4. 매칭 니즈 (직접 입력)
                            </h3>
                            {activePhase === 3 && <p className="text-sm text-slate-500 mt-1">파트너에게 제안하고 싶은 협력 조건을 입력하세요.</p>}
                        </div>
                    </div>
                    {activePhase === 3 ? <ChevronUp className="text-slate-400" /> : <ChevronDown className="text-slate-400" />}
                </button>

                {activePhase === 3 && (
                    <div className="px-6 pb-8 animate-fade-in-down">
                        <SectionHeader title="협력 희망 조건" icon={Handshake} />
                        <div className="space-y-6">
                            <TextAreaField
                                label="협력 필요 역량"
                                value={profile.matching_needs.needed_competencies}
                                onChange={(v: string) => updateProfile('matching_needs', 'needed_competencies', v)}
                                placeholder="예: 해외 영업 네트워크, 양산 설비 투자 등"
                            />
                            <TextAreaField
                                label="제공 가능 역량"
                                value={profile.matching_needs.offered_competencies}
                                onChange={(v: string) => updateProfile('matching_needs', 'offered_competencies', v)}
                                placeholder="예: AI 알고리즘 라이선스 제공, 기술 컨설팅 등"
                            />
                            <div className="grid grid-cols-2 gap-4">
                                <TextAreaField
                                    label="선호 협력 방식"
                                    value={profile.matching_needs.preferred_collaboration}
                                    onChange={(v: string) => updateProfile('matching_needs', 'preferred_collaboration', v)}
                                />
                                <TextAreaField
                                    label="M&A/JV 의사"
                                    value={profile.matching_needs.mn_jv_intention}
                                    onChange={(v: string) => updateProfile('matching_needs', 'mn_jv_intention', v)}
                                />
                            </div>
                        </div>

                        <div className="flex justify-between pt-8 border-t border-slate-100 mt-8">
                            <button onClick={() => setActivePhase(2)} className="text-slate-500 hover:text-slate-800 font-medium">이전 단계</button>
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
