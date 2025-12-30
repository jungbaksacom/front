import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Users, Mail, Search, Trash2, UserCheck, UserX, Shield, User as UserIcon } from 'lucide-react';
import { mockMembers, mockInactiveMembers, mockJoinRequests } from './data/memberData';
import type { Member, JoinRequest } from './data/memberData';

const MemberManagement = () => {
    const { currentOrg } = useAuth();
    const navigate = useNavigate();

    // State for members
    const [activeMembers, setActiveMembers] = useState<Member[]>(mockMembers);
    const [inactiveMembers] = useState<Member[]>(mockInactiveMembers);
    const [memberFilter, setMemberFilter] = useState<'active' | 'inactive'>('active');
    const [searchQuery, setSearchQuery] = useState('');

    // State for join requests
    const [joinRequests, setJoinRequests] = useState<JoinRequest[]>(mockJoinRequests);

    // State for invitation
    const [inviteEmail, setInviteEmail] = useState('');
    const [inviteRole, setInviteRole] = useState<'admin' | 'member'>('member');

    // Filter members based on search query
    const displayedMembers = (memberFilter === 'active' ? activeMembers : inactiveMembers).filter(
        member =>
            member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            member.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
            member.department.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // Handle invite member
    const handleInvite = (e: React.FormEvent) => {
        e.preventDefault();
        if (inviteEmail) {
            alert(`초대 이메일이 ${inviteEmail}로 발송되었습니다. (권한: ${inviteRole === 'admin' ? '관리자' : '멤버'})`);
            setInviteEmail('');
            setInviteRole('member');
        }
    };

    // Handle approve join request
    const handleApproveRequest = (request: JoinRequest) => {
        const newMember: Member = {
            id: `m${Date.now()}`,
            name: request.name,
            email: request.email,
            department: request.department || '미지정',
            position: request.position || '미지정',
            responsibility: request.responsibility || '미지정',
            phone: request.phone || '',
            officePhone: '',
            role: 'member',
            status: 'active',
            joinedAt: new Date().toISOString().split('T')[0],
            avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(request.name)}&background=0284c7&color=fff`
        };

        setActiveMembers([...activeMembers, newMember]);
        setJoinRequests(joinRequests.filter(r => r.id !== request.id));
        alert(`${request.name}님의 가입 신청이 승인되었습니다.`);
    };

    // Handle reject join request
    const handleRejectRequest = (request: JoinRequest) => {
        if (window.confirm(`${request.name}님의 가입 신청을 거부하시겠습니까?`)) {
            setJoinRequests(joinRequests.filter(r => r.id !== request.id));
            alert(`${request.name}님의 가입 신청이 거부되었습니다.`);
        }
    };

    // Handle delete member
    const handleDeleteMember = (member: Member) => {
        if (window.confirm(`${member.name}님을 조직에서 삭제하시겠습니까?`)) {
            setActiveMembers(activeMembers.filter(m => m.id !== member.id));
            alert(`${member.name}님이 삭제되었습니다.`);
        }
    };

    // Handle member click
    const handleMemberClick = (memberId: string) => {
        navigate(`/org/members/${memberId}`);
    };

    if (!currentOrg) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
                <Users className="w-16 h-16 text-slate-300 mb-4" />
                <h2 className="text-xl font-bold text-slate-900 mb-2">선택된 조직이 없습니다</h2>
                <p className="text-slate-600 mb-8">구성원을 관리하려면 먼저 조직을 선택해주세요.</p>
            </div>
        );
    }

    if (currentOrg.role !== 'admin') {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
                <Shield className="w-16 h-16 text-slate-300 mb-4" />
                <h2 className="text-xl font-bold text-slate-900 mb-2">접근 권한이 없습니다</h2>
                <p className="text-slate-600">구성원 관리는 관리자만 접근할 수 있습니다.</p>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8 max-w-7xl">
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center gap-3 mb-2">
                    <Users className="w-6 h-6 text-primary-600" />
                    <h1 className="text-2xl font-bold text-slate-900">기업 구성원 관리</h1>
                </div>
                <p className="text-slate-600">조직의 구성원을 초대하고 관리합니다</p>
            </div>

            <div className="space-y-6">
                {/* Join Requests Section (Scenario C) */}
                {joinRequests.length > 0 && (
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                        <div className="bg-gradient-to-r from-amber-50 to-orange-50 px-6 py-4 border-b border-slate-200">
                            <div className="flex items-center justify-between">
                                <h2 className="text-lg font-bold text-slate-900">가입 신청 대기 중</h2>
                                <span className="px-3 py-1 bg-amber-100 text-amber-700 text-sm font-bold rounded-full">
                                    {joinRequests.length}건
                                </span>
                            </div>
                        </div>
                        <div className="p-6">
                            <div className="space-y-3">
                                {joinRequests.map(request => (
                                    <div
                                        key={request.id}
                                        className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-200 hover:border-primary-200 transition-colors"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-white font-bold">
                                                {request.name.charAt(0)}
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-slate-900">{request.name}</h3>
                                                <p className="text-sm text-slate-600">{request.email}</p>
                                                <p className="text-xs text-slate-500 mt-1">
                                                    {request.department} · {request.position} · 신청일: {new Date(request.requestedAt).toLocaleDateString('ko-KR')}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => handleApproveRequest(request)}
                                                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center gap-2"
                                            >
                                                <UserCheck size={18} />
                                                승인
                                            </button>
                                            <button
                                                onClick={() => handleRejectRequest(request)}
                                                className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors flex items-center gap-2"
                                            >
                                                <UserX size={18} />
                                                거부
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* Invite Member Section (Scenario A) */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-4 border-b border-slate-200">
                        <h2 className="text-lg font-bold text-slate-900">구성원 초대</h2>
                    </div>
                    <div className="p-6">
                        <form onSubmit={handleInvite} className="flex gap-4">
                            <div className="flex-1">
                                <div className="relative">
                                    <Mail className="absolute left-3 top-3 text-slate-400" size={20} />
                                    <input
                                        type="email"
                                        value={inviteEmail}
                                        onChange={(e) => setInviteEmail(e.target.value)}
                                        placeholder="초대할 구성원의 이메일 주소"
                                        className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                                        required
                                    />
                                </div>
                            </div>
                            <select
                                value={inviteRole}
                                onChange={(e) => setInviteRole(e.target.value as 'admin' | 'member')}
                                className="px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                            >
                                <option value="member">멤버</option>
                                <option value="admin">관리자</option>
                            </select>
                            <button
                                type="submit"
                                className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium whitespace-nowrap"
                            >
                                초대 발송
                            </button>
                        </form>
                    </div>
                </div>

                {/* Members List Section */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="bg-gradient-to-r from-purple-50 to-pink-50 px-6 py-4 border-b border-slate-200">
                        <h2 className="text-lg font-bold text-slate-900">구성원 목록</h2>
                    </div>

                    <div className="p-6">
                        {/* Filter Tabs and Search */}
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                            <div className="flex gap-2">
                                <button
                                    onClick={() => setMemberFilter('active')}
                                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${memberFilter === 'active'
                                        ? 'bg-primary-600 text-white'
                                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                        }`}
                                >
                                    활성 사용자 ({activeMembers.length})
                                </button>
                                <button
                                    onClick={() => setMemberFilter('inactive')}
                                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${memberFilter === 'inactive'
                                        ? 'bg-primary-600 text-white'
                                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                        }`}
                                >
                                    탈퇴 사용자 ({inactiveMembers.length})
                                </button>
                            </div>

                            <div className="relative flex-1 md:max-w-md">
                                <Search className="absolute left-3 top-3 text-slate-400" size={20} />
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="성명, 이메일, 부서명으로 검색"
                                    className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                                />
                            </div>
                        </div>

                        {/* Members Table */}
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-slate-200">
                                        <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">구성원</th>
                                        <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">부서</th>
                                        <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">직급</th>
                                        <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">이메일</th>
                                        <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">권한</th>
                                        <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">가입일</th>
                                        <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700">액션</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {displayedMembers.length > 0 ? (
                                        displayedMembers.map(member => (
                                            <tr
                                                key={member.id}
                                                className="border-b border-slate-100 hover:bg-slate-50 transition-colors cursor-pointer"
                                                onClick={() => handleMemberClick(member.id)}
                                            >
                                                <td className="py-4 px-4">
                                                    <div className="flex items-center gap-3">
                                                        <img
                                                            src={member.avatar}
                                                            alt={member.name}
                                                            className="w-10 h-10 rounded-full"
                                                        />
                                                        <span className="font-medium text-slate-900">{member.name}</span>
                                                    </div>
                                                </td>
                                                <td className="py-4 px-4 text-slate-600">{member.department}</td>
                                                <td className="py-4 px-4 text-slate-600">{member.position}</td>
                                                <td className="py-4 px-4 text-slate-600">{member.email}</td>
                                                <td className="py-4 px-4">
                                                    <span
                                                        className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${member.role === 'admin'
                                                            ? 'bg-purple-100 text-purple-700'
                                                            : 'bg-slate-100 text-slate-700'
                                                            }`}
                                                    >
                                                        {member.role === 'admin' ? <Shield size={12} /> : <UserIcon size={12} />}
                                                        {member.role === 'admin' ? '관리자' : '멤버'}
                                                    </span>
                                                </td>
                                                <td className="py-4 px-4 text-slate-600">
                                                    {new Date(member.joinedAt).toLocaleDateString('ko-KR')}
                                                </td>
                                                <td className="py-4 px-4 text-right">
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleDeleteMember(member);
                                                        }}
                                                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                    >
                                                        <Trash2 size={18} />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={7} className="py-12 text-center text-slate-500">
                                                {searchQuery ? '검색 결과가 없습니다.' : '구성원이 없습니다.'}
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MemberManagement;
