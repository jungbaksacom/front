import React, { useState } from 'react';
import { Building2, Save, Wand2 } from 'lucide-react';

const CorpInfo = () => {
    const [isAutoFilling, setIsAutoFilling] = useState(false);
    const [corpData, setCorpData] = useState({
        name: '앤티그라비티',
        bizNum: '123-45-67890',
        ceo: '홍길동',
        address: '서울 강남구 테헤란로 123',
        sector: 'IT / 소프트웨어',
        foundedDate: '2024-01-01',
        description: ''
    });

    const handleAutoFill = () => {
        setIsAutoFilling(true);
        // Simulate LLM delay
        setTimeout(() => {
            setCorpData(prev => ({
                ...prev,
                description: '앤티그라비티는 AI 기술을 활용하여 스타트업의 성장을 돕는 혁신적인 플랫폼 기업입니다. 주요 서비스로는 자동화된 사업계획서 작성, 투자사 매칭, 그리고 법률/세무 자문 자동화가 있습니다.'
            }));
            setIsAutoFilling(false);
        }, 1500);
    };

    return (
        <div className="pt-24 pb-20 container mx-auto px-4 max-w-5xl">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">기업 정보 관리</h1>
                    <p className="text-slate-600">우리 회사의 기본 정보를 관리하고, AI에게 학습시킵니다.</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
                    <Save size={18} /> 저장하기
                </button>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {/* Basic Info */}
                <div className="md:col-span-2 space-y-6">
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                        <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                            <Building2 size={20} className="text-slate-400" /> 기본 정보
                        </h2>

                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">기업명</label>
                                <input type="text" value={corpData.name} onChange={e => setCorpData({ ...corpData, name: e.target.value })} className="w-full px-4 py-2 border border-slate-200 rounded-lg" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">사업자번호</label>
                                <input type="text" value={corpData.bizNum} onChange={e => setCorpData({ ...corpData, bizNum: e.target.value })} className="w-full px-4 py-2 border border-slate-200 rounded-lg" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">대표자</label>
                                <input type="text" value={corpData.ceo} onChange={e => setCorpData({ ...corpData, ceo: e.target.value })} className="w-full px-4 py-2 border border-slate-200 rounded-lg" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">설립일</label>
                                <input type="date" value={corpData.foundedDate} onChange={e => setCorpData({ ...corpData, foundedDate: e.target.value })} className="w-full px-4 py-2 border border-slate-200 rounded-lg" />
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-slate-700 mb-1">주소</label>
                                <input type="text" value={corpData.address} onChange={e => setCorpData({ ...corpData, address: e.target.value })} className="w-full px-4 py-2 border border-slate-200 rounded-lg" />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-lg font-bold text-slate-900">기업 소개 (IR용)</h2>
                            <button
                                onClick={handleAutoFill}
                                disabled={isAutoFilling}
                                className="text-sm flex items-center gap-1 text-primary-600 hover:bg-primary-50 px-3 py-1.5 rounded-lg transition-colors"
                            >
                                <Wand2 size={16} className={isAutoFilling ? "animate-spin" : ""} />
                                {isAutoFilling ? 'AI 작성 중...' : 'AI 자동 완성'}
                            </button>
                        </div>
                        <textarea
                            value={corpData.description}
                            onChange={e => setCorpData({ ...corpData, description: e.target.value })}
                            className="w-full h-40 px-4 py-3 border border-slate-200 rounded-lg resize-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                            placeholder="우리 회사의 비전, 미션, 주요 아이템에 대해 설명해주세요."
                        />
                        <p className="text-xs text-slate-400 mt-2 text-right">
                            * 이 정보는 향후 사업계획서 및 IR 자료 생성 시 기초 데이터로 활용됩니다.
                        </p>
                    </div>
                </div>

                {/* Status & Modules */}
                <div className="space-y-6">
                    <div className="bg-slate-900 text-white p-6 rounded-2xl">
                        <h3 className="font-bold mb-2">데이터 완성도</h3>
                        <div className="w-full bg-slate-700 rounded-full h-2 mb-4">
                            <div className="bg-green-400 h-2 rounded-full" style={{ width: '45%' }}></div>
                        </div>
                        <p className="text-sm text-slate-400 mb-6">45% 완료됨</p>

                        <ul className="space-y-2 text-sm">
                            <li className="flex items-center gap-2 text-green-400">✓ 기본 정보 입력</li>
                            <li className="flex items-center gap-2 text-slate-500">○ 재무 정보 연동</li>
                            <li className="flex items-center gap-2 text-slate-500">○ 팀원 정보 등록</li>
                            <li className="flex items-center gap-2 text-slate-500">○ 특허/지재권 등록</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CorpInfo;
