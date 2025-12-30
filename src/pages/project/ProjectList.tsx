import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Folder, Clock, MoreVertical, Sparkles, Calendar, List, UserPlus, Search, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { MOCK_PROJECTS, MOCK_TASKS, MOCK_SCHEDULES, type Project } from './projectData';

const ProjectList = () => {
    const navigate = useNavigate();
    const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');
    const [showCreateModal, setShowCreateModal] = useState(false);

    // Master Calendar Logic (Simplified Mock)
    const getCalendarEvents = () => {
        const events = [
            ...MOCK_PROJECTS.map(p => ({
                id: p.id,
                title: `${p.title} (마감)`,
                date: p.endDate,
                type: 'project',
                color: 'bg-red-100 text-red-700 border-red-200'
            })),
            ...MOCK_TASKS.filter(t => t.status !== 'done').map(t => ({
                id: t.id,
                title: t.title,
                date: t.dueDate,
                type: 'task',
                color: 'bg-blue-100 text-blue-700 border-blue-200'
            })),
            ...MOCK_SCHEDULES.map(s => ({
                id: s.id,
                title: s.title,
                date: s.startTime.split('T')[0],
                type: 'schedule',
                color: 'bg-green-100 text-green-700 border-green-200'
            }))
        ];
        return events.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    };

    const calendarEvents = getCalendarEvents();

    return (
        <div className="pt-24 pb-20 container mx-auto px-4 max-w-6xl">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">내 프로젝트</h1>
                    <p className="text-slate-600">진행 중인 업무와 협업 프로젝트를 한눈에 관리하세요.</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="bg-slate-100 p-1 rounded-lg flex items-center">
                        <button
                            onClick={() => setViewMode('list')}
                            className={`p-2 rounded-md transition-all ${viewMode === 'list' ? 'bg-white shadow text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                            <List size={20} />
                        </button>
                        <button
                            onClick={() => setViewMode('calendar')}
                            className={`p-2 rounded-md transition-all ${viewMode === 'calendar' ? 'bg-white shadow text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                            <Calendar size={20} />
                        </button>
                    </div>
                    <button
                        onClick={() => setShowCreateModal(true)}
                        className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors shadow-sm"
                    >
                        <Plus size={18} /> 새 프로젝트
                    </button>
                </div>
            </div>

            {/* AI Recommendation Banner */}
            <div className="bg-gradient-to-r from-violet-100 to-indigo-50 p-6 rounded-2xl border border-indigo-100 mb-8 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-indigo-600 shadow-sm">
                        <Sparkles size={24} />
                    </div>
                    <div>
                        <h3 className="font-bold text-indigo-900">지금 이 시기에 필요한 프로젝트를 추천해드려요</h3>
                        <p className="text-sm text-indigo-700">현재 기업 정보와 성장 단계를 분석하여 3건의 추천 항목이 있습니다.</p>
                    </div>
                </div>
                <button className="px-4 py-2 bg-white text-indigo-600 font-medium rounded-lg hover:bg-indigo-50 transition-colors text-sm">
                    추천 보기
                </button>
            </div>

            {viewMode === 'list' ? (
                <div className="grid md:grid-cols-3 gap-6">
                    {MOCK_PROJECTS.map(project => (
                        <div key={project.id} onClick={() => navigate(`/project/${project.id}`)} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer group relative">
                            {project.notices > 0 && (
                                <div className="absolute top-4 right-4 flex items-center justify-center w-6 h-6 bg-red-500 text-white text-xs font-bold rounded-full animate-bounce">
                                    {project.notices}
                                </div>
                            )}
                            <div className="flex justify-between items-start mb-4">
                                <div className={`px-2 py-1 rounded text-xs font-semibold ${project.type === '지원사업' ? 'bg-blue-50 text-blue-600' :
                                    project.type === '투자유치' ? 'bg-emerald-50 text-emerald-600' :
                                        project.type === '용역사업' ? 'bg-purple-50 text-purple-600' :
                                            'bg-slate-100 text-slate-600'
                                    }`}>
                                    {project.type}
                                </div>
                                {!project.notices && (
                                    <button className="text-slate-400 hover:text-slate-600">
                                        <MoreVertical size={16} />
                                    </button>
                                )}
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-primary-600 transition-colors">{project.title}</h3>
                            <p className="text-sm text-slate-500 mb-4 line-clamp-2 h-10">{project.description}</p>

                            <div className="mb-4">
                                <div className="flex justify-between text-xs text-slate-500 mb-1">
                                    <span>진행률</span>
                                    <span>{project.progress}%</span>
                                </div>
                                <div className="w-full bg-slate-100 rounded-full h-1.5">
                                    <div className="bg-primary-500 h-1.5 rounded-full transition-all duration-500" style={{ width: `${project.progress}%` }}></div>
                                </div>
                            </div>

                            <div className="flex justify-between items-center text-xs text-slate-500 pt-4 border-t border-slate-100">
                                <span className="flex items-center gap-1"><Folder size={12} /> D-{Math.ceil((new Date(project.endDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))}</span>
                                <div className="flex -space-x-2">
                                    {project.participants.slice(0, 3).map((p, i) => (
                                        <img key={i} src={p.avatar} alt={p.name} className="w-6 h-6 rounded-full border-2 border-white" title={p.name} />
                                    ))}
                                    {project.participants.length > 3 && (
                                        <div className="w-6 h-6 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-slate-500">
                                            +{project.participants.length - 3}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                    <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                        <Calendar className="text-slate-500" size={20} />
                        전체 프로젝트 일정 (Master Calendar)
                    </h2>
                    <div className="space-y-4">
                        {calendarEvents.map((event, idx) => (
                            <div key={idx} className={`p-4 rounded-lg border-l-4 ${event.color} bg-opacity-50 flex justify-between items-center hover:bg-opacity-70 transition-colors cursor-pointer`}
                                onClick={() => navigate(`/project/${event.id}`)}>
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className={`text-xs font-bold px-2 py-0.5 rounded bg-white bg-opacity-60`}>
                                            {event.type === 'project' ? '마감' : event.type === 'task' ? '업무' : '일정'}
                                        </span>
                                        <span className="font-semibold">{event.title}</span>
                                    </div>
                                    <p className="text-sm opacity-80">{event.date}</p>
                                </div>
                                <Clock size={16} />
                            </div>
                        ))}
                        {calendarEvents.length === 0 && (
                            <div className="text-center py-10 text-slate-500">예정된 일정이 없습니다.</div>
                        )}
                    </div>
                </div>
            )}

            {/* Create Project Modal */}
            {showCreateModal && <CreateProjectModal onClose={() => setShowCreateModal(false)} />}
        </div>
    );
};

const CreateProjectModal = ({ onClose }: { onClose: () => void }) => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        title: '',
        type: '지원사업' as Project['type'],
        description: '',
        isExternal: false,
        clientName: '',
        clientEmail: '',
        externalEmail: ''
    });

    const handleCreate = () => {
        alert('프로젝트가 생성되었습니다. (외부 참여자에게 초대 메일 발송됨)');
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 shadow-2xl">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-2xl w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto"
            >
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-slate-900">새 프로젝트 생성</h2>
                    <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                        <X size={24} className="text-slate-500" />
                    </button>
                </div>

                <div className="space-y-4">
                    {step === 1 && (
                        <>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">프로젝트 명</label>
                                <input
                                    type="text"
                                    value={formData.title}
                                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:outline-none"
                                    placeholder="예: 2024년 R&D 과제 준비"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">유형 선택</label>
                                <div className="grid grid-cols-2 gap-2">
                                    {['지원사업', '투자유치', '일반기획', '용역사업'].map(type => (
                                        <button
                                            key={type}
                                            onClick={() => setFormData({ ...formData, type: type as Project['type'] })}
                                            className={`px-3 py-2 border rounded-lg text-sm transition-colors ${formData.type === type ? 'bg-primary-50 border-primary-500 text-primary-700 font-semibold' : 'border-slate-200 hover:bg-slate-50'}`}
                                        >
                                            {type}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">프로젝트 설명</label>
                                <textarea
                                    className="w-full px-4 py-2 border border-slate-200 rounded-lg h-24 focus:ring-2 focus:ring-primary-500 focus:outline-none resize-none"
                                    placeholder="프로젝트의 목표와 주요 내용을 입력하세요."
                                    value={formData.description}
                                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                                ></textarea>
                            </div>
                        </>
                    )}

                    {step === 2 && (
                        <>
                            {formData.type === '용역사업' && (
                                <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 mb-4">
                                    <h3 className="font-bold text-sm text-slate-900 mb-3">고객사 정보 입력</h3>
                                    <div className="space-y-3">
                                        <input
                                            type="text"
                                            placeholder="고객사명 (예: A전자)"
                                            className="w-full px-3 py-2 border border-slate-200 rounded text-sm"
                                        />
                                        <input
                                            type="text"
                                            placeholder="담당자명"
                                            className="w-full px-3 py-2 border border-slate-200 rounded text-sm"
                                        />
                                    </div>
                                </div>
                            )}

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">참여자 초대</label>
                                <div className="flex gap-2 mb-2">
                                    <input
                                        type="email"
                                        placeholder="이메일 주소 입력"
                                        className="flex-1 px-4 py-2 border border-slate-200 rounded-lg text-sm"
                                        value={formData.externalEmail}
                                        onChange={e => setFormData({ ...formData, externalEmail: e.target.value })}
                                    />
                                    <button className="px-3 py-2 bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200">
                                        <Search size={18} />
                                    </button>
                                </div>
                            </div>
                        </>
                    )}

                    <div className="pt-4 flex gap-3">
                        {step === 2 ? (
                            <>
                                <button onClick={() => setStep(1)} className="flex-1 py-2 text-slate-600 hover:bg-slate-50 rounded-lg">이전</button>
                                <button onClick={handleCreate} className="flex-1 py-2 bg-primary-600 text-white rounded-lg font-bold hover:bg-primary-700">프로젝트 생성</button>
                            </>
                        ) : (
                            <>
                                <button onClick={onClose} className="flex-1 py-2 text-slate-600 hover:bg-slate-50 rounded-lg">취소</button>
                                <button onClick={() => setStep(2)} className="flex-1 py-2 bg-primary-600 text-white rounded-lg font-bold hover:bg-primary-700">다음</button>
                            </>
                        )}
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default ProjectList;
