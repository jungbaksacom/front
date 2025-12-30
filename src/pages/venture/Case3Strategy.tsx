import React, { useState } from 'react';
import { DOCUMENTS, AI_PROFILE, SCENARIOS, PARTNERS_DEAL } from './ventureData';

const Case3Strategy = () => {
    const [step, setStep] = useState(0);
    const [loading, setLoading] = useState(false);
    const [profile, setProfile] = useState<any>(null);

    // Step 2: 전략 의도
    const [dealPurpose, setDealPurpose] = useState("market_entry");
    const [equityRange, setEquityRange] = useState(30);
    const [minFunding, setMinFunding] = useState(5);
    const [maxFunding, setMaxFunding] = useState(8);
    const [dealBreakers, setDealBreakers] = useState("핵심 AI 알고리즘 IP는 자사 단독 소유\n창업자의 기술 총괄 역할 보장");
    const [timeline, setTimeline] = useState(3);
    const [additionalContext, setAdditionalContext] = useState("완성차 대기업과 1차 미팅 완료.\n담당자가 공동 R&D에 긍정적 반응.\n2개월 내 PoC 제시 요청받음.");

    const [selectedScenario, setSelectedScenario] = useState<string | null>(null);
    const [selectedPartners, setSelectedPartners] = useState<any>({});

    const generateProfile = () => {
        setLoading(true);
        setTimeout(() => { setProfile(AI_PROFILE); setLoading(false); setStep(1); }, 2000);
    };

    const generateScenarios = () => {
        setLoading(true);
        setTimeout(() => { setLoading(false); setStep(3); }, 1500);
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white py-6 shadow-lg">
                <div className="container mx-auto px-4">
                    <h1 className="text-3xl font-bold">벤처 콤비네이션 매칭 v2</h1>
                    <p className="text-blue-100 mt-2">VectorDB 기반 AI 자동 분석 + 전략적 의사결정 중심</p>
                </div>
            </div>

            {/* Progress */}
            <div className="bg-white shadow-sm border-b sticky top-0 z-30">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between max-w-4xl mx-auto">
                        {['문서확인', 'AI프로필', '전략의도', 'Deal시나리오', '파트너매칭', '리포트'].map((label, idx) => (
                            <div key={idx} className="flex items-center">
                                <div className={`flex flex-col items-center ${idx <= step ? '' : 'opacity-40'}`}>
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-colors
                                        ${idx < step ? 'bg-green-500 text-white' : idx === step ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-600'}`}>
                                        {idx < step ? '✓' : idx + 1}
                                    </div>
                                    <span className="text-xs mt-1 text-center hidden sm:block">{label}</span>
                                </div>
                                {idx < 5 && <div className={`h-1 w-8 sm:w-10 mx-1 transition-colors ${idx < step ? 'bg-green-500' : 'bg-gray-300'}`} />}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                {/* Step 0: 문서 확인 */}
                {step === 0 && (
                    <div className="max-w-4xl mx-auto animate-fade-in">
                        <div className="bg-white rounded-lg shadow-md p-8">
                            <h2 className="text-2xl font-bold text-gray-800 mb-4">📄 등록 문서 확인</h2>
                            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
                                <p className="text-blue-800 font-medium">
                                    ⓘ VectorDB에 등록된 문서를 분석하여 AI가 자동으로 기업 프로필을 생성합니다.
                                </p>
                            </div>
                            <div className="space-y-3 mb-6">
                                {DOCUMENTS.map((doc, idx) => (
                                    <div key={idx} className="border rounded-lg p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-2xl">📄</div>
                                            <div>
                                                <h3 className="font-semibold text-gray-800">{doc.name}</h3>
                                                <p className="text-sm text-gray-500">{doc.date} • {doc.size} • {doc.pages} pages</p>
                                            </div>
                                        </div>
                                        <span className="text-green-600 text-sm font-semibold">✓ Vectorized</span>
                                    </div>
                                ))}
                            </div>
                            <div className="flex justify-end">
                                <button onClick={generateProfile}
                                    className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold shadow-md transition-all">
                                    🤖 AI 프로필 생성
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Step 1: AI 프로필 확인 */}
                {step === 1 && profile && (
                    <div className="max-w-5xl mx-auto animate-fade-in">
                        <div className="bg-white rounded-lg shadow-md p-8">
                            <h2 className="text-2xl font-bold text-gray-800 mb-2">🤖 AI가 분석한 기업 프로필</h2>
                            <p className="text-gray-600 mb-6">VectorDB 문서 기반 자동 추출 정보 (수정 필요 시 클릭)</p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="border-l-4 border-blue-500 bg-blue-50 p-5 rounded">
                                    <h3 className="font-bold text-gray-800 mb-3">📊 시장 & 사업성</h3>
                                    <div className="space-y-2 text-sm">
                                        <div><span className="text-gray-600">목표 시장:</span> <span className="font-semibold">{profile.market.target}</span></div>
                                        <div><span className="text-gray-600">시장 규모:</span> <span className="font-semibold">{profile.market.tam}</span></div>
                                        <div><span className="text-gray-600">성장률:</span> <span className="font-semibold">{profile.market.cagr}</span></div>
                                        <div><span className="text-gray-600">경쟁사:</span> <span className="font-semibold">{profile.market.competitors.join(", ")}</span></div>
                                    </div>
                                </div>

                                <div className="border-l-4 border-green-500 bg-green-50 p-5 rounded">
                                    <h3 className="font-bold text-gray-800 mb-3">💪 핵심 역량</h3>
                                    <div className="space-y-2 text-sm">
                                        <div><span className="text-gray-600">기술:</span> <span className="font-semibold">{profile.capability.tech}</span></div>
                                        <div><span className="text-gray-600">TRL:</span> <span className="font-semibold">{profile.capability.trl}</span></div>
                                        <div><span className="text-gray-600">특허:</span> <span className="font-semibold">{profile.capability.patents}</span></div>
                                        <div><span className="text-gray-600">인력:</span> <span className="font-semibold">{profile.capability.personnel}</span></div>
                                    </div>
                                </div>

                                <div className="border-l-4 border-purple-500 bg-purple-50 p-5 rounded">
                                    <h3 className="font-bold text-gray-800 mb-3">💰 재무 현황</h3>
                                    <div className="space-y-2 text-sm">
                                        <div><span className="text-gray-600">운영 자금:</span> <span className="font-semibold">{profile.financial.cash}</span></div>
                                        <div><span className="text-gray-600">Runway:</span> <span className="font-semibold">{profile.financial.runway}</span></div>
                                        <div><span className="text-gray-600">필요 자금:</span> <span className="font-semibold">{profile.financial.needFunding}</span></div>
                                        <div><span className="text-gray-600">기업가치:</span> <span className="font-semibold">{profile.financial.valuation}</span></div>
                                    </div>
                                </div>

                                <div className="border-l-4 border-orange-500 bg-orange-50 p-5 rounded">
                                    <h3 className="font-bold text-gray-800 mb-3">📌 현재 상황</h3>
                                    <div className="text-sm text-gray-700">{profile.status.milestone}</div>
                                </div>
                            </div>

                            <div className="mt-8 flex justify-between">
                                <button onClick={() => setStep(0)} className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-semibold transition-all">← 이전</button>
                                <button onClick={() => setStep(2)} className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold shadow-md transition-all">확인 완료 →</button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Step 2: 전략 의도 입력 */}
                {step === 2 && (
                    <div className="max-w-5xl mx-auto animate-fade-in">
                        <div className="bg-white rounded-lg shadow-md p-8">
                            <h2 className="text-2xl font-bold text-gray-800 mb-2">🎯 전략적 의사결정 정보 (3개 핵심 영역만)</h2>
                            <p className="text-gray-600 mb-6">VectorDB 자동 추출 외 필요한 전략 정보만 입력</p>

                            <div className="space-y-6">
                                {/* 영역 1: Deal 목적 */}
                                <div className="border-l-4 border-blue-500 bg-blue-50 p-6 rounded">
                                    <h3 className="font-bold text-gray-800 mb-4">1️⃣ Deal 목적 및 선호</h3>
                                    <div className="space-y-4">
                                        <div className="bg-white p-4 rounded">
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">최우선 목표</label>
                                            <select value={dealPurpose} onChange={(e) => setDealPurpose(e.target.value)}
                                                className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500">
                                                <option value="tech_dev">기술 개발 (공동 R&D)</option>
                                                <option value="market_entry">시장 진입 (완성차 납품 발판)</option>
                                                <option value="funding">자금 확보 (투자 유치)</option>
                                                <option value="scale">규모 확대 (인력/설비)</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                {/* 영역 2: 협상 경계선 */}
                                <div className="border-l-4 border-red-500 bg-red-50 p-6 rounded">
                                    <h3 className="font-bold text-gray-800 mb-4">2️⃣ 협상 조건 (마지노선)</h3>
                                    <div className="space-y-4">
                                        <div className="bg-white p-4 rounded">
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                양도 가능 지분: <span className="text-blue-600 font-bold">0-{equityRange}%</span>
                                            </label>
                                            <input type="range" min="0" max="50" value={equityRange}
                                                onChange={(e) => setEquityRange(Number(e.target.value))} className="w-full" />
                                        </div>

                                        <div className="bg-white p-4 rounded grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="text-sm font-semibold text-gray-700">최소 투자 희망 (억원)</label>
                                                <input type="number" value={minFunding} onChange={(e) => setMinFunding(Number(e.target.value))}
                                                    className="w-full border rounded px-3 py-2 mt-1 focus:ring-2 focus:ring-blue-500" />
                                            </div>
                                            <div>
                                                <label className="text-sm font-semibold text-gray-700">최대 투자 희망 (억원)</label>
                                                <input type="number" value={maxFunding} onChange={(e) => setMaxFunding(Number(e.target.value))}
                                                    className="w-full border rounded px-3 py-2 mt-1 focus:ring-2 focus:ring-blue-500" />
                                            </div>
                                        </div>

                                        <div className="bg-white p-4 rounded">
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">Deal Breaker (절대 양보 불가)</label>
                                            <textarea value={dealBreakers} onChange={(e) => setDealBreakers(e.target.value)}
                                                className="w-full border rounded px-3 py-2 h-20 focus:ring-2 focus:ring-blue-500" />
                                        </div>
                                    </div>
                                </div>

                                {/* 영역 3: 실행 제약 */}
                                <div className="border-l-4 border-green-500 bg-green-50 p-6 rounded">
                                    <h3 className="font-bold text-gray-800 mb-4">3️⃣ 실행 제약 조건</h3>
                                    <div className="space-y-4">
                                        <div className="bg-white p-4 rounded">
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">Deal 완료 희망 (개월)</label>
                                            <input type="number" value={timeline} onChange={(e) => setTimeline(Number(e.target.value))}
                                                className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500" />
                                        </div>

                                        <div className="bg-white p-4 rounded">
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">추가 고려사항</label>
                                            <textarea value={additionalContext} onChange={(e) => setAdditionalContext(e.target.value)}
                                                className="w-full border rounded px-3 py-2 h-20 focus:ring-2 focus:ring-blue-500" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-8 flex justify-between">
                                <button onClick={() => setStep(1)} className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-semibold transition-all">← 이전</button>
                                <button onClick={generateScenarios} className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold shadow-md transition-all">Deal 구조 생성 →</button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Step 3: Deal 시나리오 */}
                {step === 3 && (
                    <div className="max-w-6xl mx-auto animate-fade-in">
                        <div className="bg-white rounded-lg shadow-md p-8">
                            <h2 className="text-2xl font-bold text-gray-800 mb-6">💼 AI가 제안하는 Deal 구조 시나리오</h2>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                                {Object.entries(SCENARIOS).map(([key, s]) => (
                                    <div key={key} onClick={() => setSelectedScenario(key)}
                                        className={`border-2 rounded-lg p-6 cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1 transform
                                            ${selectedScenario === key ? 'border-blue-500 bg-blue-50' : 'border-gray-200'}`}>
                                        <h3 className="text-xl font-bold text-center mb-4">{s.name}</h3>
                                        <div className="space-y-3 mb-4">
                                            <div className="bg-blue-100 p-3 rounded text-center">
                                                <div className="text-xs text-gray-600">지분</div>
                                                <div className="text-lg font-bold text-blue-600">{s.equity}</div>
                                            </div>
                                            <div className="bg-green-100 p-3 rounded text-center">
                                                <div className="text-xs text-gray-600">투자액</div>
                                                <div className="text-lg font-bold text-green-600">{s.funding}</div>
                                            </div>
                                            <div className="bg-purple-100 p-3 rounded text-center">
                                                <div className="text-xs text-gray-600">기업가치</div>
                                                <div className="text-lg font-bold text-purple-600">{s.valuation}</div>
                                            </div>
                                        </div>
                                        <div className="text-sm text-gray-700 mb-3 text-center">{s.control}</div>
                                        <div className="space-y-2">
                                            <div className="text-xs font-semibold text-green-700">장점</div>
                                            <ul className="text-xs text-gray-600">
                                                {s.pros.map((p, i) => <li key={i}>• {p}</li>)}
                                            </ul>
                                        </div>
                                        {selectedScenario === key && (
                                            <div className="mt-4 text-center">
                                                <span className="inline-block px-4 py-2 bg-blue-600 text-white rounded-full text-sm font-semibold">✓ 선택됨</span>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>

                            <div className="mt-8 flex justify-between">
                                <button onClick={() => setStep(2)} className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-semibold transition-all">← 이전</button>
                                <button onClick={() => setStep(4)} disabled={!selectedScenario}
                                    className={`px-8 py-3 rounded-lg font-semibold shadow-md transition-all
                                        ${selectedScenario ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}>
                                    파트너 매칭 →
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Step 4: 파트너 매칭 */}
                {step === 4 && selectedScenario && (
                    <div className="max-w-6xl mx-auto animate-fade-in">
                        <div className="bg-white rounded-lg shadow-md p-8">
                            <h2 className="text-2xl font-bold text-gray-800 mb-2">🤝 파트너 매칭 결과</h2>
                            <p className="text-gray-600 mb-6"><span className="font-semibold text-blue-600">{(SCENARIOS as any)[selectedScenario].name}</span> 시나리오 최적 파트너 (Deal 선호도 확인)</p>

                            <div className="space-y-6">
                                {Object.entries(PARTNERS_DEAL).map(([category, list]) => (
                                    <div key={category} className="border rounded-lg p-6 bg-gray-50">
                                        <h3 className="text-lg font-bold text-gray-800 mb-4">{category}</h3>
                                        <div className="space-y-3">
                                            {list.map(p => (
                                                <div key={p.id} onClick={() => setSelectedPartners({ ...selectedPartners, [category]: p })}
                                                    className={`bg-white rounded-lg p-4 cursor-pointer border-2 transition-all hover:shadow-lg hover:-translate-y-1
                                                        ${selectedPartners[category]?.id === p.id ? 'border-blue-500' : 'border-gray-200'}`}>
                                                    <div className="flex justify-between items-start">
                                                        <div className="flex-1">
                                                            <div className="flex items-center gap-3 mb-2">
                                                                <h4 className="font-bold text-gray-800">{p.name}</h4>
                                                                <span className={`px-2 py-1 rounded text-xs font-semibold
                                                                    ${p.match === '상' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                                                    적합도: {p.match}
                                                                </span>
                                                            </div>
                                                            <p className="text-sm text-gray-600 mb-2">{p.reason}</p>
                                                            <div className="bg-purple-50 p-2 rounded text-sm">
                                                                <span className="font-semibold text-gray-700">Deal 선호:</span> {p.dealPref}
                                                            </div>
                                                        </div>
                                                        {selectedPartners[category]?.id === p.id && (
                                                            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white ml-4">✓</div>
                                                        )}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-8 flex justify-between">
                                <button onClick={() => setStep(3)} className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-semibold transition-all">← 이전</button>
                                <button onClick={() => setStep(5)} disabled={Object.keys(selectedPartners).length !== 4}
                                    className={`px-8 py-3 rounded-lg font-semibold shadow-md transition-all
                                        ${Object.keys(selectedPartners).length === 4 ? 'bg-green-600 text-white hover:bg-green-700' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}>
                                    리포트 생성 ({Object.keys(selectedPartners).length}/4) →
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Step 5: 최종 리포트 */}
                {step === 5 && selectedScenario && (
                    <div className="max-w-6xl mx-auto animate-fade-in">
                        <div className="bg-white rounded-lg shadow-md p-8 print:shadow-none">
                            <div className="border-b pb-6 mb-6">
                                <h2 className="text-3xl font-bold text-gray-800 mb-2">전략적 파트너십 Deal 구조화 리포트</h2>
                                <p className="text-gray-600">센스AI - 운전자 건강 모니터링 시스템</p>
                                <div className="flex gap-4 mt-2 text-sm">
                                    <span className="text-gray-500">생성일: {new Date().toLocaleDateString('ko-KR')}</span>
                                    <span className="text-gray-500">•</span>
                                    <span className="text-blue-600 font-semibold">시나리오: {(SCENARIOS as any)[selectedScenario].name}</span>
                                </div>
                            </div>

                            {/* Executive Summary */}
                            <section className="mb-8">
                                <h3 className="text-xl font-bold bg-blue-50 p-3 rounded mb-4">📋 Executive Summary</h3>
                                <div className="bg-gray-50 p-6 rounded-lg">
                                    <p className="text-gray-700 mb-4">
                                        센스AI는 <span className="font-semibold text-blue-600">{(SCENARIOS as any)[selectedScenario].name} 전략</span>으로
                                        {(SCENARIOS as any)[selectedScenario].equity} 지분 양도, {(SCENARIOS as any)[selectedScenario].funding} 투자 유치,
                                        4개 핵심 파트너 컨소시엄 구성.
                                    </p>
                                    <div className="grid grid-cols-4 gap-4">
                                        <div className="bg-white p-4 rounded text-center shadow-sm">
                                            <div className="text-2xl font-bold text-blue-600">{(SCENARIOS as any)[selectedScenario].equity}</div>
                                            <div className="text-sm text-gray-600 mt-1">지분 양도</div>
                                        </div>
                                        <div className="bg-white p-4 rounded text-center shadow-sm">
                                            <div className="text-2xl font-bold text-green-600">{(SCENARIOS as any)[selectedScenario].funding}</div>
                                            <div className="text-sm text-gray-600 mt-1">투자 유치</div>
                                        </div>
                                        <div className="bg-white p-4 rounded text-center shadow-sm">
                                            <div className="text-2xl font-bold text-purple-600">{(SCENARIOS as any)[selectedScenario].valuation}</div>
                                            <div className="text-sm text-gray-600 mt-1">기업가치</div>
                                        </div>
                                        <div className="bg-white p-4 rounded text-center shadow-sm">
                                            <div className="text-2xl font-bold text-orange-600">4</div>
                                            <div className="text-sm text-gray-600 mt-1">핵심 파트너</div>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                                {/* Deal 구조 */}
                                <section>
                                    <h3 className="text-xl font-bold bg-purple-50 p-3 rounded mb-4">💼 Deal 구조</h3>
                                    <div className="grid grid-cols-1 gap-4">
                                        <div className="bg-purple-50 p-5 rounded">
                                            <h4 className="font-bold mb-2">기본 구조</h4>
                                            <div className="space-y-2 text-sm">
                                                <div>지분: {(SCENARIOS as any)[selectedScenario].equity}</div>
                                                <div>투자액: {(SCENARIOS as any)[selectedScenario].funding}</div>
                                                <div>경영권: {(SCENARIOS as any)[selectedScenario].control}</div>
                                            </div>
                                        </div>
                                        <div className="bg-blue-50 p-5 rounded">
                                            <h4 className="font-bold mb-2">핵심 조건</h4>
                                            <div className="text-sm space-y-1">
                                                <div>• 지배구조: 이사회 구성 (창업자 주도)</div>
                                                <div>• IP: 핵심 IP는 센스AI 단독 소유</div>
                                                <div>• Exit: 공동 매각 우선권</div>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* 파트너 컨소시엄 */}
                                <section>
                                    <h3 className="text-xl font-bold bg-green-50 p-3 rounded mb-4">🤝 파트너 컨소시엄</h3>
                                    <div className="space-y-3">
                                        {Object.entries(selectedPartners).map(([cat, p]: [string, any]) => (
                                            <div key={cat} className="border-l-4 border-blue-500 bg-blue-50 p-4 rounded">
                                                <div className="flex justify-between items-start mb-2">
                                                    <div>
                                                        <span className="text-xs bg-white px-2 py-1 rounded font-semibold text-gray-600">{cat}</span>
                                                        <h4 className="font-bold text-gray-800 mt-1">{p.name}</h4>
                                                    </div>
                                                    <span className={`px-2 py-1 rounded text-xs font-semibold
                                                        ${p.match === '상' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                                        적합도 {p.match}
                                                    </span>
                                                </div>
                                                <p className="text-sm text-gray-600 mb-2">{p.reason}</p>
                                                <div className="bg-purple-50 p-2 rounded text-sm">
                                                    <span className="font-semibold">Deal 조건:</span> {p.dealPref}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                                {/* 협상 전략 */}
                                <section>
                                    <h3 className="text-xl font-bold bg-orange-50 p-3 rounded mb-4">🎯 협상 전략</h3>
                                    <div className="space-y-3">
                                        <div className="bg-orange-50 p-4 rounded">
                                            <h4 className="font-bold mb-2">핵심 협상 포인트</h4>
                                            <ul className="text-sm space-y-1">
                                                <li>• 정밀센서테크: 양산 독점권 보장 → 10-15% 지분 참여</li>
                                                <li>• 스마트모빌리티: JV 설립 시 지분 20% → 완성차 네트워크 개방</li>
                                                <li>• 모빌리티벤처스: 리드 투자 15% → 완성차 CVC 후속 투자 연계</li>
                                            </ul>
                                        </div>
                                        <div className="bg-red-50 p-4 rounded">
                                            <h4 className="font-bold text-red-800 mb-2">⚠ Deal Breaker</h4>
                                            <p className="text-sm">{dealBreakers}</p>
                                        </div>
                                    </div>
                                </section>

                                {/* 실행 로드맵 */}
                                <section>
                                    <h3 className="text-xl font-bold bg-blue-50 p-3 rounded mb-4">🚀 실행 로드맵 ({timeline}개월)</h3>
                                    <div className="space-y-3">
                                        <div className="border-l-4 border-blue-500 bg-blue-50 p-4 rounded">
                                            <div className="font-bold mb-2">Phase 1: 파트너 협상 (1개월)</div>
                                            <ul className="text-sm text-gray-600 space-y-1">
                                                <li>• 주차별 파트너 미팅 및 Term Sheet 작성</li>
                                                <li>• 지분, 지배구조, IP 조건 협상</li>
                                            </ul>
                                        </div>
                                        <div className="border-l-4 border-green-500 bg-green-50 p-4 rounded">
                                            <div className="font-bold mb-2">Phase 2: 법률 실사 & 계약 (1개월)</div>
                                            <ul className="text-sm text-gray-600 space-y-1">
                                                <li>• DD 수행: IP, 재무, 법적 리스크</li>
                                                <li>• SPA, SHA 체결</li>
                                            </ul>
                                        </div>
                                        <div className="border-l-4 border-purple-500 bg-purple-50 p-4 rounded">
                                            <div className="font-bold mb-2">Phase 3: 투자 집행 & 사업 개시 (1개월)</div>
                                            <ul className="text-sm text-gray-600 space-y-1">
                                                <li>• 투자금 입금 및 지분 등기</li>
                                                <li>• 완성차 대기업 공동 R&D 협약</li>
                                            </ul>
                                        </div>
                                    </div>
                                </section>
                            </div>

                            {/* Next Steps */}
                            <section className="mb-8">
                                <h3 className="text-xl font-bold bg-gray-100 p-3 rounded mb-4">✅ Immediate Next Steps</h3>
                                <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg">
                                    <ol className="space-y-2 text-sm">
                                        <li className="flex gap-2"><span className="font-bold text-blue-600">1</span> 모빌리티벤처스 미팅 (1주 내)</li>
                                        <li className="flex gap-2"><span className="font-bold text-blue-600">2</span> 정밀센서테크, 스마트모빌리티 사전 협의 (2주 내)</li>
                                        <li className="flex gap-2"><span className="font-bold text-blue-600">3</span> 법률 자문사 선임 (2주 내)</li>
                                        <li className="flex gap-2"><span className="font-bold text-blue-600">4</span> 완성차 2차 미팅 준비 (3주 내)</li>
                                    </ol>
                                </div>
                            </section>

                            <div className="flex justify-between pt-6 border-t print:hidden">
                                <button onClick={() => setStep(4)} className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-semibold transition-all">← 파트너 재선택</button>
                                <div className="flex gap-3">
                                    <button onClick={() => window.print()} className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold transition-all">🖨️ 인쇄</button>
                                    <button onClick={() => { setStep(0); setSelectedScenario(null); setSelectedPartners({}); }}
                                        className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold transition-all">🔄 새 리포트</button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Loading */}
            {loading && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-8 max-w-md text-center">
                        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">
                            {step === 0 ? 'AI 프로필 생성 중...' : 'Deal 시나리오 분석 중...'}
                        </h3>
                        <p className="text-gray-600">
                            {step === 0 ? '등록된 문서를 분석하여 기업 프로필을 생성하고 있습니다.' : '전략적 의도를 반영한 최적 Deal 구조를 도출하고 있습니다.'}
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Case3Strategy;
