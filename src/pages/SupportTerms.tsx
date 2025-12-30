import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';

const termsContent = {
    terms: { title: '이용약관', content: '이 이용약관(이하 "약관")은 C-Platform(이하 "회사")이 제공하는 서비스 이용에 관한 제반 사항을 규정합니다...' },
    privacy: { title: '개인정보처리방침', content: '회사는 회원의 개인정보를 중요시하며, "개인정보보호법" 등 관련 법령을 준수합니다...' },
    'ai-notice': { title: 'AI·데이터 이용 고지', content: '본 서비스는 인공지능(AI) 기술을 활용하여 콘텐츠를 생성합니다. AI가 생성한 결과물의 정확성에 대해 회사는 책임을 지지 않습니다...' }
};

const supportContent = [
    { q: '유료 플랜은 언제 결제되나요?', a: '매월 가입하신 날짜에 자동으로 결제됩니다.' },
    { q: 'AI 챗봇은 어떻게 설정하나요?', a: '관리자 페이지 > AI 설정 메뉴에서 회사 정보를 업로드하면 자동으로 학습됩니다.' },
    { q: '회원 탈퇴는 가능한가요?', a: '네, 마이페이지 > 설정 > 계정 관리에서 언제든지 탈퇴하실 수 있습니다.' }
];

const SupportTerms = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const tab = searchParams.get('tab') || 'support';
    const [activeTab, setActiveTab] = useState(tab);

    return (
        <div className="pt-24 pb-20 container mx-auto px-4 md:px-6 max-w-4xl">
            <div className="flex gap-2 overflow-x-auto pb-4 mb-8 border-b border-slate-200">
                {['support', 'terms', 'privacy', 'ai-notice'].map((t) => (
                    <button
                        key={t}
                        onClick={() => { setActiveTab(t); setSearchParams({ tab: t }); }}
                        className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${activeTab === t ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-50'
                            }`}
                    >
                        {t === 'support' ? '고객센터/FAQ' : termsContent[t as keyof typeof termsContent]?.title}
                    </button>
                ))}
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
                {activeTab === 'support' ? (
                    <div>
                        <h2 className="text-2xl font-bold mb-8">자주 묻는 질문</h2>
                        <div className="space-y-6">
                            {supportContent.map((item, idx) => (
                                <div key={idx} className="border-b border-slate-100 pb-6 last:border-0 last:pb-0">
                                    <h3 className="font-bold text-lg mb-2 text-slate-900">Q. {item.q}</h3>
                                    <p className="text-slate-600">A. {item.a}</p>
                                </div>
                            ))}
                        </div>
                        <div className="mt-8 pt-8 border-t border-slate-100">
                            <h3 className="font-bold mb-2">원하는 답변을 찾지 못하셨나요?</h3>
                            <p className="text-slate-600 mb-4">고객지원팀에게 직접 문의해주세요.</p>
                            <button className="text-primary-600 font-semibold hover:underline">1:1 문의하기 &rarr;</button>
                        </div>
                    </div>
                ) : (
                    <div>
                        <h2 className="text-2xl font-bold mb-6">{termsContent[activeTab as keyof typeof termsContent]?.title}</h2>
                        <div className="prose prose-slate max-w-none text-slate-600">
                            <p>{termsContent[activeTab as keyof typeof termsContent]?.content}</p>
                            <p className="mt-4">
                                (본 페이지는 데모용으로 축약된 내용입니다. 실제 서비스에서는 법적 검토를 거친 상세 전문이 제공됩니다.)
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SupportTerms;
