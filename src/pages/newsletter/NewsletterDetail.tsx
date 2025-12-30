import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Share2, Calendar, ExternalLink, Bookmark } from 'lucide-react';
import { MOCK_NEWSLETTERS } from './newsletterData';

const NewsletterDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const issue = MOCK_NEWSLETTERS.find(n => n.id === id);

    if (!issue) {
        return <div className="pt-32 text-center text-slate-500">해당 뉴스레터를 찾을 수 없습니다.</div>;
    }

    return (
        <div className="min-h-screen bg-slate-50 pt-20 pb-12">
            <div className="container mx-auto px-4 md:px-6 max-w-4xl">
                {/* Back Link */}
                <button
                    onClick={() => navigate('/newsletters')}
                    className="flex items-center gap-2 text-slate-500 hover:text-slate-900 mb-6 transition-colors"
                >
                    <ChevronLeft size={20} />
                    <span>목록으로 돌아가기</span>
                </button>

                {/* Header Card */}
                <div className="bg-white rounded-t-2xl shadow-sm border border-slate-200 border-b-0 p-8">
                    <div className="flex items-start justify-between gap-4 mb-4">
                        <div>
                            <div className="inline-block px-3 py-1 bg-primary-50 text-primary-700 font-medium text-sm rounded-full mb-3">
                                맞춤 뉴스레터
                            </div>
                            <h1 className="text-3xl font-bold text-slate-900 leading-tight">
                                {issue.title}
                            </h1>
                        </div>
                        <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg">
                            <Share2 size={20} />
                        </button>
                    </div>
                    <div className="flex items-center gap-2 text-slate-500 text-sm">
                        <Calendar size={16} />
                        <span>발행일: {issue.dateGenerated}</span>
                        <span className="mx-2">•</span>
                        <span>총 {issue.items.length}건의 기사</span>
                    </div>
                </div>

                {/* Content List - Google Alerts Style */}
                <div className="bg-white rounded-b-2xl shadow-sm border border-slate-200 p-8 pt-0 space-y-8">
                    <div className="h-px bg-slate-100 mb-8" />

                    {issue.items.map(item => (
                        <div key={item.id} className="group">
                            <a href={item.url} className="block group-hover:bg-slate-50 -mx-4 p-4 rounded-xl transition-colors">
                                <h3 className="text-xl font-bold text-blue-700 hover:underline mb-2 leading-relaxed">
                                    {item.title}
                                </h3>
                                <div
                                    className="text-slate-600 mb-3 leading-relaxed text-sm"
                                    dangerouslySetInnerHTML={{ __html: item.snippet }}
                                />
                                <div className="flex items-center gap-3 text-xs text-slate-500">
                                    <span className="font-semibold text-slate-700">{item.source}</span>
                                    <span>•</span>
                                    <span>{item.date}</span>
                                    <div className="flex-1" />
                                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button className="flex items-center gap-1 hover:text-blue-600">
                                            <Bookmark size={14} />
                                            저장
                                        </button>
                                        <button className="flex items-center gap-1 hover:text-blue-600">
                                            <Share2 size={14} />
                                            공유
                                        </button>
                                    </div>
                                </div>
                            </a>
                        </div>
                    ))}

                    <div className="bg-slate-50 p-6 rounded-xl text-center">
                        <p className="text-slate-600 text-sm mb-4">더 많은 뉴스를 보시겠습니까?</p>
                        <button className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 font-medium rounded-lg hover:bg-slate-100 hover:border-slate-300 transition-all shadow-sm">
                            전체 결과 보기
                        </button>
                    </div>

                    <div className="text-center pt-8 border-t border-slate-100">
                        <p className="text-xs text-slate-400">
                            본 뉴스레터는 사용자가 설정한 키워드에 기반하여 자동으로 생성되었습니다.<br />
                            © 2025 C-Platform. All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NewsletterDetail;
