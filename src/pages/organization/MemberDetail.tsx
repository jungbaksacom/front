import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ArrowLeft, Edit2, Save, X, Trash2, User, Mail, Phone, Building2, Briefcase, FileText } from 'lucide-react';
import { mockMembers, mockInactiveMembers } from './data/memberData';
import type { Member } from './data/memberData';

const MemberDetail = () => {
    const { id } = useParams<{ id: string }>();
    const { currentOrg } = useAuth();
    const navigate = useNavigate();

    const [member, setMember] = useState<Member | null>(null);
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState<Member | null>(null);

    useEffect(() => {
        // Find member in both active and inactive lists
        const allMembers = [...mockMembers, ...mockInactiveMembers];
        const foundMember = allMembers.find(m => m.id === id);
        if (foundMember) {
            setMember(foundMember);
            setFormData(foundMember);
        }
    }, [id]);

    const handleEdit = () => {
        setIsEditing(true);
    };

    const handleCancel = () => {
        setIsEditing(false);
        setFormData(member);
    };

    const handleSave = () => {
        if (formData) {
            setMember(formData);
            setIsEditing(false);
            alert('구성원 정보가 성공적으로 업데이트되었습니다.');
        }
    };

    const handleDelete = () => {
        if (window.confirm(`${member?.name}님을 조직에서 삭제하시겠습니까?`)) {
            alert(`${member?.name}님이 삭제되었습니다.`);
            navigate('/org/members');
        }
    };

    const handleInputChange = (field: keyof Member, value: string) => {
        if (formData) {
            setFormData({ ...formData, [field]: value });
        }
    };

    if (!currentOrg || currentOrg.role !== 'admin') {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
                <User className="w-16 h-16 text-slate-300 mb-4" />
                <h2 className="text-xl font-bold text-slate-900 mb-2">접근 권한이 없습니다</h2>
                <p className="text-slate-600">구성원 상세 정보는 관리자만 접근할 수 있습니다.</p>
            </div>
        );
    }

    if (!member || !formData) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
                <User className="w-16 h-16 text-slate-300 mb-4" />
                <h2 className="text-xl font-bold text-slate-900 mb-2">구성원을 찾을 수 없습니다</h2>
                <p className="text-slate-600 mb-8">요청하신 구성원 정보가 존재하지 않습니다.</p>
                <Link
                    to="/org/members"
                    className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                >
                    목록으로 돌아가기
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
            {/* Header */}
            <div className="mb-8">
                <Link
                    to="/org/members"
                    className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-4 transition-colors"
                >
                    <ArrowLeft size={20} />
                    <span>목록으로 돌아가기</span>
                </Link>
                <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                        <img
                            src={member.avatar}
                            alt={member.name}
                            className="w-20 h-20 rounded-full"
                        />
                        <div>
                            <h1 className="text-2xl font-bold text-slate-900">{member.name}</h1>
                            <p className="text-slate-600">{member.department} · {member.position}</p>
                            <div className="flex items-center gap-2 mt-2">
                                <span
                                    className={`px-2 py-1 rounded-full text-xs font-medium ${member.status === 'active'
                                        ? 'bg-green-100 text-green-700'
                                        : 'bg-slate-100 text-slate-700'
                                        }`}
                                >
                                    {member.status === 'active' ? '활성' : '탈퇴'}
                                </span>
                                <span
                                    className={`px-2 py-1 rounded-full text-xs font-medium ${member.role === 'admin'
                                        ? 'bg-purple-100 text-purple-700'
                                        : 'bg-slate-100 text-slate-700'
                                        }`}
                                >
                                    {member.role === 'admin' ? '관리자' : '멤버'}
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        {!isEditing ? (
                            <>
                                <button
                                    onClick={handleEdit}
                                    className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-2"
                                >
                                    <Edit2 size={18} />
                                    편집
                                </button>
                                <button
                                    onClick={handleDelete}
                                    className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors flex items-center gap-2"
                                >
                                    <Trash2 size={18} />
                                    삭제
                                </button>
                            </>
                        ) : (
                            <>
                                <button
                                    onClick={handleSave}
                                    className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center gap-2"
                                >
                                    <Save size={18} />
                                    저장
                                </button>
                                <button
                                    onClick={handleCancel}
                                    className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-2"
                                >
                                    <X size={18} />
                                    취소
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>

            {/* Member Information */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-4 border-b border-slate-200">
                    <h2 className="text-lg font-bold text-slate-900">구성원 상세 정보</h2>
                </div>
                <div className="p-6 space-y-6">
                    {/* Name */}
                    <div>
                        <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                            <User size={16} />
                            성명
                        </label>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => handleInputChange('name', e.target.value)}
                            disabled={!isEditing}
                            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all disabled:bg-slate-50 disabled:text-slate-500"
                        />
                    </div>

                    {/* Department */}
                    <div>
                        <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                            <Building2 size={16} />
                            부서명
                        </label>
                        <input
                            type="text"
                            value={formData.department}
                            onChange={(e) => handleInputChange('department', e.target.value)}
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
                            value={formData.position}
                            onChange={(e) => handleInputChange('position', e.target.value)}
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
                            value={formData.responsibility}
                            onChange={(e) => handleInputChange('responsibility', e.target.value)}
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
                            value={formData.email}
                            onChange={(e) => handleInputChange('email', e.target.value)}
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
                            value={formData.phone}
                            onChange={(e) => handleInputChange('phone', e.target.value)}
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
                            value={formData.officePhone}
                            onChange={(e) => handleInputChange('officePhone', e.target.value)}
                            disabled={!isEditing}
                            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all disabled:bg-slate-50 disabled:text-slate-500"
                        />
                    </div>

                    {/* Join Date */}
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                            가입일
                        </label>
                        <input
                            type="text"
                            value={new Date(member.joinedAt).toLocaleDateString('ko-KR')}
                            disabled
                            className="w-full px-4 py-3 border border-slate-300 rounded-lg bg-slate-50 text-slate-500"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MemberDetail;
