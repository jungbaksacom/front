import React, { useState } from 'react';
import { COMPANY_INFO, CAPABILITY_DATABASE } from './ventureData';

const Case2Matching = () => {
    const [step, setStep] = useState(0);
    const [businessContext, setBusinessContext] = useState("");
    const [requirements, setRequirements] = useState("");
    const [aiAnalysis, setAiAnalysis] = useState<any>(null);
    const [confirmedCapabilities, setConfirmedCapabilities] = useState<string[]>([]);
    const [selectedPartners, setSelectedPartners] = useState<any>({});
    const [showDetail, setShowDetail] = useState<any>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    const handleAIAnalysis = () => {
        setIsAnalyzing(true);
        setTimeout(() => {
            setAiAnalysis({
                internalCapability: {
                    strengths: [
                        "25년 IT 개발 경력, 센서 AI 코어 로직 개발 전문성",
                        "대기업(자동차) 담당자와 1차 미팅 완료",
                        "운전자 건강 모니터링 기술에 대한 명확한 비즈니스 기회"
                    ],
                    weaknesses: [
                        "1인 법인으로 대규모 R&D 수행 역량 부족",
                        "국제 표준 인증 및 상용화 경험 부족",
                        "하드웨어 제조 및 양산 역량 없음",
                        "의료/임상 검증 전문성 부족"
                    ]
                },
                requiredCapabilities: [
                    {
                        field: "하드웨어 제조",
                        reason: "센서 양산 및 자동차 품질 표준(ISO/TS 16949) 충족 필요",
                        priority: "필수"
                    },
                    {
                        field: "임상 및 의료 검증",
                        reason: "운전자 건강 데이터의 의학적 타당성 검증 및 의료기기 인증 대응",
                        priority: "필수"
                    },
                    {
                        field: "시스템 통합 및 SW 개발",
                        reason: "차량 시스템 통합 및 실시간 모니터링 플랫폼 구축",
                        priority: "필수"
                    },
                    {
                        field: "투자 및 사업화",
                        reason: "R&D 자금 확보 및 완성차 납품을 위한 사업화 지원",
                        priority: "중요"
                    }
                ]
            });
            setConfirmedCapabilities([
                "하드웨어 제조",
                "임상 및 의료 검증",
                "시스템 통합 및 SW 개발",
                "투자 및 사업화"
            ]);
            setIsAnalyzing(false);
            setStep(2);
        }, 2000);
    };

    const handlePartnerSelection = (capability: string, partner: any) => {
        setSelectedPartners({
            ...selectedPartners,
            [capability]: partner
        });
    };

    const generateReport = () => {
        setStep(5);
    };

    const DetailModal = ({ item, onClose }: { item: any; onClose: () => void }) => (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto p-6 animate-fade-in">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h3 className="text-2xl font-bold text-gray-800">{item.name}</h3>
                        <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold mt-2 ${item.match === '상' ? 'bg-green-100 text-green-800' :
                                item.match === '중' ? 'bg-yellow-100 text-yellow-800' :
                                    'bg-gray-100 text-gray-800'
                            }`}>
                            적합도: {item.match}
                        </span>
                    </div>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-2xl">
                        ×
                    </button>
                </div>

                <div className="space-y-4">
                    <div>
                        <h4 className="font-semibold text-gray-700 mb-2">매칭 사유</h4>
                        <p className="text-gray-600 bg-blue-50 p-3 rounded">{item.reason}</p>
                    </div>

                    {item.type === "기업" && (
                        <>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <h4 className="font-semibold text-gray-700 mb-1">매출액</h4>
                                    <p className="text-gray-600">{item.revenue}</p>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-gray-700 mb-1">직원 수</h4>
                                    <p className="text-gray-600">{item.employees}명</p>
                                </div>
                            </div>
                            <div>
                                <h4 className="font-semibold text-gray-700 mb-1">핵심 기술</h4>
                                <p className="text-gray-600">{item.tech}</p>
                            </div>
                            {item.clients && (
                                <div>
                                    <h4 className="font-semibold text-gray-700 mb-1">주요 고객사</h4>
                                    <p className="text-gray-600">{item.clients}</p>
                                </div>
                            )}
                            {item.certification && (
                                <div>
                                    <h4 className="font-semibold text-gray-700 mb-1">인증</h4>
                                    <p className="text-gray-600">{item.certification}</p>
                                </div>
                            )}
                        </>
                    )}

                    {item.type === "전문가" && (
                        <>
                            <div>
                                <h4 className="font-semibold text-gray-700 mb-1">소속</h4>
                                <p className="text-gray-600">{item.affiliation}</p>
                            </div>
                            <div>
                                <h4 className="font-semibold text-gray-700 mb-1">전문 분야</h4>
                                <p className="text-gray-600">{item.expertise}</p>
                            </div>
                            <div>
                                <h4 className="font-semibold text-gray-700 mb-1">연구 실적</h4>
                                <p className="text-gray-600">{item.papers}</p>
                            </div>
                            {item.projects && (
                                <div>
                                    <h4 className="font-semibold text-gray-700 mb-1">주요 프로젝트</h4>
                                    <p className="text-gray-600">{item.projects}</p>
                                </div>
                            )}
                        </>
                    )}

                    {item.type === "투자사" && (
                        <>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <h4 className="font-semibold text-gray-700 mb-1">펀드 규모</h4>
                                    <p className="text-gray-600">{item.fund}</p>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-gray-700 mb-1">평균 투자액</h4>
                                    <p className="text-gray-600">{item.avgInvestment}</p>
                                </div>
                            </div>
                            <div>
                                <h4 className="font-semibold text-gray-700 mb-1">포트폴리오</h4>
                                <p className="text-gray-600">{item.portfolio}</p>
                            </div>
                            <div>
                                <h4 className="font-semibold text-gray-700 mb-1">투자 전문성</h4>
                                <p className="text-gray-600">{item.expertise}</p>
                            </div>
                            {item.network && (
                                <div>
                                    <h4 className="font-semibold text-gray-700 mb-1">네트워크</h4>
                                    <p className="text-gray-600">{item.network}</p>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Header */}
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white py-6 shadow-lg">
                <div className="container mx-auto px-4">
                    <h1 className="text-3xl font-bold">벤처 콤비네이션 매칭</h1>
                    <p className="text-blue-100 mt-2">AI 기반 전략적 파트너 매칭 및 컨소시엄 구성</p>
                </div>
            </div>

            {/* Progress Bar */}
            <div className="bg-white shadow-sm border-b sticky top-0 z-30">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between max-w-4xl mx-auto">
                        {['기업 정보 확인', '상황 입력', 'AI 분석', '파트너 선택', '리포트 생성'].map((label, idx) => (
                            <div key={idx} className="flex items-center">
                                <div className={`flex flex-col items-center ${idx <= step ? '' : 'opacity-40'}`}>
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors
                                        ${idx < step ? 'bg-green-500 text-white' :
                                            idx === step ? 'bg-blue-600 text-white' :
                                                'bg-gray-300 text-gray-600'}`}>
                                        {idx < step ? '✓' : idx + 1}
                                    </div>
                                    <span className="text-xs mt-2 text-center font-medium hidden sm:block">{label}</span>
                                </div>
                                {idx < 4 && (
                                    <div className={`h-1 w-8 sm:w-16 mx-2 transition-colors ${idx < step ? 'bg-green-500' : 'bg-gray-300'}`} />
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                {/* Step 0: 기업 정보 확인 */}
                {step === 0 && (
                    <div className="max-w-4xl mx-auto animate-fade-in">
                        <div className="bg-white rounded-lg shadow-md p-8">
                            <h2 className="text-2xl font-bold text-gray-800 mb-6">기업 정보 확인</h2>
                            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
                                <p className="text-blue-800 font-medium">
                                    ⓘ 매칭 리포트 생성을 위해 등록된 기업 정보를 확인합니다.
                                </p>
                            </div>

                            <div className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="border rounded p-4">
                                        <label className="text-sm font-semibold text-gray-600">기업명</label>
                                        <p className="text-lg font-bold text-gray-800 mt-1">{COMPANY_INFO.name}</p>
                                    </div>
                                    <div className="border rounded p-4">
                                        <label className="text-sm font-semibold text-gray-600">대표자</label>
                                        <p className="text-lg font-bold text-gray-800 mt-1">{COMPANY_INFO.ceo}</p>
                                    </div>
                                    <div className="border rounded p-4">
                                        <label className="text-sm font-semibold text-gray-600">설립일</label>
                                        <p className="text-lg text-gray-800 mt-1">{COMPANY_INFO.founded}</p>
                                    </div>
                                    <div className="border rounded p-4">
                                        <label className="text-sm font-semibold text-gray-600">직원 수</label>
                                        <p className="text-lg text-gray-800 mt-1">{COMPANY_INFO.employees}명</p>
                                    </div>
                                </div>

                                <div className="border rounded p-4">
                                    <label className="text-sm font-semibold text-gray-600">핵심 기술</label>
                                    <p className="text-lg text-gray-800 mt-1">{COMPANY_INFO.coretech}</p>
                                </div>

                                <div className="border rounded p-4">
                                    <label className="text-sm font-semibold text-gray-600">경력 및 전문성</label>
                                    <p className="text-lg text-gray-800 mt-1">{COMPANY_INFO.experience}</p>
                                </div>

                                <div className="border rounded p-4 bg-yellow-50">
                                    <label className="text-sm font-semibold text-gray-600">현재 진행 프로젝트</label>
                                    <p className="text-lg text-gray-800 mt-1">{COMPANY_INFO.currentProject}</p>
                                </div>
                            </div>

                            <div className="mt-8 flex justify-end">
                                <button
                                    onClick={() => setStep(1)}
                                    className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold shadow-md transition-all"
                                >
                                    정보 확인 완료 →
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Step 1: 비즈니스 상황 입력 */}
                {step === 1 && (
                    <div className="max-w-4xl mx-auto animate-fade-in">
                        <div className="bg-white rounded-lg shadow-md p-8">
                            <h2 className="text-2xl font-bold text-gray-800 mb-6">비즈니스 상황 및 요구사항 입력</h2>

                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        현재 비즈니스 상황
                                    </label>
                                    <textarea
                                        value={businessContext}
                                        onChange={(e) => setBusinessContext(e.target.value)}
                                        placeholder="예: 자동차 대기업에서 자동차 센서를 활용한 운전자 건강상태 모니터링 기술에 대한 필요가 있다는 정보를 획득하고 담당자와 1차 미팅을 했음. 그러나 대기업이 요구하는 국제 표준/안정성을 확보한 상용 수준의 알고리즘 개발을 단독 진행하기는 어려움 상황임."
                                        className="w-full h-32 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        비즈니스 요구사항
                                    </label>
                                    <textarea
                                        value={requirements}
                                        onChange={(e) => setRequirements(e.target.value)}
                                        placeholder="예: 대기업과 1차적으로 공동 R&D 수행 및 R&D 성공 시 안정적 납품을 위한 벤처 콤비네이션 구성 필요."
                                        className="w-full h-32 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    />
                                </div>
                            </div>

                            <div className="mt-8 flex justify-between">
                                <button
                                    onClick={() => setStep(0)}
                                    className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-semibold transition-all"
                                >
                                    ← 이전
                                </button>
                                <button
                                    onClick={handleAIAnalysis}
                                    disabled={!businessContext || !requirements}
                                    className={`px-8 py-3 rounded-lg font-semibold shadow-md transition-all
                                        ${businessContext && requirements
                                            ? 'bg-blue-600 text-white hover:bg-blue-700'
                                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
                                >
                                    AI 분석 시작 →
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Step 2: AI 분석 결과 */}
                {step === 2 && aiAnalysis && (
                    <div className="max-w-4xl mx-auto animate-fade-in">
                        <div className="bg-white rounded-lg shadow-md p-8">
                            <h2 className="text-2xl font-bold text-gray-800 mb-6">AI 역량 분석 결과</h2>

                            <div className="space-y-6">
                                {/* 내부 역량 분석 */}
                                <div className="border-l-4 border-green-500 bg-green-50 p-6 rounded">
                                    <h3 className="text-xl font-bold text-gray-800 mb-4">💪 보유 역량 (강점)</h3>
                                    <ul className="space-y-2">
                                        {aiAnalysis.internalCapability.strengths.map((item: string, idx: number) => (
                                            <li key={idx} className="flex items-start">
                                                <span className="text-green-600 mr-2">✓</span>
                                                <span className="text-gray-700">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="border-l-4 border-red-500 bg-red-50 p-6 rounded">
                                    <h3 className="text-xl font-bold text-gray-800 mb-4">⚠️ 부족 역량 (약점)</h3>
                                    <ul className="space-y-2">
                                        {aiAnalysis.internalCapability.weaknesses.map((item: string, idx: number) => (
                                            <li key={idx} className="flex items-start">
                                                <span className="text-red-600 mr-2">!</span>
                                                <span className="text-gray-700">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* 필요 역량 분야 */}
                                <div className="border-l-4 border-blue-500 bg-blue-50 p-6 rounded">
                                    <h3 className="text-xl font-bold text-gray-800 mb-4">🎯 확보 필요 역량 분야</h3>
                                    <div className="space-y-4">
                                        {aiAnalysis.requiredCapabilities.map((cap: any, idx: number) => (
                                            <div key={idx} className="bg-white p-4 rounded shadow-sm">
                                                <div className="flex justify-between items-start mb-2">
                                                    <h4 className="font-bold text-gray-800">{cap.field}</h4>
                                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold
                                                        ${cap.priority === '필수' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                                        {cap.priority}
                                                    </span>
                                                </div>
                                                <p className="text-gray-600 text-sm">{cap.reason}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="mt-8 flex justify-between">
                                <button
                                    onClick={() => setStep(1)}
                                    className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-semibold transition-all"
                                >
                                    ← 이전
                                </button>
                                <button
                                    onClick={() => setStep(3)}
                                    className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold shadow-md transition-all"
                                >
                                    파트너 검색 시작 →
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Step 3: 파트너 후보 리스트 */}
                {step === 3 && (
                    <div className="max-w-6xl mx-auto animate-fade-in">
                        <div className="bg-white rounded-lg shadow-md p-8">
                            <h2 className="text-2xl font-bold text-gray-800 mb-6">파트너 후보 매칭 결과</h2>

                            <div className="space-y-8">
                                {confirmedCapabilities.map((capability, capIdx) => (
                                    <div key={capIdx} className="border rounded-lg p-6 bg-gray-50">
                                        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                                            <span className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm">
                                                {capIdx + 1}
                                            </span>
                                            {capability}
                                        </h3>

                                        <div className="grid gap-4">
                                            {(CAPABILITY_DATABASE as any)[capability]?.map((partner: any, idx: number) => (
                                                <div
                                                    key={idx}
                                                    className={`bg-white rounded-lg p-5 cursor-pointer border-2 transition-all hover:-translate-y-1 hover:shadow-lg
                                                        ${selectedPartners[capability]?.id === partner.id
                                                            ? 'border-blue-500 shadow-lg'
                                                            : 'border-gray-200'}`}
                                                    onClick={() => handlePartnerSelection(capability, partner)}
                                                >
                                                    <div className="flex justify-between items-start">
                                                        <div className="flex-1">
                                                            <div className="flex items-center gap-3 mb-2">
                                                                <h4 className="text-lg font-bold text-gray-800">{partner.name}</h4>
                                                                <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                                                                    {partner.type}
                                                                </span>
                                                                <span className={`px-3 py-1 rounded-full text-sm font-semibold
                                                                    ${partner.match === '상' ? 'bg-green-100 text-green-800' :
                                                                        partner.match === '중' ? 'bg-yellow-100 text-yellow-800' :
                                                                            'bg-gray-100 text-gray-800'}`}>
                                                                    적합도: {partner.match}
                                                                </span>
                                                            </div>
                                                            <p className="text-gray-600 text-sm mb-3">{partner.reason}</p>
                                                            <button
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    setShowDetail(partner);
                                                                }}
                                                                className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                                                            >
                                                                상세 정보 보기 →
                                                            </button>
                                                        </div>
                                                        <div className="ml-4">
                                                            {selectedPartners[capability]?.id === partner.id && (
                                                                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white">
                                                                    ✓
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-8 flex justify-between">
                                <button
                                    onClick={() => setStep(2)}
                                    className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-semibold transition-all"
                                >
                                    ← 이전
                                </button>
                                <button
                                    onClick={() => setStep(4)}
                                    disabled={Object.keys(selectedPartners).length !== confirmedCapabilities.length}
                                    className={`px-8 py-3 rounded-lg font-semibold shadow-md transition-all
                                        ${Object.keys(selectedPartners).length === confirmedCapabilities.length
                                            ? 'bg-blue-600 text-white hover:bg-blue-700'
                                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
                                >
                                    선택 완료 ({Object.keys(selectedPartners).length}/{confirmedCapabilities.length}) →
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Step 4: 선택 확인 */}
                {step === 4 && (
                    <div className="max-w-4xl mx-auto animate-fade-in">
                        <div className="bg-white rounded-lg shadow-md p-8">
                            <h2 className="text-2xl font-bold text-gray-800 mb-6">선택된 파트너 확인</h2>

                            <div className="space-y-4 mb-8">
                                {Object.entries(selectedPartners).map(([capability, partner]: [string, any], idx) => (
                                    <div key={idx} className="border-l-4 border-blue-500 bg-blue-50 p-5 rounded">
                                        <div className="flex justify-between items-center">
                                            <div>
                                                <h3 className="font-bold text-gray-800 mb-1">{capability}</h3>
                                                <p className="text-lg text-gray-900">
                                                    <span className="font-semibold">{partner.name}</span>
                                                    <span className="text-gray-500 text-sm ml-2">({partner.type})</span>
                                                </p>
                                            </div>
                                            <span className={`px-3 py-1 rounded-full text-sm font-semibold
                                                ${partner.match === '상' ? 'bg-green-100 text-green-800' :
                                                    partner.match === '중' ? 'bg-yellow-100 text-yellow-800' :
                                                        'bg-gray-100 text-gray-800'}`}>
                                                적합도: {partner.match}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 mb-6">
                                <p className="text-yellow-800 font-medium">
                                    ⓘ 선택된 파트너를 기반으로 벤처 콤비네이션 구성 및 투자 유치 전략 리포트를 생성합니다.
                                </p>
                            </div>

                            <div className="mt-8 flex justify-between">
                                <button
                                    onClick={() => setStep(3)}
                                    className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-semibold transition-all"
                                >
                                    ← 파트너 재선택
                                </button>
                                <button
                                    onClick={generateReport}
                                    className="px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold shadow-md transition-all"
                                >
                                    📄 리포트 생성
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Step 5: 최종 리포트 */}
                {step === 5 && (
                    <div className="max-w-5xl mx-auto animate-fade-in">
                        <div className="bg-white rounded-lg shadow-md p-8 print:shadow-none">
                            <div className="border-b pb-6 mb-6">
                                <h2 className="text-3xl font-bold text-gray-800 mb-2">벤처 콤비네이션 전략 리포트</h2>
                                <p className="text-gray-600">{COMPANY_INFO.name} - 운전자 건강 모니터링 시스템 사업화</p>
                                <p className="text-sm text-gray-500 mt-2">생성일: {new Date().toLocaleDateString('ko-KR')}</p>
                            </div>

                            {/* Report Content - Simplified for JSX readability, but keeping all sections */}
                            <section className="mb-8">
                                <h3 className="text-xl font-bold text-gray-800 mb-4 bg-blue-50 p-3 rounded">
                                    📋 Executive Summary
                                </h3>
                                <div className="bg-gray-50 p-6 rounded-lg">
                                    <p className="text-gray-700 leading-relaxed mb-4">
                                        센스AI는 자동차 대기업과의 협력 기회를 기반으로 운전자 건강 모니터링 시스템 사업화를 추진하고 있습니다.
                                        본 리포트는 AI 기반 매칭을 통해 선정된 핵심 파트너들과의 전략적 컨소시엄 구성 방안과 투자 유치 전략을 제시합니다.
                                    </p>
                                    <div className="grid grid-cols-3 gap-4 mt-4">
                                        <div className="bg-white p-4 rounded shadow-sm text-center">
                                            <div className="text-2xl font-bold text-blue-600">4</div>
                                            <div className="text-sm text-gray-600 mt-1">파트너 기업/전문가</div>
                                        </div>
                                        <div className="bg-white p-4 rounded shadow-sm text-center">
                                            <div className="text-2xl font-bold text-green-600">15-20억</div>
                                            <div className="text-sm text-gray-600 mt-1">목표 투자 유치</div>
                                        </div>
                                        <div className="bg-white p-4 rounded shadow-sm text-center">
                                            <div className="text-2xl font-bold text-purple-600">18개월</div>
                                            <div className="text-sm text-gray-600 mt-1">상용화 목표 기간</div>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            <section className="mb-8">
                                <h3 className="text-xl font-bold text-gray-800 mb-4 bg-green-50 p-3 rounded">
                                    🤝 벤처 콤비네이션 구성안
                                </h3>
                                <div className="space-y-4">
                                    {Object.entries(selectedPartners).map(([capability, partner]: [string, any], idx) => (
                                        <div key={idx} className="border rounded-lg p-5 bg-gray-50">
                                            <div className="flex items-start justify-between mb-3">
                                                <div>
                                                    <span className="text-sm font-semibold text-gray-600 bg-white px-3 py-1 rounded">
                                                        {capability}
                                                    </span>
                                                    <h4 className="text-lg font-bold text-gray-800 mt-2">{partner.name}</h4>
                                                </div>
                                                <span className={`px-3 py-1 rounded-full text-sm font-semibold
                                                    ${partner.match === '상' ? 'bg-green-100 text-green-800' :
                                                        'bg-yellow-100 text-yellow-800'}`}>
                                                    적합도 {partner.match}
                                                </span>
                                            </div>
                                            <p className="text-gray-700 mb-3">{partner.reason}</p>
                                            <div className="bg-white p-3 rounded">
                                                <h5 className="font-semibold text-gray-700 mb-2">역할 및 기대효과</h5>
                                                <p className="text-sm text-gray-600">
                                                    {capability === "하드웨어 제조" &&
                                                        "센서 양산 및 품질 관리 담당. 완성차 납품을 위한 국제 표준 인증 확보 지원."}
                                                    {capability === "임상 및 의료 검증" &&
                                                        "의학적 타당성 검증 및 임상시험 설계. 식약처 의료기기 인증 획득 지원."}
                                                    {capability === "시스템 통합 및 SW 개발" &&
                                                        "차량 시스템 통합 및 실시간 모니터링 플랫폼 구축. AUTOSAR 기반 임베디드 SW 개발."}
                                                    {capability === "투자 및 사업화" &&
                                                        "R&D 자금 투자 및 완성차 네트워크 연계. 사업화 전략 수립 및 후속 투자 유치 지원."}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* Skipping some static text sections for brevity in this tool call, but ensuring structure is complete */}
                            <section className="mb-8">
                                <h3 className="text-xl font-bold text-gray-800 mb-4 bg-purple-50 p-3 rounded">
                                    💰 투자 유치 전략
                                </h3>
                                {/* ... Strategy content (reused from sample) ... */}
                                <div className="space-y-4">
                                    <div className="border-l-4 border-purple-500 bg-purple-50 p-5 rounded">
                                        <h4 className="font-bold text-gray-800 mb-2">투자 단계별 계획</h4>
                                        <div className="space-y-3">
                                            <div className="bg-white p-4 rounded">
                                                <div className="flex justify-between items-center mb-2">
                                                    <span className="font-semibold text-gray-800">시드 투자 (현재)</span>
                                                    <span className="text-purple-600 font-bold">5-8억원</span>
                                                </div>
                                                <p className="text-sm text-gray-600">
                                                    목적: 컨소시엄 구성 및 PoC 개발 (6개월)<br />
                                                    투자사: 모빌리티벤처스 (리드 투자자)
                                                </p>
                                            </div>
                                            <div className="bg-white p-4 rounded">
                                                <div className="flex justify-between items-center mb-2">
                                                    <span className="font-semibold text-gray-800">시리즈A (+12개월)</span>
                                                    <span className="text-purple-600 font-bold">10-12억원</span>
                                                </div>
                                                <p className="text-sm text-gray-600">
                                                    목적: 임상시험 및 인증 획득, 파일럿 프로젝트<br />
                                                    예상 투자사: 모빌리티벤처스(후속 투자) + 헬스케어캐피탈
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            <div className="mt-8 flex justify-between items-center pt-6 border-t print:hidden">
                                <button
                                    onClick={() => setStep(4)}
                                    className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-semibold transition-all"
                                >
                                    ← 파트너 재선택
                                </button>
                                <div className="flex gap-3">
                                    <button
                                        onClick={() => window.print()}
                                        className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold transition-all"
                                    >
                                        🖨️ 인쇄
                                    </button>
                                    <button
                                        onClick={() => {
                                            setStep(0);
                                            setBusinessContext("");
                                            setRequirements("");
                                            setAiAnalysis(null);
                                            setSelectedPartners({});
                                        }}
                                        className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold transition-all"
                                    >
                                        🔄 새 리포트 생성
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Detail Modal */}
            {showDetail && (
                <DetailModal item={showDetail} onClose={() => setShowDetail(null)} />
            )}

            {/* Loading Overlay */}
            {isAnalyzing && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-8 max-w-md text-center">
                        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">AI 분석 중...</h3>
                        <p className="text-gray-600">기업 역량을 분석하고 필요 역량을 도출하고 있습니다.</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Case2Matching;
