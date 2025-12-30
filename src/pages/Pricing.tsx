import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';

const plans = [
    {
        name: 'Starter',
        price: '0',
        desc: '초기 사용자를 위한 필수 기능',
        features: [
            '프로젝트 스페이스 1개',
            'AI 사업계획서 초안 생성 (월 1회)',
            '지원사업 매칭 알림',
            '기본 커뮤니티 접근'
        ],
        cta: '무료로 시작하기',
        popular: false
    },
    {
        name: 'Pro',
        price: '500,000',
        desc: '본격적인 성장을 위한 전문가 매칭 및 협업 도구',
        features: [
            '프로젝트 스페이스 무제한',
            'Corporate AI Twin 구축',
            '전문가/VC 매칭 우선권',
            '협업 스페이스 제공',
            'AI 문서 작성 도구 무제한'
        ],
        cta: 'Pro 시작하기',
        popular: true
    },
    {
        name: 'Enterprise',
        price: '문의',
        desc: '대규모 조직 및 투자사를 위한 맞춤형 플랜',
        features: [
            '전용 클라우드/설치형 구축',
            '커스텀 AI 모델 튜닝',
            '전담 매니저 배정',
            'API 연동 지원',
            '최고 수준의 보안 정책'
        ],
        cta: '도입 문의',
        popular: false
    }
];

const Pricing = () => {
    const [isYearly, setIsYearly] = useState(true);

    return (
        <div className="pt-24 pb-20 px-4 md:px-6">
            <div className="container mx-auto max-w-6xl">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-bold text-slate-900 mb-4">비즈니스 성장에 맞는 합리적인 요금제</h1>
                    <p className="text-lg text-slate-600 mb-8">
                        초기 비용 부담 없이 시작하고, 성장에 맞춰 확장하세요.
                    </p>

                    <div className="flex items-center justify-center gap-4">
                        <span className={`text-sm font-medium ${!isYearly ? 'text-slate-900' : 'text-slate-500'}`}>월 결제</span>
                        <button
                            className={`w-14 h-8 rounded-full p-1 transition-colors ${isYearly ? 'bg-primary-600' : 'bg-slate-300'}`}
                            onClick={() => setIsYearly(!isYearly)}
                        >
                            <div className={`w-6 h-6 rounded-full bg-white shadow-sm transition-transform ${isYearly ? 'translate-x-6' : ''}`} />
                        </button>
                        <span className={`text-sm font-medium ${isYearly ? 'text-slate-900' : 'text-slate-500'}`}>연 결제 (20% 할인)</span>
                    </div>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {plans.map((plan, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            className={`relative bg-white rounded-2xl p-8 border ${plan.popular ? 'border-primary-500 shadow-xl ring-1 ring-primary-500' : 'border-slate-200 shadow-sm'} flex flex-col`}
                        >
                            {plan.popular && (
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                                    가장 인기있는 플랜
                                </div>
                            )}
                            <h3 className="text-xl font-bold text-slate-900 mb-2">{plan.name}</h3>
                            <div className="mb-4">
                                <span className="text-4xl font-bold text-slate-900">
                                    {plan.price === '문의' ? plan.price : `₩${plan.price}`}
                                </span>
                                {plan.price !== '문의' && <span className="text-slate-500">/월</span>}
                            </div>
                            <p className="text-slate-600 text-sm mb-8">{plan.desc}</p>

                            <ul className="space-y-4 mb-8 flex-1">
                                {plan.features.map((feature, fIdx) => (
                                    <li key={fIdx} className="flex items-start gap-3 text-sm text-slate-600">
                                        <Check size={18} className="text-primary-600 flex-shrink-0 mt-0.5" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <button className={`w-full py-3 rounded-xl font-semibold transition-colors ${plan.popular
                                ? 'bg-primary-600 text-white hover:bg-primary-700'
                                : 'bg-slate-50 text-slate-900 hover:bg-slate-100 border border-slate-200'
                                }`}>
                                {plan.cta}
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Pricing;
