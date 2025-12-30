import { createContext, useContext, useState, useEffect, useCallback, useMemo, type ReactNode } from 'react';

// === Types ===
export interface CardData {
    id: string;
    title: string; // Name of expert/company
    subtitle: string; // Specialty or Sector
    description?: string;
    tags?: string[];
    imageUrl?: string;
    detailId?: string; // ID to link to profile detail
}

export interface ChatMessage {
    id: string;
    sender: 'user' | 'ai';
    text: string;
    timestamp: number;
    options?: { id: string; label: string; action: string }[];
    type?: 'text' | 'card_list';
    cards?: CardData[];
}

export interface MatchingReport {
    id: string;
    currentVersion: number;
    content: string;
    history: { version: number; content: string; timestamp: number }[];
}

export interface CollaborationChat {
    id: string;
    requestId: string;
    targetProfile: CardData;
    messages: ChatMessage[];
    createdAt: number;
    lastMessageAt: number;
}

export interface MatchingRequest {
    id: string;
    requesterOrgId: string;
    requesterName: string;
    title: string;
    status: 'new' | 'analyzing' | 'completed';
    createdAt: number;
    chatHistory: ChatMessage[];
    report?: MatchingReport;
    collaborationChats?: CollaborationChat[];
}

interface MatchingContextType {
    requests: MatchingRequest[];
    createRequest: (orgId: string, orgName: string, title: string) => string;
    addMessage: (requestId: string, message: Omit<ChatMessage, 'id' | 'timestamp'> & { id?: string, timestamp?: number }) => void;
    getRequestsByOrg: (orgId: string) => MatchingRequest[];
    updateRequestStatus: (requestId: string, status: MatchingRequest['status']) => void;
    updateReport: (requestId: string, content: string, version: number) => void;
    seedDemoData: (orgId: string, orgName: string) => void;
    startCollaborationChat: (requestId: string, targetProfile: CardData) => string;
    addCollaborationMessage: (requestId: string, chatId: string, message: Omit<ChatMessage, 'id' | 'timestamp'> & { id?: string, timestamp?: number }) => void;
}

const MatchingContext = createContext<MatchingContextType | undefined>(undefined);

export const MatchingProvider = ({ children }: { children: ReactNode }) => {
    const [requests, setRequests] = useState<MatchingRequest[]>(() => {
        const saved = localStorage.getItem('matching_requests');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('matching_requests', JSON.stringify(requests));
    }, [requests]);

    const createRequest = useCallback((orgId: string, orgName: string, title: string) => {
        const newRequest: MatchingRequest = {
            id: Date.now().toString(),
            requesterOrgId: orgId,
            requesterName: orgName,
            title: title,
            status: 'new',
            createdAt: Date.now(),
            chatHistory: [],
            collaborationChats: []
        };
        setRequests(prev => [newRequest, ...prev]);
        return newRequest.id;
    }, []);

    const addMessage = useCallback((requestId: string, message: Omit<ChatMessage, 'id' | 'timestamp'> & { id?: string, timestamp?: number }) => {
        setRequests(prev => prev.map(req => {
            if (req.id === requestId) {
                const newMessage: ChatMessage = {
                    ...message,
                    id: message.id || Date.now().toString(),
                    timestamp: message.timestamp || Date.now()
                };
                return { ...req, chatHistory: [...req.chatHistory, newMessage] };
            }
            return req;
        }));
    }, []);

    const updateRequestStatus = useCallback((requestId: string, status: MatchingRequest['status']) => {
        setRequests(prev => prev.map(req =>
            req.id === requestId ? { ...req, status } : req
        ));
    }, []);

    const updateReport = useCallback((requestId: string, content: string, version: number) => {
        setRequests(prev => prev.map(req => {
            if (req.id === requestId) {
                const history = req.report?.history || [];
                const newReport: MatchingReport = {
                    id: req.report?.id || Date.now().toString(),
                    currentVersion: version,
                    content: content,
                    history: [...history, {
                        version: version,
                        content: content,
                        timestamp: Date.now()
                    }]
                };
                return { ...req, report: newReport };
            }
            return req;
        }));
    }, []);

    const startCollaborationChat = useCallback((requestId: string, targetProfile: CardData) => {
        let newChatId = '';
        setRequests(prev => prev.map(req => {
            if (req.id === requestId) {
                const existingChat = req.collaborationChats?.find(c => c.targetProfile.id === targetProfile.id);
                if (existingChat) {
                    newChatId = existingChat.id;
                    return req;
                }

                newChatId = `collab_${Date.now()}`;
                const newChat: CollaborationChat = {
                    id: newChatId,
                    requestId,
                    targetProfile,
                    messages: [],
                    createdAt: Date.now(),
                    lastMessageAt: Date.now()
                };

                return {
                    ...req,
                    collaborationChats: [...(req.collaborationChats || []), newChat]
                };
            }
            return req;
        }));
        return newChatId;
    }, []);

    const addCollaborationMessage = useCallback((requestId: string, chatId: string, message: Omit<ChatMessage, 'id' | 'timestamp'> & { id?: string, timestamp?: number }) => {
        setRequests(prev => prev.map(req => {
            if (req.id === requestId) {
                return {
                    ...req,
                    collaborationChats: req.collaborationChats?.map(chat => {
                        if (chat.id === chatId) {
                            const newMessage: ChatMessage = {
                                ...message,
                                id: message.id || Date.now().toString(),
                                timestamp: message.timestamp || Date.now()
                            };
                            return {
                                ...chat,
                                messages: [...chat.messages, newMessage],
                                lastMessageAt: newMessage.timestamp
                            };
                        }
                        return chat;
                    })
                };
            }
            return req;
        }));
    }, []);

    const getRequestsByOrg = useCallback((orgId: string) => {
        return requests.filter(req => req.requesterOrgId === orgId);
    }, [requests]);

    const seedDemoData = useCallback((orgId: string, orgName: string) => {
        const now = Date.now();

        const demoRequests: MatchingRequest[] = [
            {
                id: 'demo_case_1',
                requesterOrgId: orgId,
                requesterName: orgName,
                title: "반도체 소프트웨어 인증 전문가 및 컨설팅사 검색",
                status: 'new',
                createdAt: now - 1000000,
                chatHistory: [
                    { id: 'm1_1', sender: 'user', text: "반도체 소프트웨어 인증(ISO 26262, A-SPICE) 관련 전문가나 전문 컨설팅사를 찾고 싶습니다.", timestamp: now - 900000, type: 'text' },
                    {
                        id: 'm1_2', sender: 'ai', text: "요청하신 반도체 소프트웨어 인증 분야의 전문가 및 전문 컨설팅사 리스트입니다.\n\n개인 전문가와 법인 컨설팅사를 포함하여 추천드립니다.", timestamp: now - 800000, type: 'card_list', cards: Array.from({ length: 10 }).map((_, i) => {
                            const isCompany = i % 3 === 0; // Mix companies
                            return {
                                id: `exp_${i}`,
                                title: isCompany ? `(주)인증솔루션 ${String.fromCharCode(65 + i)}` : `김전문 위원 ${String.fromCharCode(65 + i)}`,
                                subtitle: isCompany ? "반도체/전장 SW 인증 전문 컨설팅" : "전) ISO 인증 심사원 / SW QA 전문가",
                                description: isCompany ? "국내 최다 A-SPICE Level 3 인증 지원 레퍼런스 보유" : "삼성전자, 현대차 출신 / SW 아키텍처 및 품질 보증 자문",
                                tags: ["ISO 26262", "A-SPICE", isCompany ? "기업컨설팅" : "전문가"],
                                detailId: `profile_exp_${i}`
                            };
                        })
                    }
                ]
            },
            {
                id: 'demo_case_2',
                requesterOrgId: orgId,
                requesterName: orgName,
                title: "반도체 식각 공정 통합 솔루션(HW/SW) 개발 컨소시엄",
                status: 'analyzing',
                createdAt: now - 2000000,
                chatHistory: [
                    { id: 'm2_1', sender: 'user', text: "R&D 과제로 '반도체 식각 공정 통합 솔루션(HW/SW) 개발'을 기획 중입니다.\n저희는 하드웨어 설계 역량은 있는데, 이를 완성하기 위한 컨소시엄 구성이 필요합니다. R&D 기획부터 개발 협력까지 가능한 파트너를 추천해주세요.", timestamp: now - 1900000, type: 'text' },
                    { id: 'm2_2', sender: 'ai', text: "의뢰하신 '반도체 식각 공정 통합 솔루션(HW/SW) 개발' 과제 수행을 위해,\n귀사의 보유 역량(HW 메커니즘 설계)을 기반으로 필요한 핵심 역량을 도출하고 컨소시엄 구성을 제안합니다.\n\n[역량 분석 결과]\n\n1. 🏢 의뢰사 보유 역량 (강점)\n   - 차세대 3D NAND 식각 공정용 챔버 구조 설계 기술\n   - 플라즈마 소스 제어 하드웨어 메커니즘\n\n2. 💡 컨설팅 필요 영역 (R&D 성공률 제고)\n   - **R&D 전략/기획**: 과제 제안서 논리 보완 및 경쟁력 강화\n   - **기술가치평가**: 개발 기술의 사업성 분석 및 IP 전략 수립\n\n3. 🤝 협력 필요 영역 (기술/인프라 보완)\n   - **정밀 가공/부품**: 챔버 내 플라즈마 내식성 부품 가공\n   - **통합 제어 SW**: 공정 데이터 수집 및 실시간 플라즈마 제어 S/W\n   - **성능 검증**: 식각율(Etch Rate) 및 균일도 평가를 위한 테스트베드\n\n도출된 각 영역별 최적의 파트너 후보 리스트를 제안합니다.", timestamp: now - 1800000, type: 'text' },
                    {
                        id: 'm2_3_1', sender: 'ai', text: "1. [R&D 전략/기획] 분야 추천 기업", timestamp: now - 1800005, type: 'card_list', cards:
                            Array.from({ length: 10 }).map((_, i) => ({
                                id: `c2_g1_${i}`,
                                title: `(주)전략인사이트 ${String.fromCharCode(65 + i)}`,
                                subtitle: 'R&D 전략/기획',
                                description: '소부장 국책과제 기획 및 사업계획서 고도화 전문 컨설팅',
                                tags: ['R&D기획', '전략컨설팅', '국책과제'],
                                detailId: `profile_c2_g1_${i}`
                            }))
                    },
                    {
                        id: 'm2_3_2', sender: 'ai', text: "2. [기술가치평가] 분야 추천 기업", timestamp: now - 1800004, type: 'card_list', cards:
                            Array.from({ length: 10 }).map((_, i) => ({
                                id: `c2_g2_${i}`,
                                title: `특허법인 밸류 ${String.fromCharCode(65 + i)}`,
                                subtitle: '기술가치평가/IP',
                                description: '반도체 장비 특허 분석, 회피 설계 및 기술 사업성 평가',
                                tags: ['기술이전', '가치평가', '특허분석'],
                                detailId: `profile_c2_g2_${i}`
                            }))
                    },
                    {
                        id: 'm2_3_3', sender: 'ai', text: "3. [정밀 가공/부품] 분야 추천 기업", timestamp: now - 1800003, type: 'card_list', cards:
                            Array.from({ length: 10 }).map((_, i) => ({
                                id: `c2_g3_${i}`,
                                title: `(주)정밀메카 ${String.fromCharCode(65 + i)}`,
                                subtitle: '정밀 가공/부품',
                                description: 'Plasma 내식성 세라믹 부품 및 챔버 정밀 가공',
                                tags: ['부품가공', '세라믹', '초정밀'],
                                detailId: `profile_c2_g3_${i}`
                            }))
                    },
                    {
                        id: 'm2_3_4', sender: 'ai', text: "4. [통합 제어 SW] 분야 추천 기업", timestamp: now - 1800002, type: 'card_list', cards:
                            Array.from({ length: 10 }).map((_, i) => ({
                                id: `c2_g4_${i}`,
                                title: `(주)스마트제어 ${String.fromCharCode(65 + i)}`,
                                subtitle: '통합 제어 SW',
                                description: '실시간 공정 플라즈마 제어 및 EtherCAT 기반 장비 제어 SW',
                                tags: ['제어SW', '임베디드', 'SmartFactory'],
                                detailId: `profile_c2_g4_${i}`
                            }))
                    },
                    {
                        id: 'm2_3_5', sender: 'ai', text: "5. [성능 검증] 분야 추천 기업", timestamp: now - 1800001, type: 'card_list', cards:
                            Array.from({ length: 10 }).map((_, i) => ({
                                id: `c2_g5_${i}`,
                                title: `테스트랩 ${String.fromCharCode(65 + i)}`,
                                subtitle: '성능 검증/테스트베드',
                                description: '12인치 웨이퍼 식각 공정 성능 평가 및 균일도 분석',
                                tags: ['성능평가', '테스트베드', '신뢰성'],
                                detailId: `profile_c2_g5_${i}`
                            }))
                    },
                    { id: 'm2_4', sender: 'ai', text: "제안드린 구성을 바탕으로 상세 과제 계획을 수립하고, 파트너 의향을 확인하는 'AI매칭센터 심층 분석'을 의뢰하시겠습니까?", timestamp: now - 1800000, type: 'text', options: [{ id: 'opt_kocc', label: 'AI매칭센터 분석 의뢰 (심층)', action: 'request_kocc' }] },
                    { id: 'm2_5', sender: 'user', text: "[선택] AI매칭센터 분석 의뢰", timestamp: now - 1700000, type: 'text' },
                    { id: 'm2_6', sender: 'ai', text: "✅ AI매칭센터에 분석 의뢰가 졉수되었습니다. 담당 코디네이터가 제안요청서(RFP) 초안 작성 및 파트너 컨택 후 보고서를 공유해드릴 예정입니다.", timestamp: now - 1700000, type: 'text' }
                ]
            },
            {
                id: 'demo_case_3',
                requesterOrgId: orgId,
                requesterName: orgName,
                title: "반도체 자동화 하드웨어 Joint Venture 설립 후보 기업 탐색",
                status: 'analyzing',
                createdAt: now - 3000000,
                chatHistory: [
                    { id: 'm3_1', sender: 'user', text: "반도체 자동화 HW 분야의 JV 설립을 위한 파트너를 찾고 있습니다.\n저희는 글로벌 영업망과 자금력은 충분한데, 웨이퍼 이송 로봇 관련 원천 기술을 가진 파트너가 필요합니다.", timestamp: now - 2900000, type: 'text' },
                    { id: 'm3_2', sender: 'ai', text: "요청하신 '반도체 자동화 HW 분야 JV 설립'과 관련하여,\n귀사의 핵심 자산인 영업망/자본력을 레버리지하고, 기술 공백을 메울 수 있는 최적의 파트너 발굴 전략을 수립했습니다.\n\n[JV 설립 타당성 및 파트너 분석]\n\n1. 🏢 의뢰사 보유 역량 (Core Assets)\n   - **Global Sales Network**: 국내외 Top-tier 반도체 소자 업체 대상 1차 벤더 네트워크 보유\n   - **Capital**: JV 설립 및 양산 라인 구축을 위한 초기 투자 여력 충분\n\n2. 🎯 JV 전략 방향 (Strategic Goal)\n   - **기술 내재화**: 해외 의존도가 높은 '웨이퍼 이송 로봇(OHT/EFEM)' 핵심 기술 확보\n   - **시장 조기 진입**: 기 개발된 시제품을 귀사의 양산 라인에서 즉시 검증(PoC)하여 시장 진입 단축\n\n3. 🔍 파트너 탐색/선별 기준 (Candidate Criteria)\n   - **핵심 기술**: 정밀 모션 제어 원천 특허 및 클린룸(Class 10) 인증 장비 보유 기업\n   - **Ready-to-Scale**: 시제품 개발 완료 단계로, 양산 자금 및 판로가 필요한 단계\n   - **Deal Structure**: 기업가치 300억 미만 Series A/B 단계 (경영권 확보 또는 5:5 JV 유리)\n\n위 기준에 부합하는 유망 기술 스타트업 및 중소기업 리스트입니다.", timestamp: now - 2800000, type: 'text' },
                    {
                        id: 'm3_3', sender: 'ai', text: "JV 후보 기업 리스트 (Top 10)", timestamp: now - 2800000, type: 'card_list', cards: Array.from({ length: 10 }).map((_, i) => ({
                            id: `comp_jv_${i}`,
                            title: `(주) 오토메이션 ${String.fromCharCode(65 + i)}`,
                            subtitle: i % 2 === 0 ? "웨이퍼 이송 로봇 (OHT)" : "정밀 모션 제어기",
                            description: i % 2 === 0 ? "카이스트 박사급 창업팀, 진공 환경 이송 로봇 특허 5건 보유" : "독일 소부장 강소기업 기술 제휴, 초정밀 스테이지 제어 기술",
                            tags: ["Robot", "반도체자동화", i % 2 === 0 ? "OHT/EFEM" : "모션제어", "Series A"],
                            detailId: `profile_jv_${i}`
                        }))
                    },
                    { id: 'm3_4', sender: 'ai', text: "선별된 기업들에 대한 정밀 기술 가치 평가(Tech Valuation) 및 평판 조회(Reference Check)를 포함한 심층 분석을 진행하시겠습니까?", timestamp: now - 2800000, type: 'text', options: [{ id: 'opt_kocc_jv', label: 'AI매칭센터 분석 의뢰 (심층)', action: 'request_kocc' }] },
                    { id: 'm3_5', sender: 'user', text: "[선택] AI매칭센터 분석 의뢰", timestamp: now - 2700000, type: 'text' },
                    { id: 'm3_6', sender: 'ai', text: "✅ AI매칭센터에 분석 의뢰가 졉수되었습니다. 담당 코디네이터가 대상 기업 비밀유지협약(NDA) 체결 및 실사 일정을 조율하여 보고드릴 예정입니다.", timestamp: now - 2700000, type: 'text' }
                ]
            }
        ];

        // Replace any existing demo requests with the new ones
        setRequests(prev => {
            const nonDemoRequests = prev.filter(r => !r.id.startsWith('demo_case_'));
            return [...nonDemoRequests, ...demoRequests];
        });
    }, []);

    const value = { requests, createRequest, addMessage, getRequestsByOrg, updateRequestStatus, updateReport, seedDemoData, startCollaborationChat, addCollaborationMessage };

    const memoizedValue = useMemo(() => value, [requests, createRequest, addMessage, getRequestsByOrg, updateRequestStatus, updateReport, seedDemoData, startCollaborationChat, addCollaborationMessage]);

    return (
        <MatchingContext.Provider value={memoizedValue}>
            {children}
        </MatchingContext.Provider>
    );
};


export const useMatching = () => {
    const context = useContext(MatchingContext);
    if (!context) throw new Error("useMatching must be used within MatchingProvider");
    return context;
};
