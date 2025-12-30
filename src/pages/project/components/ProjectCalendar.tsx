import { useState } from 'react';
import { type Project, MOCK_TASKS, MOCK_SCHEDULES, type Task, type Schedule } from '../projectData';
import { ChevronLeft, ChevronRight, X, User, FileText, Download, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
    project: Project;
}

const ProjectCalendar = ({ project }: Props) => {
    // Simplified Calendar View
    const tasks = MOCK_TASKS.filter(t => t.projectId === project.id);
    const schedules = MOCK_SCHEDULES.filter(s => s.projectId === project.id);

    // Merge and sort
    const events = [
        ...tasks.map(t => ({ ...t, date: t.dueDate, type: 'task', color: 'bg-blue-100 text-blue-700' })),
        ...schedules.map(s => ({ ...s, date: s.startTime.split('T')[0], type: 'schedule', color: 'bg-green-100 text-green-700' }))
    ].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    const [selectedEvent, setSelectedEvent] = useState<any | null>(null);

    return (
        <div className="h-full p-6 flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold text-slate-900">프로젝트 캘린더</h2>
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 bg-white rounded-lg border border-slate-200 p-1">
                        <button className="p-1 hover:bg-slate-100 rounded"><ChevronLeft size={20} /></button>
                        <span className="font-bold px-2">2025년 1월</span>
                        <button className="p-1 hover:bg-slate-100 rounded"><ChevronRight size={20} /></button>
                    </div>
                </div>
            </div>

            <div className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
                {/* Calendar Grid Header */}
                <div className="grid grid-cols-7 border-b border-slate-200 bg-slate-50">
                    {['일', '월', '화', '수', '목', '금', '토'].map(day => (
                        <div key={day} className="py-2 text-center text-sm font-medium text-slate-500">
                            {day}
                        </div>
                    ))}
                </div>
                {/* Calendar Grid Body (Mock for visual demonstration) */}
                <div className="grid grid-cols-7 flex-1 auto-rows-fr">
                    {Array.from({ length: 35 }).map((_, i) => {
                        const day = i - 2; // Offset for mock
                        const currentEvents = events.filter(e => {
                            const eventDate = new Date(e.date);
                            return eventDate.getDate() === day && eventDate.getMonth() === 0; // Jan
                        });

                        return (
                            <div key={i} className={`border-b border-r border-slate-100 p-2 min-h-[100px] ${day > 0 && day <= 31 ? 'bg-white' : 'bg-slate-50'}`}>
                                {day > 0 && day <= 31 && (
                                    <>
                                        <span className={`text-sm font-medium ${day === 15 ? 'text-primary-600 bg-primary-50 px-1.5 rounded-full' : 'text-slate-700'}`}>
                                            {day}
                                        </span>
                                        <div className="mt-2 space-y-1">
                                            {currentEvents.map((ev, idx) => (
                                                <button
                                                    key={idx}
                                                    onClick={() => setSelectedEvent(ev)}
                                                    className={`w-full text-left text-[10px] px-1.5 py-1 rounded truncate font-medium ${ev.color} hover:opacity-80 transition-opacity`}
                                                >
                                                    {ev.title}
                                                </button>
                                            ))}
                                        </div>
                                    </>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>

            <AnimatePresence>
                {selectedEvent && (
                    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white rounded-2xl w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto"
                        >
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <span className={`inline-block px-2 py-1 rounded text-xs font-bold mb-2 ${selectedEvent.type === 'task' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
                                        {selectedEvent.type === 'task' ? '업무' : '일정'}
                                    </span>
                                    <h2 className="text-2xl font-bold text-slate-900">{selectedEvent.title}</h2>
                                </div>
                                <button onClick={() => setSelectedEvent(null)}><X size={24} className="text-slate-400 hover:text-slate-600" /></button>
                            </div>

                            <div className="space-y-6">
                                <div className="grid grid-cols-2 gap-4 text-sm">
                                    <div>
                                        <p className="text-slate-500 mb-1">날짜/일시</p>
                                        <p className="font-medium text-slate-900">
                                            {selectedEvent.type === 'task'
                                                ? selectedEvent.date
                                                : `${selectedEvent.startTime.replace('T', ' ')} ~ ${selectedEvent.endTime.split('T')[1]}`}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-slate-500 mb-1">{selectedEvent.type === 'task' ? '담당자' : '장소'}</p>
                                        <p className="font-medium text-slate-900 flex items-center gap-2">
                                            {selectedEvent.type === 'task' && <User size={14} />}
                                            {selectedEvent.type === 'task' ? '박매니저' : (selectedEvent.location || '장소 미정')}
                                        </p>
                                    </div>
                                </div>

                                <div>
                                    <p className="text-slate-500 mb-2 text-sm">상세 내용</p>
                                    <div className="bg-slate-50 p-4 rounded-lg text-slate-700 text-sm leading-relaxed">
                                        {selectedEvent.description || '상세 내용이 없습니다.'}
                                    </div>
                                </div>

                                <div className="mt-8 flex gap-3">
                                    <button onClick={() => setSelectedEvent(null)} className="flex-1 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800">닫기</button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ProjectCalendar;
