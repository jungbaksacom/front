import React from 'react';
import { useParams } from 'react-router-dom';
import { Rocket, Users, TrendingUp, CheckCircle, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const contentMap = {
    startup: {
        title: '스타트업',
        subtitle: '아이디어 실현부터 유니콘 성장까지',
        desc: 'C-Platform은 예비창업자와 초기 스타트업이 겪는 리소스 부족 문제를 AI와 파트너 매칭으로 해결합니다.',
        icon: Rocket,
        color: 'bg-blue-50 text-blue-600',
        features: [
            { title: '협력 기업, 전문가, 투자사 매칭 및 추천', desc: '아이디어 실현과 성장 과정에서 부족한 역량과 자금을 보완해줄 협업 기업, 전문가, 투자사를 매칭해 드립니다.' },
            { title: '내부 및 외부 협력 프로젝트 관리 스페이스', desc: '매칭 후 협업 프로젝트를 체계적으로 관리할 수 있는 프로젝트 관리 공간을 제공해 드립니다.' },
            { title: '업무 지원 AI', desc: '내부 및 협업 업무를 효율적으로 수행하기 위한 AI 서비스를 제공해 드립니다.' }
        ]
    },
    consultant: {
        title: '컨설팅사 / 전문가',
        subtitle: '영업은 줄이고, 컨설팅 본질에 집중',
        desc: '더 많은 잠재 고객을 만나고, 자동화된 도구로 컨설팅 효율을 극대화하세요.',
        icon: Users,
        color: 'bg-purple-50 text-purple-600',
        features: [
            { title: '프로젝트 수주 기회 확대', desc: '등록된 전문가 프로필과 수행 이력을 바탕으로 잠재 고객과의 접점을 확대하세요.' },
            { title: '프로젝트 관리 스페이스', desc: '프로젝트를 체계적으로 관리하고 고객과 소통할 수 있는 프로젝트 관리 공간을 제공해 드립니다' },
            { title: '컨설팅 업무 지원 AI', desc: '컨설팅 산출물 작성 업무를 효율적으로 수행하기 위한 AI 서비스를 제공해 드립니다.' }
        ]
    },
    vc: {
        title: 'AC / VC 투자사',
        subtitle: '딜 소싱과 피투자기업 관리의 통합 관리 플랫폼',
        desc: '더 많은 딜 소싱 기회를 포착하고, 피투자기업의 성장을 체계적으로 관리할 수 있습니다.',
        icon: TrendingUp,
        color: 'bg-emerald-50 text-emerald-600',
        features: [
            { title: '유망 기업 탐색', desc: '투자 철학에 맞는 유망 스타트업을 AI가 분석하여 추천 합니다.' },
            { title: '투자 기업 성장을 위한 스타트업 협업 구조 분석', desc: '투자 기업의 성장을 위한 협업 기업, 전문가 네트워크 구성 방안을 분석해 드립니다.' },
            { title: '투자사-투자기업간 협업 스페이스', desc: '투자사-피투자기업간 협업과 소통을 할 수 있는 온라인 스페이스를 제공해 드립니다.' }
        ]
    }
};

const ServiceIntro = () => {
    const { type } = useParams();
    const content = contentMap[type as keyof typeof contentMap] || contentMap.startup;
    const Icon = content.icon;

    return (
        <div className="pt-24 pb-20">
            {/* Hero */}
            <section className="container mx-auto px-4 md:px-6 mb-20">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className={`w-20 h-20 rounded-2xl ${content.color} mx-auto flex items-center justify-center mb-8`}
                    >
                        <Icon size={40} />
                    </motion.div>
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">{content.title}을 위한<br />{content.subtitle}</h1>
                    <p className="text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto">
                        {content.desc}
                    </p>
                </div>
            </section>

            {/* Feature Detail */}
            <section className="bg-white py-20">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid md:grid-cols-3 gap-12">
                        {content.features.map((feature, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.2 }}
                                viewport={{ once: true }}
                                className="bg-slate-50 rounded-2xl p-8 border border-slate-100 hover:shadow-lg transition-shadow"
                            >
                                <div className="bg-white w-12 h-12 rounded-lg shadow-sm flex items-center justify-center mb-6">
                                    <CheckCircle className="text-primary-600" size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                                <p className="text-slate-600 leading-relaxed">
                                    {feature.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="container mx-auto px-4 md:px-6 text-center mt-20">
                <div className="bg-primary-900 rounded-3xl p-12 md:p-20 text-white overflow-hidden relative">
                    <div className="relative z-10">
                        <h2 className="text-3xl font-bold mb-6">지금 바로 시작해보세요</h2>
                        <p className="text-primary-200 mb-8 max-w-lg mx-auto">
                            C-Platform과 함께라면 성장의 속도가 달라집니다.
                            1개월 무료 체험으로 모든 기능을 경험해보세요.
                        </p>
                        <button className="bg-white text-primary-900 px-8 py-4 rounded-xl font-bold hover:bg-primary-50 transition-colors inline-flex items-center gap-2">
                            무료로 시작하기 <ArrowRight size={20} />
                        </button>
                    </div>
                    {/* Decoration */}
                    <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-primary-600/30 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-blue-600/30 rounded-full blur-3xl"></div>
                </div>
            </section>
        </div>
    );
};

export default ServiceIntro;
