import React, { useState } from 'react';
import { Search, ArrowRight, Building2, User, Wallet } from 'lucide-react';
import { PARTNERS_DEAL } from './ventureData';

const Case1Search = () => {
    const [query, setQuery] = useState('');
    const [isSearching, setIsSearching] = useState(false);
    const [results, setResults] = useState<any[]>([]);
    const [hasSearched, setHasSearched] = useState(false);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (!query.trim()) return;

        setIsSearching(true);
        // Simulate API call
        setTimeout(() => {
            // Mock search logic: just return a mix of partners
            const allPartners = [
                ...PARTNERS_DEAL["하드웨어"].map(p => ({ ...p, type: '기업', category: '하드웨어' })),
                ...PARTNERS_DEAL["의료검증"].map(p => ({ ...p, type: '전문가', category: '의료검증' })),
                ...PARTNERS_DEAL["투자"].map(p => ({ ...p, type: '투자사', category: '투자' }))
            ];
            setResults(allPartners);
            setIsSearching(false);
            setHasSearched(true);
        }, 1500);
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">파트너 검색</h1>
                <p className="text-gray-600 mb-8">
                    해결하고자 하는 경영 이슈나 목적을 자연어로 입력하세요. AI가 적합한 파트너를 찾아드립니다.
                </p>

                <div className="bg-white rounded-xl shadow-lg p-6 mb-12">
                    <form onSubmit={handleSearch}>
                        <div className="relative">
                            <textarea
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="예: 자동차 센서 기술을 보유하고 있으며, 헬스케어 분야로 확장을 위해 의료 검증 전문가와 양산 능력이 있는 파트너가 필요합니다. 또한 초기 자금 확보를 위한 투자사도 찾고 싶습니다."
                                className="w-full h-32 p-4 text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                            />
                            <button
                                type="submit"
                                disabled={isSearching || !query.trim()}
                                className={`absolute bottom-4 right-4 px-6 py-2 rounded-lg font-semibold text-white flex items-center transition-all
                                    ${isSearching || !query.trim() ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}
                            >
                                {isSearching ? (
                                    <>
                                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                                        검색 중...
                                    </>
                                ) : (
                                    <>
                                        <Search className="w-4 h-4 mr-2" />
                                        검색하기
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>

                {hasSearched && (
                    <div className="animate-fade-in">
                        <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                            검색 결과 <span className="ml-2 text-sm font-normal text-gray-500">({results.length}건)</span>
                        </h2>

                        <div className="space-y-4">
                            {results.map((partner, index) => (
                                <div key={index} className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
                                    <div className="flex justify-between items-start">
                                        <div className="flex items-start gap-4">
                                            <div className={`p-3 rounded-lg ${partner.type === '기업' ? 'bg-blue-100 text-blue-600' :
                                                    partner.type === '전문가' ? 'bg-green-100 text-green-600' :
                                                        'bg-purple-100 text-purple-600'
                                                }`}>
                                                {partner.type === '기업' && <Building2 size={24} />}
                                                {partner.type === '전문가' && <User size={24} />}
                                                {partner.type === '투자사' && <Wallet size={24} />}
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <h3 className="text-lg font-bold text-gray-900">{partner.name}</h3>
                                                    <span className={`px-2 py-0.5 rounded text-xs font-medium
                                                        ${partner.match === '상' ? 'bg-green-100 text-green-800' :
                                                            partner.match === '중' ? 'bg-yellow-100 text-yellow-800' :
                                                                'bg-gray-100 text-gray-800'}`}>
                                                        적합도 {partner.match}
                                                    </span>
                                                </div>
                                                <p className="text-gray-600 text-sm mb-2">{partner.reason}</p>
                                                <div className="flex gap-2">
                                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                                                        {partner.category}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                        <button className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center">
                                            상세보기 <ArrowRight className="w-4 h-4 ml-1" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Case1Search;
