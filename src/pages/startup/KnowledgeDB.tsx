import React, { useState } from 'react';
import { Upload, FileText, Trash2, Check, Search } from 'lucide-react';

const KnowledgeDB = () => {
    const [files, setFiles] = useState([
        { id: 1, name: '2024년_사업계획서_초안.pdf', size: '2.4 MB', status: '학습 완료', date: '2024.12.01' },
        { id: 2, name: '회사소개서_v2.0.pptx', size: '5.1 MB', status: '처리 중...', date: '2024.12.10' },
    ]);

    const handleUpload = () => {
        // Mock upload
        const newFile = { id: Date.now(), name: '신규_업로드_파일.docx', size: '1.2 MB', status: '대기 중', date: '2024.12.12' };
        setFiles([newFile, ...files]);
    };

    return (
        <div className="pt-24 pb-20 container mx-auto px-4 max-w-5xl">
            <h1 className="text-2xl font-bold text-slate-900 mb-2">지식 베이스(Knowledge DB)</h1>
            <p className="text-slate-600 mb-8">우리 회사의 문서를 업로드하면 AI가 이를 학습하여 맞춤형 답변을 제공합니다.</p>

            <div className="grid md:grid-cols-3 gap-8">
                {/* Upload Area */}
                <div className="md:col-span-1">
                    <div
                        onClick={handleUpload}
                        className="border-2 border-dashed border-slate-300 rounded-2xl h-64 flex flex-col items-center justify-center text-center p-6 cursor-pointer hover:border-primary-500 hover:bg-primary-50 transition-all group"
                    >
                        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 group-hover:text-primary-600 mb-4 transition-colors">
                            <Upload size={32} />
                        </div>
                        <h3 className="font-bold text-slate-700 mb-2">파일 업로드</h3>
                        <p className="text-xs text-slate-500 mb-4">
                            여기로 파일을 드래그하거나<br />클릭하여 선택하세요.
                        </p>
                        <span className="text-[10px] text-slate-400">PDF, HWP, DOCX, PPTX (최대 50MB)</span>
                    </div>
                </div>

                {/* File List */}
                <div className="md:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
                        <span className="font-bold text-slate-700">업로드된 파일 ({files.length})</span>
                        <div className="relative">
                            <Search className="absolute left-2 top-2 text-slate-400" size={16} />
                            <input type="text" placeholder="파일 검색" className="pl-8 pr-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-primary-500" />
                        </div>
                    </div>
                    <ul className="divide-y divide-slate-100">
                        {files.map(file => (
                            <li key={file.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
                                        <FileText size={20} />
                                    </div>
                                    <div>
                                        <p className="font-medium text-slate-900 text-sm">{file.name}</p>
                                        <p className="text-xs text-slate-500">{file.size} • {file.date}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className={`text-xs px-2 py-1 rounded-full ${file.status === '학습 완료' ? 'bg-green-100 text-green-700' :
                                            file.status === '처리 중...' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-600'
                                        }`}>
                                        {file.status}
                                    </span>
                                    <button className="text-slate-400 hover:text-red-500">
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default KnowledgeDB;
