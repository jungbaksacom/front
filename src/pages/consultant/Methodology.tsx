import React from 'react';
import { Upload, FileText, CheckCircle, Lock } from 'lucide-react';

const Methodology = () => {
    return (
        <div className="pt-24 pb-20 container mx-auto px-4 max-w-5xl">
            <h1 className="text-2xl font-bold text-slate-900 mb-2">방법론 & Best Practice 등록</h1>
            <p className="text-slate-600 mb-8">나만의 컨설팅 노하우를 자산화하고 AI를 통해 수익을 창출하세요.</p>

            <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-6">
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                        <h2 className="text-lg font-bold text-slate-900 mb-6">새 방법론 등록</h2>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">방법론 제목</label>
                                <input type="text" className="w-full px-4 py-2 border border-slate-200 rounded-lg" placeholder="예: 초기 스타트업을 위한 PMF 검증 프레임워크" />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">설명</label>
                                <textarea className="w-full h-32 px-4 py-2 border border-slate-200 rounded-lg resize-none" placeholder="이 방법론의 목적과 기대효과를 설명해주세요." />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">파일 업로드 (템플릿, 가이드)</label>
                                <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:bg-slate-50 transition-colors cursor-pointer">
                                    <Upload className="mx-auto text-slate-400 mb-2" size={24} />
                                    <p className="text-sm text-slate-600">파일을 드래그하거나 클릭하여 선택</p>
                                    <p className="text-xs text-slate-400 mt-1">PPTX, PDF, XLSX 지원</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 pt-6 border-t border-slate-100 flex justify-end gap-3">
                            <button className="px-5 py-2.5 text-slate-600 hover:bg-slate-100 rounded-xl font-medium">임시 저장</button>
                            <button className="px-5 py-2.5 bg-primary-600 text-white rounded-xl font-medium hover:bg-primary-700">등록 심사 요청</button>
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="bg-slate-900 text-white p-6 rounded-2xl">
                        <h3 className="font-bold mb-4 flex items-center gap-2">
                            <Lock size={16} /> 자산 보호 및 수익화
                        </h3>
                        <p className="text-sm text-slate-400 mb-4 leading-relaxed">
                            등록된 방법론은 블록체인 기반으로 저작권이 보호되며,
                            다른 기업이나 컨설턴트가 사용할 경우 로열티가 발생합니다.
                        </p>
                        <div className="bg-slate-800 rounded-lg p-4">
                            <div className="flex justify-between items-center text-sm mb-1">
                                <span className="text-slate-400">예상 수익 분배율</span>
                                <span className="font-bold text-green-400">70%</span>
                            </div>
                            <div className="w-full bg-slate-700 h-1.5 rounded-full">
                                <div className="bg-green-400 h-1.5 rounded-full" style={{ width: '70%' }}></div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                        <h3 className="font-bold text-slate-900 mb-4">등록 현황</h3>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
                                <CheckCircle size={16} className="text-green-500 mt-0.5" />
                                <div>
                                    <p className="text-sm font-bold text-slate-900">시장 조사 템플릿 v1</p>
                                    <p className="text-xs text-slate-500">2024.11.20 승인됨 • 다운로드 42회</p>
                                </div>
                            </li>
                            <li className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg opacity-60">
                                <div className="w-4 h-4 rounded-full border-2 border-slate-300 mt-0.5"></div>
                                <div>
                                    <p className="text-sm font-bold text-slate-900">재무 모델링 툴킷</p>
                                    <p className="text-xs text-slate-500">심사 진행 중</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Methodology;
