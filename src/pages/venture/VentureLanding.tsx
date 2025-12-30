import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Network, Briefcase } from 'lucide-react';

const VentureLanding = () => {
    const cards = [
        {
            title: "파트너 검색",
            description: "특정 경영 이슈나 목적을 자연어로 입력하여 적합한 타 기업, 전문가, 투자사를 검색합니다.",
            icon: <Search className="w-12 h-12 text-blue-500" />,
            link: "/venture/search",
            color: "bg-blue-50 border-blue-200 hover:border-blue-500",
            case: "Case 1"
        },
        {
            title: "벤처 콤비네이션 매칭",
            description: "사업 기회를 입력하고 역량을 분석하여 최적의 협력 파트너를 추천받고 추진 전략 리포트를 생성합니다.",
            icon: <Network className="w-12 h-12 text-green-500" />,
            link: "/venture/matching",
            color: "bg-green-50 border-green-200 hover:border-green-500",
            case: "Case 2"
        },
        {
            title: "전략적 Deal 구조화",
            description: "기업간 합병, JV 등 고도화된 전략 수립을 위해 AI 프로필 분석 및 Deal 구조 시나리오를 설계합니다.",
            icon: <Briefcase className="w-12 h-12 text-purple-500" />,
            link: "/venture/strategy",
            color: "bg-purple-50 border-purple-200 hover:border-purple-500",
            case: "Case 3"
        }
    ];

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="text-center mb-12">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">벤처 콤비네이션</h1>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    스타트업의 성장 역량과 자금을 지원하기 위해 협력 파트너를 발굴하고 전략적 결합을 지원합니다.
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {cards.map((card, index) => (
                    <Link
                        key={index}
                        to={card.link}
                        className={`block p-8 rounded-xl border-2 transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1 ${card.color}`}
                    >
                        <div className="flex justify-between items-start mb-6">
                            <div className="p-3 bg-white rounded-lg shadow-sm">
                                {card.icon}
                            </div>
                            <span className="px-3 py-1 bg-white/50 rounded-full text-xs font-semibold text-gray-500">
                                {card.case}
                            </span>
                        </div>
                        <h2 className="text-xl font-bold text-gray-900 mb-3">
                            {card.title}
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            {card.description}
                        </p>
                        <div className="mt-6 flex items-center text-sm font-semibold text-gray-900">
                            시작하기
                            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </div>
                    </Link>
                ))}
            </div>

            <div className="mt-16 bg-gray-50 rounded-2xl p-8 text-center">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">도움이 필요하신가요?</h3>
                <p className="text-gray-600 mb-6">
                    벤처 콤비네이션 활용법에 대해 전문 컨설턴트와 상담해보세요.
                </p>
                <Link to="/support" className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 shadow-sm text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
                    고객센터 문의하기
                </Link>
            </div>
        </div>
    );
};

export default VentureLanding;
