import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
    Building, Trash2, Check, X, Edit2,
    Mail, Phone, User, Building2, Briefcase, FileText
} from 'lucide-react';

const JoinedOrganizations = () => {
    const { organizations, selectOrg, currentOrg } = useAuth();
    const [selectedOrgId, setSelectedOrgId] = useState<string | null>(null);

    // Mock data for organization profile details (department, position, etc.)
    const [orgProfiles, setOrgProfiles] = useState<Record<string, any>>({
        '1': {
            dept: '전략기획팀',
            position: 'CTO',
            responsibility: '기술 총괄 및 시스템 아키텍처 설계',
            email: 'hong@worldview.ai',
            phone: '010-1234-5678',
            officePhone: '02-1234-5678'
        },
        '2': {
            dept: 'IT컨설팅본부',
            position: '수석 컨설턴트',
            responsibility: '디지털 전환 전략 수립',
            email: 'consult@expert.com',
            phone: '010-9876-5432',
            officePhone: '02-9876-5432'
        },
        '3': {
            dept: '투자심사팀',
            position: '심사역',
            responsibility: '딥테크 분야 딜 소싱',
            email: 'vc@partner.com',
            phone: '010-5555-4444',
            officePhone: '02-5555-4444'
        }
    });

    const [isEditing, setIsEditing] = useState(false);
    const [editForm, setEditForm] = useState({
        dept: '', position: '', responsibility: '',
        email: '', phone: '', officePhone: ''
    });

    const handleOrgClick = (orgId: string) => {
        if (selectedOrgId === orgId) {
            setSelectedOrgId(null);
            setIsEditing(false);
        } else {
            setSelectedOrgId(orgId);
            setIsEditing(false);
            setEditForm(orgProfiles[orgId] || {
                dept: '', position: '', responsibility: '',
                email: '', phone: '', officePhone: ''
            });
        }
    };

    const handleEdit = () => {
        setIsEditing(true);
    };

    const handleCancel = () => {
        setIsEditing(false);
        if (selectedOrgId) {
            setEditForm(orgProfiles[selectedOrgId]);
        }
    };

    const handleSave = () => {
        if (selectedOrgId) {
            setOrgProfiles(prev => ({
                ...prev,
                [selectedOrgId]: editForm
            }));
            setIsEditing(false);
        }
    };

    const handleLeaveOrg = (orgId: string) => {
        if (window.confirm('정말 이 조직에서 탈퇴하시겠습니까? 이 작업은 되돌릴 수 없습니다.')) {
            // In a real app, call API to leave org
            alert('조직 탈퇴 요청이 처리되었습니다.');
        }
    };

    return (
        <div className="pt-24 pb-20 container mx-auto px-4 md:px-6 max-w-5xl">
            <h1 className="text-2xl font-bold text-slate-900 mb-2">가입 조직 관리</h1>
            <p className="text-slate-500 mb-8">가입된 조직의 프로필을 관리하거나 탈퇴할 수 있습니다.</p>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                {/* Organization List */}
                <div className="md:col-span-4 space-y-4">
                    <h2 className="font-bold text-slate-800 mb-2">가입 조직 리스트</h2>
                    {organizations.map(org => (
                        <div
                            key={org.id}
                            onClick={() => handleOrgClick(org.id)}
                            className={`p-4 rounded-xl border cursor-pointer transition-all ${selectedOrgId === org.id
                                ? 'bg-primary-50 border-primary-200 ring-1 ring-primary-500'
                                : 'bg-white border-slate-200 hover:border-primary-200 hover:shadow-sm'
                                }`}
                        >
                            <div className="flex items-start justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="bg-slate-100 p-2 rounded-lg">
                                        <Building className="w-5 h-5 text-slate-600" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-slate-900 text-sm">{org.name}</h3>
                                        <span className="text-xs text-slate-500">
                                            {org.role === 'admin' ? '관리자' : '멤버'} | {
                                                org.type === 'startup' ? '스타트업' :
                                                    org.type === 'consulting' ? '컨설팅사' : '엑셀러레이터'
                                            }
                                        </span>
                                    </div>
                                </div>
                            </div>
                            {currentOrg?.id === org.id && (
                                <div className="mt-2 text-xs text-primary-600 font-medium bg-primary-100/50 inline-block px-2 py-0.5 rounded">
                                    현재 접속 중
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Organization Details */}
                <div className="md:col-span-8">
                    <h2 className="font-bold text-slate-800 mb-2">가입 조직 프로필 관리</h2>
                    {selectedOrgId ? (
                        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                            <div className="p-6 border-b border-slate-100 bg-gradient-to-r from-blue-50 to-indigo-50 flex justify-between items-center">
                                <h3 className="font-bold text-lg text-slate-900">
                                    {organizations.find(o => o.id === selectedOrgId)?.name}
                                    <span className="text-sm font-normal text-slate-500 ml-2">프로필 관리</span>
                                </h3>
                                <div className="flex gap-2">
                                    {!isEditing ? (
                                        <>
                                            <button
                                                onClick={handleEdit}
                                                className="px-3 py-1.5 text-sm bg-white border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-1"
                                            >
                                                <Edit2 className="w-3.5 h-3.5" /> 수정
                                            </button>
                                            <button
                                                onClick={() => handleLeaveOrg(selectedOrgId)}
                                                className="px-3 py-1.5 text-sm bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors flex items-center gap-1"
                                            >
                                                <Trash2 className="w-3.5 h-3.5" /> 탈퇴
                                            </button>
                                        </>
                                    ) : (
                                        <>
                                            <button
                                                onClick={handleSave}
                                                className="px-3 py-1.5 text-sm bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center gap-1"
                                            >
                                                <Check className="w-3.5 h-3.5" /> 저장
                                            </button>
                                            <button
                                                onClick={handleCancel}
                                                className="px-3 py-1.5 text-sm bg-white border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-1"
                                            >
                                                <X className="w-3.5 h-3.5" /> 취소
                                            </button>
                                        </>
                                    )}
                                </div>
                            </div>
                            <div className="p-6 space-y-6">
                                {/* Department */}
                                <div>
                                    <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                                        <Building2 size={16} />
                                        부서명
                                    </label>
                                    <input
                                        type="text"
                                        value={isEditing ? editForm.dept : orgProfiles[selectedOrgId]?.dept || ''}
                                        onChange={e => setEditForm({ ...editForm, dept: e.target.value })}
                                        disabled={!isEditing}
                                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all disabled:bg-slate-50 disabled:text-slate-500"
                                    />
                                </div>

                                {/* Position */}
                                <div>
                                    <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                                        <Briefcase size={16} />
                                        직급/직책
                                    </label>
                                    <input
                                        type="text"
                                        value={isEditing ? editForm.position : orgProfiles[selectedOrgId]?.position || ''}
                                        onChange={e => setEditForm({ ...editForm, position: e.target.value })}
                                        disabled={!isEditing}
                                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all disabled:bg-slate-50 disabled:text-slate-500"
                                    />
                                </div>

                                {/* Responsibility */}
                                <div>
                                    <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                                        <FileText size={16} />
                                        담당 업무
                                    </label>
                                    <textarea
                                        value={isEditing ? editForm.responsibility : orgProfiles[selectedOrgId]?.responsibility || ''}
                                        onChange={e => setEditForm({ ...editForm, responsibility: e.target.value })}
                                        disabled={!isEditing}
                                        rows={4}
                                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all resize-none disabled:bg-slate-50 disabled:text-slate-500"
                                    />
                                </div>

                                {/* Email */}
                                <div>
                                    <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                                        <Mail size={16} />
                                        이메일
                                    </label>
                                    <input
                                        type="email"
                                        value={isEditing ? editForm.email : orgProfiles[selectedOrgId]?.email || ''}
                                        onChange={e => setEditForm({ ...editForm, email: e.target.value })}
                                        disabled={!isEditing}
                                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all disabled:bg-slate-50 disabled:text-slate-500"
                                    />
                                </div>

                                {/* Phone */}
                                <div>
                                    <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                                        <Phone size={16} />
                                        휴대폰 번호
                                    </label>
                                    <input
                                        type="tel"
                                        value={isEditing ? editForm.phone : orgProfiles[selectedOrgId]?.phone || ''}
                                        onChange={e => setEditForm({ ...editForm, phone: e.target.value })}
                                        disabled={!isEditing}
                                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all disabled:bg-slate-50 disabled:text-slate-500"
                                    />
                                </div>

                                {/* Office Phone */}
                                <div>
                                    <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                                        <Phone size={16} />
                                        사무실 전화번호
                                    </label>
                                    <input
                                        type="tel"
                                        value={isEditing ? editForm.officePhone : orgProfiles[selectedOrgId]?.officePhone || ''}
                                        onChange={e => setEditForm({ ...editForm, officePhone: e.target.value })}
                                        disabled={!isEditing}
                                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all disabled:bg-slate-50 disabled:text-slate-500"
                                    />
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="bg-slate-50 rounded-xl border border-dashed border-slate-300 p-12 text-center text-slate-500 h-full flex flex-col justify-center items-center minimun-h-[400px]">
                            <Building className="w-12 h-12 text-slate-300 mb-4" />
                            <p>좌측 리스트에서 조직을 선택하여<br />상세 정보를 확인하고 관리하세요.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default JoinedOrganizations;

