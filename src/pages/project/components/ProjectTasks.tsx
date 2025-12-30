import { useState } from 'react';
import { Plus, Calendar as CalendarIcon, CheckCircle, Clock, User, Upload, X, MapPin, FileText, Download } from 'lucide-react';
import { MOCK_TASKS, MOCK_SCHEDULES, type Project, type Task, type Schedule } from '../projectData';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
    project: Project;
}

const ProjectTasks = ({ project }: Props) => {
    const [showTaskModal, setShowTaskModal] = useState(false);
    const [showScheduleModal, setShowScheduleModal] = useState(false);
    const [selectedTask, setSelectedTask] = useState<Task | null>(null);
    const [selectedSchedule, setSelectedSchedule] = useState<Schedule | null>(null);
    const [filter, setFilter] = useState<'all' | 'my'>('all');

    const tasks = MOCK_TASKS.filter(t => t.projectId === project.id);
    const schedules = MOCK_SCHEDULES.filter(s => s.projectId === project.id);

    return (
        <div className="flex h-full">
            {/* Main Task List */}
            <div className="flex-1 p-6 overflow-y-auto">
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-4">
                        <h2 className="text-lg font-bold text-slate-900">업무 및 일정</h2>
                        <div className="flex bg-white rounded-lg border border-slate-200 p-0.5">
                            <button
                                onClick={() => setFilter('all')}
                                className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${filter === 'all' ? 'bg-slate-100 text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
                            >
                                전체
                            </button>
                            <button
                                onClick={() => setFilter('my')}
                                className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${filter === 'my' ? 'bg-slate-100 text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
                            >
                                내 업무
                            </button>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <button
                            onClick={() => setShowScheduleModal(true)}
                            className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors text-sm font-medium"
                        >
                            <CalendarIcon size={16} /> 일정 등록
                        </button>
                        <button
                            onClick={() => setShowTaskModal(true)}
                            className="flex items-center gap-2 px-3 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors text-sm font-medium"
                        >
                            <Plus size={16} /> 업무 생성
                        </button>
                    </div>
                </div>

                <div className="space-y-6">
                    {/* Schedules Section */}
                    {schedules.length > 0 && (
                        <section>
                            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                                <Clock size={14} /> 예정된 일정
                            </h3>
                            <div className="space-y-3">
                                {schedules.map(schedule => (
                                    <div
                                        key={schedule.id}
                                        onClick={() => setSelectedSchedule(schedule)}
                                        className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:border-primary-200 transition-colors flex items-center justify-between cursor-pointer"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-green-50 text-green-600 rounded-lg flex flex-col items-center justify-center border border-green-100">
                                                <span className="text-xs font-bold">{schedule.startTime.split('T')[0].slice(5)}</span>
                                                <span className="text-xs">{schedule.startTime.split('T')[1].slice(0, 5)}</span>
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-slate-900">{schedule.title}</h4>
                                                <p className="text-sm text-slate-500 flex items-center gap-2">
                                                    <span>{schedule.location || '장소 미정'}</span>
                                                    <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                                                    <span>참여자 {schedule.attendees.length}명</span>
                                                </p>
                                            </div>
                                        </div>
                                        <button className="text-xs px-3 py-1.5 bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200">
                                            상세보기
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Tasks Section */}
                    <section>
                        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                            <CheckCircle size={14} /> 진행 중인 업무
                        </h3>
                        <div className="space-y-3">
                            {tasks.map(task => (
                                <div
                                    key={task.id}
                                    onClick={() => setSelectedTask(task)}
                                    className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:border-primary-200 transition-colors group cursor-pointer"
                                >
                                    <div className="flex justify-between items-start mb-2">
                                        <div className="flex items-center gap-3">
                                            <button className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${task.status === 'done' ? 'bg-primary-600 border-primary-600 text-white' : 'border-slate-300 text-transparent hover:border-primary-500'}`}>
                                                <CheckCircle size={12} />
                                            </button>
                                            <div>
                                                <h4 className={`font-bold text-slate-900 ${task.status === 'done' ? 'line-through text-slate-400' : ''}`}>{task.title}</h4>
                                                <div className="flex items-center gap-2 mt-1">
                                                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${task.priority === 'high' ? 'bg-red-50 text-red-600' :
                                                            task.priority === 'medium' ? 'bg-orange-50 text-orange-600' :
                                                                'bg-slate-100 text-slate-600'
                                                        }`}>
                                                        {task.priority === 'high' ? '긴급' : task.priority === 'medium' ? '보통' : '낮음'}
                                                    </span>
                                                    <span className="text-xs text-slate-400">~ {task.dueDate}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            {task.assigneeId && (
                                                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 text-xs" title="담당자">
                                                    <User size={14} />
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>

            {/* Modals */}
            <AnimatePresence>
                {/* Task Creation Modal */}
                {showTaskModal && (
                    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white rounded-2xl w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto"
                        >
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-xl font-bold text-slate-900">새 업무 생성</h2>
                                <button onClick={() => setShowTaskModal(false)}><X size={24} className="text-slate-400 hover:text-slate-600" /></button>
                            </div>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">업무명</label>
                                    <input type="text" className="w-full px-4 py-2 border border-slate-200 rounded-lg" placeholder="업무 제목을 입력하세요" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">업무 내용</label>
                                    <textarea className="w-full px-4 py-2 border border-slate-200 rounded-lg h-24 resize-none" placeholder="업무에 대한 상세 내용을 입력하세요" />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-1">담당자</label>
                                        <select className="w-full px-4 py-2 border border-slate-200 rounded-lg bg-white">
                                            <option>담당자 선택</option>
                                            {project.participants.map(u => (
                                                <option key={u.id} value={u.id}>{u.name} ({u.role})</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-1">마감일</label>
                                        <input type="date" className="w-full px-4 py-2 border border-slate-200 rounded-lg" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">파일 첨부</label>
                                    <div className="border-2 border-dashed border-slate-200 rounded-lg p-4 text-center cursor-pointer hover:bg-slate-50 transition-colors">
                                        <Upload className="mx-auto text-slate-400 mb-2" size={24} />
                                        <span className="text-sm text-slate-500">클릭하여 파일 업로드</span>
                                        <input type="file" className="hidden" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">알림 설정 (카카오톡)</label>
                                    <div className="flex gap-2">
                                        {['3일 전', '1일 전', '당일'].map((t, i) => (
                                            <label key={i} className="flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50">
                                                <input type="checkbox" className="rounded text-primary-600" defaultChecked={i === 1} />
                                                <span className="text-sm">{t}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                                <div className="pt-4 flex gap-3">
                                    <button onClick={() => setShowTaskModal(false)} className="flex-1 py-2 text-slate-600 hover:bg-slate-50 rounded-lg">취소</button>
                                    <button onClick={() => { alert('업무가 생성되었습니다.'); setShowTaskModal(false) }} className="flex-1 py-2 bg-primary-600 text-white rounded-lg font-bold hover:bg-primary-700">생성하기</button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}

                {/* Schedule Creation Modal */}
                {showScheduleModal && (
                    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white rounded-2xl w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto"
                        >
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-xl font-bold text-slate-900">새 일정 등록</h2>
                                <button onClick={() => setShowScheduleModal(false)}><X size={24} className="text-slate-400 hover:text-slate-600" /></button>
                            </div>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">일정명</label>
                                    <input type="text" className="w-full px-4 py-2 border border-slate-200 rounded-lg" placeholder="일정 제목을 입력하세요" />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-1">시작 일시</label>
                                        <input type="datetime-local" className="w-full px-4 py-2 border border-slate-200 rounded-lg" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-1">종료 일시</label>
                                        <input type="datetime-local" className="w-full px-4 py-2 border border-slate-200 rounded-lg" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">장소</label>
                                    <div className="relative">
                                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                        <input type="text" className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg" placeholder="회의실, Zoom 링크 등" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">참석자</label>
                                    <div className="flex flex-wrap gap-2">
                                        {project.participants.map(u => (
                                            <label key={u.id} className="flex items-center gap-2 px-3 py-1.5 border border-slate-200 rounded-full cursor-pointer hover:bg-slate-50">
                                                <input type="checkbox" className="rounded-full text-primary-600" />
                                                <span className="text-sm">{u.name}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">파일 첨부</label>
                                    <div className="border-2 border-dashed border-slate-200 rounded-lg p-4 text-center cursor-pointer hover:bg-slate-50 transition-colors">
                                        <Upload className="mx-auto text-slate-400 mb-2" size={24} />
                                        <span className="text-sm text-slate-500">클릭하여 파일 업로드</span>
                                        <input type="file" className="hidden" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">알림 설정 (카카오톡)</label>
                                    <div className="flex gap-2">
                                        {['1시간 전', '30분 전', '10분 전'].map((t, i) => (
                                            <label key={i} className="flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50">
                                                <input type="checkbox" className="rounded text-primary-600" defaultChecked={i === 0} />
                                                <span className="text-sm">{t}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                                <div className="pt-4 flex gap-3">
                                    <button onClick={() => setShowScheduleModal(false)} className="flex-1 py-2 text-slate-600 hover:bg-slate-50 rounded-lg">취소</button>
                                    <button onClick={() => { alert('일정이 등록되었습니다.'); setShowScheduleModal(false) }} className="flex-1 py-2 bg-primary-600 text-white rounded-lg font-bold hover:bg-primary-700">등록하기</button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}

                {/* Detail View Modal (Unified for simplicity) */}
                {(selectedTask || selectedSchedule) && (
                    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white rounded-2xl w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto"
                        >
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <span className={`inline-block px-2 py-1 rounded text-xs font-bold mb-2 ${selectedTask ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
                                        {selectedTask ? '업무' : '일정'}
                                    </span>
                                    <h2 className="text-2xl font-bold text-slate-900">{selectedTask?.title || selectedSchedule?.title}</h2>
                                </div>
                                <button onClick={() => { setSelectedTask(null); setSelectedSchedule(null); }}><X size={24} className="text-slate-400 hover:text-slate-600" /></button>
                            </div>

                            <div className="space-y-6">
                                <div className="grid grid-cols-2 gap-4 text-sm">
                                    <div>
                                        <p className="text-slate-500 mb-1">날짜/일시</p>
                                        <p className="font-medium text-slate-900">
                                            {selectedTask ? selectedTask.dueDate : `${selectedSchedule?.startTime.replace('T', ' ')} ~ ${selectedSchedule?.endTime.split('T')[1]}`}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-slate-500 mb-1">{selectedTask ? '담당자' : '장소'}</p>
                                        <p className="font-medium text-slate-900 flex items-center gap-2">
                                            {selectedTask && <User size={14} />}
                                            {selectedTask ? '박매니저' : (selectedSchedule?.location || '장소 미정')}
                                        </p>
                                    </div>
                                </div>

                                {selectedTask && (
                                    <div>
                                        <p className="text-slate-500 mb-1 text-sm">중요도</p>
                                        <span className={`text-xs px-2 py-1 rounded font-bold ${selectedTask.priority === 'high' ? 'bg-red-50 text-red-600' :
                                                selectedTask.priority === 'medium' ? 'bg-orange-50 text-orange-600' :
                                                    'bg-slate-100 text-slate-600'
                                            }`}>
                                            {selectedTask.priority === 'high' ? '긴급' : selectedTask.priority === 'medium' ? '보통' : '낮음'}
                                        </span>
                                    </div>
                                )}

                                {selectedSchedule && (
                                    <div>
                                        <p className="text-slate-500 mb-2 text-sm">참석자</p>
                                        <div className="flex -space-x-2">
                                            {showScheduleModal ? null : [1, 2, 3].map(i => (
                                                <div key={i} className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center text-xs">U{i}</div>
                                            ))}
                                            <span className="text-xs text-slate-500 ml-3 self-center">+ {selectedSchedule.attendees.length}명</span>
                                        </div>
                                    </div>
                                )}

                                <div>
                                    <p className="text-slate-500 mb-2 text-sm">상세 내용</p>
                                    <div className="bg-slate-50 p-4 rounded-lg text-slate-700 text-sm leading-relaxed">
                                        {selectedTask?.description || selectedSchedule?.description || '상세 내용이 없습니다.'}
                                    </div>
                                </div>

                                <div>
                                    <p className="text-slate-500 mb-2 text-sm flex items-center gap-2"><FileText size={16} /> 첨부 파일</p>
                                    <div className="border border-slate-200 rounded-lg p-3 flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-red-50 text-red-600 rounded flex items-center justify-center">
                                                <FileText size={20} />
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-slate-900">회의록_v1.pdf</p>
                                                <p className="text-xs text-slate-500">2.4MB • 2024.12.16</p>
                                            </div>
                                        </div>
                                        <button className="p-2 text-slate-400 hover:text-slate-600">
                                            <Download size={20} />
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-8 flex gap-3">
                                <button className="flex-1 py-2 border border-slate-200 rounded-lg hover:bg-slate-50">수정</button>
                                <button onClick={() => { setSelectedTask(null); setSelectedSchedule(null); }} className="flex-1 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800">닫기</button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ProjectTasks;
