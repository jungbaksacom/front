import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard, Calendar, FileText, MessageSquare,
    Settings, ChevronLeft, Users
} from 'lucide-react';
import { MOCK_PROJECTS } from './projectData';

// Placeholder components (will be implemented next)
import ProjectTasks from './components/ProjectTasks';
import ProjectCalendar from './components/ProjectCalendar';
import ProjectFiles from './components/ProjectFiles';
import ProjectChat from './components/ProjectChat';
import WorkAI from '../work/WorkAI'; // Reusing existing WorkAI for now

const ProjectDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('tasks');

    const project = MOCK_PROJECTS.find(p => p.id === id);

    if (!project) {
        return <div className="pt-24 text-center">프로젝트를 찾을 수 없습니다.</div>;
    }

    const tabs = [
        { id: 'tasks', label: '업무/일정', icon: <LayoutDashboard size={20} /> },
        { id: 'calendar', label: '캘린더', icon: <Calendar size={20} /> },
        { id: 'files', label: '파일', icon: <FileText size={20} /> },
        { id: 'chat', label: '채팅 및 AI', icon: <MessageSquare size={20} /> },
    ];

    return (
        <div className="h-[calc(100vh-6rem)] bg-slate-50 flex flex-col pt-0">
            {/* Project Header */}
            <div className="bg-white border-b border-slate-200 px-6 py-4">
                <div className="flex items-center gap-4 mb-4">
                    <button
                        onClick={() => navigate('/projects')}
                        className="p-2 hover:bg-slate-100 rounded-lg text-slate-500 transition-colors"
                    >
                        <ChevronLeft size={20} />
                    </button>
                    <div>
                        <div className="flex items-center gap-2">
                            <h1 className="text-xl font-bold text-slate-900">{project.title}</h1>
                            <span className={`px-2 py-0.5 rounded text-xs font-semibold ${project.status === '진행중' ? 'bg-blue-100 text-blue-700' :
                                project.status === '지연' ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-600'
                                }`}>
                                {project.status}
                            </span>
                        </div>
                        <p className="text-sm text-slate-500 mt-1">{project.description}</p>
                    </div>
                    <div className="ml-auto flex items-center gap-2">
                        <div className="flex -space-x-2 mr-4">
                            {project.participants.map((p, i) => (
                                <img key={i} src={p.avatar} alt={p.name} title={p.name} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200" />
                            ))}
                            <button className="w-8 h-8 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-slate-400 hover:bg-slate-200 hover:text-slate-600 transition-colors">
                                <Users size={14} />
                            </button>
                        </div>
                        <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg">
                            <Settings size={20} />
                        </button>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex gap-1">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === tab.id
                                ? 'bg-primary-50 text-primary-700'
                                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
                                }`}
                        >
                            {tab.icon}
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-hidden">
                {activeTab === 'tasks' && <ProjectTasks project={project} />}
                {activeTab === 'calendar' && <ProjectCalendar project={project} />}
                {activeTab === 'files' && <ProjectFiles project={project} />}
                {activeTab === 'chat' && (
                    <div className="flex h-full">
                        {/* Chat Area (65%) */}
                        <div className="w-[65%] border-r border-slate-200">
                            <ProjectChat project={project} />
                        </div>
                        {/* Work AI Area (35%) */}
                        <div className="w-[35%] bg-white">
                            <WorkAI />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProjectDetail;
