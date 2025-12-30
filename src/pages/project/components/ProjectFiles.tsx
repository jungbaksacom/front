import { useState } from 'react';
import { type Project, MOCK_FILES } from '../projectData';
import { Search, FileText, Download, Upload, Filter } from 'lucide-react';

interface Props {
    project: Project;
}

const ProjectFiles = ({ project }: Props) => {
    const files = MOCK_FILES.filter(f => f.projectId === project.id);
    const [searchTerm, setSearchTerm] = useState('');

    const filteredFiles = files.filter(f => f.name.toLowerCase().includes(searchTerm.toLowerCase()));

    return (
        <div className="h-full p-6 flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold text-slate-900">파일 보관함</h2>
                <div className="flex gap-2">
                    <button className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors text-sm font-medium">
                        <Filter size={16} /> 필터
                    </button>
                    <button className="flex items-center gap-2 px-3 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors text-sm font-medium">
                        <Upload size={16} /> 파일 업로드
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex-1 flex flex-col">
                <div className="p-4 border-b border-slate-200">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="파일명 검색..."
                            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                <div className="overflow-y-auto flex-1">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 text-slate-500 font-medium">
                            <tr>
                                <th className="px-6 py-3">파일명</th>
                                <th className="px-6 py-3">용량</th>
                                <th className="px-6 py-3">등록자</th>
                                <th className="px-6 py-3">등록일</th>
                                <th className="px-6 py-3 text-right">관리</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {filteredFiles.map(file => (
                                <tr key={file.id} className="hover:bg-slate-50/50">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 bg-blue-50 text-blue-600 rounded flex items-center justify-center">
                                                <FileText size={18} />
                                            </div>
                                            <span className="font-medium text-slate-900">{file.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-slate-500">{file.size}</td>
                                    <td className="px-6 py-4 text-slate-500">{file.uploadedBy}</td>
                                    <td className="px-6 py-4 text-slate-500">{file.uploadDate}</td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors">
                                            <Download size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {filteredFiles.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="px-6 py-10 text-center text-slate-500">
                                        등록된 파일이 없습니다.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ProjectFiles;
