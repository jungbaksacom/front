import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Star, TrendingUp, Shield, BarChart3, FileText, Globe, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

// Mock Data (duplicated for simplicity in this demo)
const useCaseData = {
    'ai-business-plan': {
        title: 'AI 사업계획서 생성',
        description: '복잡한 사업계획서를 AI가 단 10분 만에 초안부터 완성까지 도와줍니다.',
        fullDescription: '스타트업 초기 단계에서 가장 많은 시간을 소비하는 사업계획서 작성을 획기적으로 단축시킵니다. C-Platform의 AI 엔진은 수십만 건의 성공적인 사업계획서를 학습하여, 입력된 최소한의 정보만으로도 투자자들의 눈길을 사로잡는 전문적인 사업계획서를 생성해냅니다. 시장 분석, 수익 모델, 성장 전략까지 포함된 완벽한 초안을 경험해보세요.',
        category: '스타트업',
        icon: <FileText className="w-8 h-8 text-blue-600" />,
        metrics: ['작성 시간 90% 단축', '투자 유치 확률 2배 증가', '전문가 검토 비용 70% 절감'],
        features: ['산업별 맞춤 템플릿 제공', '재무 추정치 자동 계산', 'SWOT 분석 자동화', '번역 및 다국어 지원']
    },
    'market-trend-analysis': {
        title: '실시간 시장 트렌드 분석',
        description: '빅데이터 기반으로 최신 시장 흐름을 분석하고 모니터링합니다.',
        fullDescription: '급변하는 시장 환경에서 기회를 포착하는 것은 생존과 직결됩니다. 우리의 실시간 시장 트렌드 분석 도구는 뉴스, 소셜 미디어, 특허, 논문 등 방대한 데이터를 실시간으로 수집하고 분석하여 당신이 놓치고 있는 시장의 신호를 감지합니다. 경쟁사의 미세한 움직임까지 포착하여 대응 전략을 수립할 수 있도록 돕습니다.',
        category: '전략/기획',
        icon: <Globe className="w-8 h-8 text-purple-600" />,
        metrics: ['데이터 처리 100만+ 건/일', '트렌드 예측 정확도 88%', '의사결정 시간 50% 단축'],
        features: ['키워드 급상승 알림', '경쟁사 활동 트래킹', '소비자 감성 분석', '연관 산업 파급효과 예측']
    },
    'portfolio-management': {
        title: '투자 포트폴리오 관리',
        description: 'VC 및 투자사를 위한 통합 포트폴리오 관리 솔루션입니다.',
        fullDescription: '수많은 피투자사를 효율적으로 관리하는 것은 투자사의 핵심 역량입니다. C-Platform은 투자 집행부터 회수까지의 전 과정을 디지털화하여 관리합니다. 실시간 KPI 추적, 영업보고서 자동 취합, 그리고 AI 기반의 리스크 조기 경보 시스템을 통해 포트폴리오의 건전성을 최상으로 유지하세요.',
        category: '투자',
        icon: <BarChart3 className="w-8 h-8 text-green-600" />,
        metrics: ['수익률 분석 정확도 99%', '보고서 작성 시간 80% 감축', '리스크 조기 발견 3배 증가'],
        features: ['실시간 KPI 대시보드', '투자 심사 보고서 연동', '후속 투자 가이드', 'LP 리포팅 자동화']
    },
    'compliance-check': {
        title: '법률 및 규제 리스크 진단',
        description: '스타트업이 놓치기 쉬운 법률적 이슈와 규제사항을 진단합니다.',
        fullDescription: '혁신적인 아이디어일수록 기존 법률과의 충돌 가능성이 높습니다. 복잡한 법률 용어와 규제 샌드박스 신청 절차 등으로 고민하지 마세요. 우리 AI는 귀사의 비즈니스 모델을 분석하여 적용 가능한 법률과 예상되는 규제 이슈를 사전에 시뮬레이션하고, 구체적인 해결 방안을 제시합니다.',
        category: '법률',
        icon: <Shield className="w-8 h-8 text-red-600" />,
        metrics: ['리스크 감지율 95%', '법률 자문 비용 60% 절감', '규제 샌드박스 통과율 40% 향상'],
        features: ['유사 판례 검색 및 분석', '계약서 독소조항 검토', '지식재산권(IP) 침해 분석', '규제 샌드박스 신청 가이드']
    },
    'competitor-benchmarking': {
        title: '경쟁사 벤치마킹',
        description: '주요 경쟁사의 서비스, 마케팅 전략, 성장 지표를 비교 분석합니다.',
        fullDescription: '지피지기면 백전불태. 경쟁사를 깊이 이해하는 것이 시장을 선도하는 첫 걸음입니다. 웹 트래픽, 앱 다운로드 수, 채용 현황, 마케팅 채널별 효율 등 공개된 모든 데이터를 수집하여 경쟁사의 전략을 역설계합니다. 객관적인 데이터에 기반한 벤치마킹으로 확실한 우위를 점하세요.',
        category: '분석',
        icon: <TrendingUp className="w-8 h-8 text-orange-600" />,
        metrics: ['분석 리포트 매주 제공', '경쟁 우위 요소 5개 이상 도출', '마케팅 효율 35% 개선'],
        features: ['트래픽/유저 분석', '기능/서비스 비교표', '채용 데이터 기반 전략 추론', '글로벌 경쟁사 추천']
    },
    'grant-matching': {
        title: '정부 지원사업 매칭',
        description: '우리 기업에 딱 맞는 정부 지원사업을 AI가 추천합니다.',
        fullDescription: '매년 수천 개의 정부 지원사업이 쏟아지지만, 우리 기업에 맞는 공고를 찾고 복잡한 서류를 준비하는 것은 큰 부담입니다. 기업의 업력, 분야, 기술 단계 등을 종합적으로 분석하여 합격 확률이 높은 최적의 지원사업을 추천해 드립니다. 또한, 합격 기업들의 데이터를 바탕으로 평가 위원이 선호하는 문구와 논리를 제안합니다.',
        category: '지원사업',
        icon: <Star className="w-8 h-8 text-yellow-500" />,
        metrics: ['매칭 성공률 85%', '지원금 수령액 평균 1.5억원', '서류 탈락률 70% 감소'],
        features: ['맞춤형 공고 알림', '합격 제안서 구조 분석', '가산점 항목 자동 체크', '사업비 예산 설계 도우미']
    }
};

const UseCaseDetail = () => {
    const { id } = useParams<{ id: string }>();
    const data = id ? useCaseData[id as keyof typeof useCaseData] : null;

    if (!data) {
        return <Navigate to="/cases" replace />;
    }

    return (
        <div className="pt-24 pb-20 bg-white min-h-screen">
            <div className="container mx-auto px-4 md:px-6">
                <Link to="/cases" className="inline-flex items-center text-slate-500 hover:text-primary-600 mb-8 transition-colors">
                    <ArrowLeft className="w-4 h-4 mr-2" /> 목록으로 돌아가기
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Main Content */}
                    <div className="lg:col-span-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 bg-slate-50 rounded-xl">
                                    {data.icon}
                                </div>
                                <span className="text-sm font-semibold text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
                                    {data.category}
                                </span>
                            </div>

                            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                                {data.title}
                            </h1>

                            <p className="text-xl text-slate-600 mb-10 leading-relaxed font-medium">
                                {data.description}
                            </p>

                            <div className="prose prose-lg max-w-none text-slate-600">
                                <h3 className="text-xl font-bold text-slate-900 mb-4">서비스 상세</h3>
                                <p className="whitespace-pre-line mb-8">
                                    {data.fullDescription}
                                </p>

                                <h3 className="text-xl font-bold text-slate-900 mb-4">주요 기능</h3>
                                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 not-prose mb-8">
                                    {data.features.map((feature, idx) => (
                                        <li key={idx} className="flex items-start gap-3 p-4 bg-slate-50 rounded-lg">
                                            <CheckCircle2 className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
                                            <span className="text-slate-700">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-4">
                        <div className="sticky top-24">
                            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 mb-6">
                                <h3 className="text-lg font-bold text-slate-900 mb-6">핵심 성과</h3>
                                <div className="space-y-6">
                                    {data.metrics.map((metric, idx) => (
                                        <div key={idx} className="flex items-center gap-4">
                                            <div className="w-2 h-2 rounded-full bg-primary-600" />
                                            <span className="text-base font-medium text-slate-700">{metric}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-primary-600 rounded-2xl p-6 text-white text-center">
                                <h3 className="text-xl font-bold mb-4">비즈니스 혁신을<br />시작해보세요</h3>
                                <p className="opacity-90 mb-6 text-sm">지금 바로 무료로 시작하거나 전문가와 상담하세요.</p>
                                <div className="flex flex-col gap-3">
                                    <Link to="/signup" className="block w-full py-3 bg-white text-primary-600 rounded-lg font-semibold hover:bg-slate-100 transition-colors">
                                        무료 체험하기
                                    </Link>
                                    <Link to="/support" className="block w-full py-3 border border-white/30 rounded-lg font-medium hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
                                        전문가 상담 <ExternalLink className="w-4 h-4" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UseCaseDetail;
