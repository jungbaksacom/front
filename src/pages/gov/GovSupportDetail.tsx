import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Share2, Printer, Calendar, Building2, Phone, Download, FileText } from 'lucide-react';
import { MOCK_GOV_PROJECTS } from './govSupportData';

const GovSupportDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const project = MOCK_GOV_PROJECTS.find(p => p.id === id);

    if (!project) {
        return <div className="pt-32 text-center text-slate-500">해당 공고를 찾을 수 없습니다.</div>;
    }

    return (
        <div className="min-h-screen bg-slate-50 pt-20 pb-12">
            <div className="container mx-auto px-4 md:px-6 max-w-5xl">
                {/* Back Link */}
                <button
                    onClick={() => navigate('/gov-support')}
                    className="flex items-center gap-2 text-slate-500 hover:text-slate-900 mb-6 transition-colors"
                >
                    <ChevronLeft size={20} />
                    <span>목록으로 돌아가기</span>
                </button>

                {/* Detail Card */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                    {/* Header */}
                    <div className="p-8 border-b border-slate-200">
                        <div className="flex items-start justify-between gap-4 mb-4">
                            <h1 className="text-2xl font-bold text-slate-900 leading-tight">
                                {project.title}
                            </h1>
                            <div className="flex items-center gap-2 shrink-0">
                                <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg" title="공유">
                                    <Share2 size={20} />
                                </button>
                                <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg" title="인쇄">
                                    <Printer size={20} />
                                </button>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-slate-500">
                            <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${project.status === '접수중' ? 'bg-blue-100 text-blue-700' :
                                    project.status === '접수마감' ? 'bg-slate-100 text-slate-600' :
                                        'bg-amber-100 text-amber-700'
                                }`}>
                                {project.status}
                            </span>
                            <span>등록일: {project.datePosted}</span>
                            <span>조회수: {project.views.toLocaleString()}</span>
                        </div>
                    </div>

                    {/* Metadata Table */}
                    <div className="p-8 bg-slate-50/50 border-b border-slate-200">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12">
                            <div className="flex flex-col gap-1">
                                <span className="text-sm font-semibold text-slate-500">소관부처·지자체</span>
                                <span className="text-slate-900 font-medium">{project.department}</span>
                            </div>
                            <div className="flex flex-col gap-1">
                                <span className="text-sm font-semibold text-slate-500">사업수행기관</span>
                                <span className="text-slate-900 font-medium">{project.agency}</span>
                            </div>
                            <div className="flex flex-col gap-1 md:col-span-2">
                                <span className="text-sm font-semibold text-slate-500">신청기간</span>
                                <div className="flex items-center gap-2 text-slate-900 font-medium">
                                    <Calendar size={16} className="text-slate-400" />
                                    {project.period}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Content Body */}
                    <div className="p-8 space-y-8">
                        {/* Overview */}
                        <section>
                            <h2 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
                                <FileText className="text-primary-600" size={20} />
                                사업개요
                            </h2>
                            <div className="bg-white p-4 rounded-xl border border-slate-100 text-slate-700 leading-relaxed whitespace-pre-wrap">
                                {project.overview}
                            </div>
                        </section>

                        {/* Target & Support */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <section>
                                <h2 className="text-lg font-bold text-slate-900 mb-3">지원대상</h2>
                                <div className="bg-slate-50 p-4 rounded-xl text-slate-700 leading-relaxed">
                                    {project.target}
                                </div>
                            </section>
                            <section>
                                <h2 className="text-lg font-bold text-slate-900 mb-3">지원내용</h2>
                                <div className="bg-slate-50 p-4 rounded-xl text-slate-700 leading-relaxed">
                                    {project.supportDetails}
                                </div>
                            </section>
                        </div>

                        {/* Method & Inquiry */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <section>
                                <h2 className="text-lg font-bold text-slate-900 mb-3">신청방법</h2>
                                <div className="bg-slate-50 p-4 rounded-xl text-slate-700 font-medium">
                                    {project.applicationMethod}
                                </div>
                            </section>
                            <section>
                                <h2 className="text-lg font-bold text-slate-900 mb-3">문의처</h2>
                                <div className="bg-slate-50 p-4 rounded-xl text-slate-700 font-medium flex items-center gap-2">
                                    <Phone size={16} className="text-slate-400" />
                                    {project.inquiry}
                                </div>
                            </section>
                        </div>

                        {/* Attachments */}
                        <section className="pt-8 border-t border-slate-100">
                            <h2 className="text-lg font-bold text-slate-900 mb-3">첨부파일 ({project.attachments.length})</h2>
                            <div className="space-y-2">
                                {project.attachments.length > 0 ? (
                                    project.attachments.map((file, index) => (
                                        <div key={index} className="flex items-center justify-between p-4 bg-slate-50 border border-slate-200 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer group">
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 bg-white rounded-lg border border-slate-200 text-primary-600">
                                                    <FileText size={20} />
                                                </div>
                                                <div>
                                                    <div className="font-medium text-slate-900 group-hover:text-primary-700 transition-colors">{file.name}</div>
                                                    <div className="text-xs text-slate-500">{file.size}</div>
                                                </div>
                                            </div>
                                            <button className="p-2 text-slate-400 hover:text-primary-600 transition-colors">
                                                <Download size={20} />
                                            </button>
                                        </div>
                                    ))
                                ) : (
                                    <div className="text-slate-400 text-sm p-4 bg-slate-50 rounded-xl">첨부된 파일이 없습니다.</div>
                                )}
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GovSupportDetail;
