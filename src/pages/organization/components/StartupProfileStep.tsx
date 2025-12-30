import React, { useState } from 'react';
import { Upload, X, Loader2, CheckCircle, ChevronRight, ChevronDown, CheckCircle2, ChevronUp } from 'lucide-react';

interface StartupProfileStepProps {
    title: string;
    description: string;
    isActive: boolean;
    isCompleted: boolean;
    onToggle: () => void;
    fileTypes: string[];
    onFileUpload: (files: File[]) => void;
    uploadedFiles: File[];
    isAnalyzing: boolean;
    analysisProgress: number;
    children: React.ReactNode;
}

export const StartupProfileStep: React.FC<StartupProfileStepProps> = ({
    title,
    description,
    isActive,
    isCompleted,
    onToggle,
    fileTypes,
    onFileUpload,
    uploadedFiles,
    isAnalyzing,
    analysisProgress,
    children
}) => {
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            onFileUpload(Array.from(e.target.files));
        }
    };

    return (
        <div className={`border rounded-xl transition-all duration-300 ${isActive ? 'border-primary-200 bg-white ring-4 ring-primary-50/50 shadow-sm' : 'border-slate-200 bg-slate-50'}`}>
            <button
                onClick={onToggle}
                className="w-full flex items-center justify-between p-6 text-left"
            >
                <div className="flex items-center gap-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${isCompleted ? 'bg-green-100 text-green-600' : isActive ? 'bg-primary-100 text-primary-600' : 'bg-slate-200 text-slate-500'}`}>
                        {isCompleted ? <CheckCircle2 size={18} /> : <span>{isCompleted ? '✓' : ''}</span>}
                    </div>
                    <div>
                        <h3 className={`text-lg font-bold ${isActive || isCompleted ? 'text-slate-900' : 'text-slate-500'}`}>
                            {title}
                        </h3>
                        {isActive && <p className="text-sm text-slate-500 mt-1">{description}</p>}
                    </div>
                </div>
                {isActive ? <ChevronUp className="text-slate-400" /> : <ChevronDown className="text-slate-400" />}
            </button>

            {isActive && (
                <div className="px-6 pb-8 animate-fade-in-down">
                    {/* File Upload Area */}
                    <div className="mb-8">
                        <div className="border-2 border-dashed border-slate-200 rounded-xl p-8 text-center hover:border-primary-400 hover:bg-primary-50/30 transition-all group relative">
                            <input
                                type="file"
                                multiple
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                onChange={handleFileChange}
                            />
                            <div className="w-12 h-12 bg-indigo-50 text-primary-500 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                                <Upload size={20} />
                            </div>
                            <p className="text-sm font-medium text-slate-700">
                                관련 문서 업로드
                                <span className="block text-xs font-normal text-slate-400 mt-1">
                                    {fileTypes.join(', ')} 형식 지원 (최대 50MB)
                                </span>
                            </p>
                        </div>

                        {/* Uploaded Files List */}
                        {uploadedFiles.length > 0 && (
                            <div className="mt-4 space-y-2">
                                {uploadedFiles.map((file, idx) => (
                                    <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 bg-white rounded flex items-center justify-center border border-slate-200 text-red-500 font-bold text-[10px]">
                                                PDF
                                            </div>
                                            <span className="text-sm font-medium text-slate-700">{file.name}</span>
                                        </div>
                                        <button className="text-slate-400 hover:text-red-500">
                                            <X size={16} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Analysis Progress */}
                        {isAnalyzing && (
                            <div className="mt-4 p-4 bg-primary-50 rounded-xl border border-primary-100 flex items-center gap-4">
                                <Loader2 className="animate-spin text-primary-600" size={20} />
                                <div className="flex-1">
                                    <div className="flex justify-between text-xs font-medium text-primary-700 mb-1">
                                        <span>AI 문서 분석 중...</span>
                                        <span>{analysisProgress}%</span>
                                    </div>
                                    <div className="h-1.5 bg-primary-200/50 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-primary-600 rounded-full transition-all duration-300"
                                            style={{ width: `${analysisProgress}%` }}
                                        ></div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="border-t border-slate-100 pt-8">
                        {children}
                    </div>
                </div>
            )}
        </div>
    );
};
