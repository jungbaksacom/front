import { motion } from 'framer-motion';
import { Rocket, Users, TrendingUp, ArrowRight, CheckCircle } from 'lucide-react';

const LandingPage = () => {


    const fadeInUp = {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.5 }
    };

    const staggerChildren = {
        whileInView: {
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 font-sans">


            {/* Hero Section */}
            <section className="pt-32 pb-20 md:pt-40 md:pb-32 px-4 overflow-hidden relative">
                <div className="absolute top-0 right-0 -mr-40 -mt-40 w-96 h-96 bg-primary-100/50 rounded-full blur-3xl -z-10"></div>
                <div className="absolute bottom-0 left-0 -ml-40 -mb-40 w-96 h-96 bg-blue-100/50 rounded-full blur-3xl -z-10"></div>

                <div className="container mx-auto max-w-6xl">
                    <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">
                        <motion.div
                            className="flex-1 text-center md:text-left"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold mb-6 border border-primary-100">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
                                </span>
                                차세대 스타트업 협업 플랫폼 v1.0 출시
                            </div>
                            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900 leading-[1.15] mb-6">
                                스타트업 성장의 모든 것,<br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-blue-600">
                                    C-Platform에서 한 번에.
                                </span>
                            </h1>
                            <p className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed max-w-2xl mx-auto md:mx-0">
                                스타트업, 전문가, 투자사가 하나의 공간에서 만납니다. <br className="hidden md:block" />
                                매칭부터 협업, 투자 유치까지 AI가 당신의 비즈니스를 가속화합니다.
                            </p>
                            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
                                <button className="w-full sm:w-auto px-8 py-4 bg-primary-600 text-white rounded-xl font-semibold hover:bg-primary-700 transition-all shadow-lg hover:shadow-primary-500/25 flex items-center justify-center gap-2 group">
                                    지금 무료로 시작하기
                                    <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
                                </button>
                                <button className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-xl font-semibold hover:bg-slate-50 transition-colors flex items-center justify-center gap-2">
                                    서비스 소개서 보기
                                </button>
                            </div>
                            <div className="mt-10 flex items-center justify-center md:justify-start gap-6 text-slate-500 text-sm">
                                <div className="flex items-center gap-2">
                                    <CheckCircle size={16} className="text-primary-600" /> 1개월 무료 체험
                                </div>
                                <div className="flex items-center gap-2">
                                    <CheckCircle size={16} className="text-primary-600" /> AI매칭센터
                                </div>
                                <div className="flex items-center gap-2">
                                    <CheckCircle size={16} className="text-primary-600" /> KOCC 생태계 지원
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            className="flex-1 w-full max-w-lg md:max-w-none"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            <div className="relative">
                                <div className="absolute inset-0 bg-gradient-to-tr from-primary-600/20 to-blue-600/20 blur-2xl rounded-3xl -z-10 transform rotate-3"></div>
                                <div className="bg-white rounded-2xl shadow-2xl border border-slate-200/60 overflow-hidden backdrop-blur-sm bg-white/90 p-4">
                                    {/* Mock UI Interface */}
                                    <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden">
                                        <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-200 bg-white">
                                            <div className="flex gap-1.5">
                                                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                                                <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                                                <div className="w-3 h-3 rounded-full bg-green-400"></div>
                                            </div>
                                            <div className="flex-1 mx-4 bg-slate-100 rounded-md h-6"></div>
                                        </div>
                                        <div className="p-6 space-y-6">
                                            <div className="flex gap-4">
                                                <div className="w-1/4 h-32 rounded-lg bg-white border border-slate-200 shadow-sm p-3">
                                                    <div className="h-4 w-12 bg-primary-100 rounded mb-2"></div>
                                                    <div className="h-8 w-8 bg-slate-100 rounded-full mb-2"></div>
                                                    <div className="h-2 w-full bg-slate-100 rounded"></div>
                                                </div>
                                                <div className="w-1/4 h-32 rounded-lg bg-white border border-slate-200 shadow-sm p-3">
                                                    <div className="h-4 w-12 bg-green-100 rounded mb-2"></div>
                                                    <div className="h-8 w-8 bg-slate-100 rounded-full mb-2"></div>
                                                    <div className="h-2 w-full bg-slate-100 rounded"></div>
                                                </div>
                                                <div className="flex-1 h-32 rounded-lg bg-white border border-slate-200 shadow-sm p-4 relative">
                                                    <div className="absolute top-4 right-4 text-xs font-semibold text-primary-600 bg-primary-50 px-2 py-0.5 rounded">AI Analysis</div>
                                                    <div className="h-4 w-24 bg-slate-100 rounded mb-3"></div>
                                                    <div className="space-y-2">
                                                        <div className="h-2 w-full bg-slate-100 rounded"></div>
                                                        <div className="h-2 w-5/6 bg-slate-100 rounded"></div>
                                                        <div className="h-2 w-4/6 bg-slate-100 rounded"></div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="h-40 rounded-lg bg-slate-900 p-4 flex flex-col justify-center items-center text-center">
                                                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center mb-3">
                                                    <Rocket className="text-white" size={20} />
                                                </div>
                                                <p className="text-slate-300 text-sm mb-1">AI 매칭 시스템 가동 중</p>
                                                <p className="text-white font-medium">귀하의 기업에 딱 맞는 투자사를 찾았습니다.</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* User Types Section */}
            <section className="py-20 bg-white" id="solutions">
                <div className="container mx-auto px-4 md:px-6">
                    <motion.div
                        className="text-center max-w-3xl mx-auto mb-16"
                        {...fadeInUp}
                    >
                        <h2 className="text-3xl font-bold text-slate-900 mb-4">함께 성장하는 생태계</h2>
                        <p className="text-lg text-slate-600">
                            C-Platform은 스타트업 생태계의 모든 참여자를 위한 최적의 기능을 제공합니다.
                        </p>
                    </motion.div>

                    <motion.div
                        className="grid md:grid-cols-3 gap-8"
                        variants={staggerChildren}
                        initial="initial"
                        whileInView="whileInView"
                        viewport={{ once: true }}
                    >
                        {[
                            {
                                title: '스타트업',
                                desc: '파트너 매칭, 협업 관리, 문서 작성 지원까지, AI가 초기 성장의 파트너가 되어드립니다.',
                                icon: <Rocket className="w-6 h-6 text-blue-600" />,
                                features: ['협력 기업, 전문가, 투자사 매칭 및 추천', '내부 및 외부 협력 프로젝트 관리 스페이스', '업무 지원 AI'],
                                color: 'bg-blue-50 text-blue-600'
                            },
                            {
                                title: '컨설팅사 / 전문가',
                                desc: '더 많은 잠재 고객을 만나고, 자동화된 도구로 컨설팅 효율을 극대화하세요.',
                                icon: <Users className="w-6 h-6 text-purple-600" />,
                                features: ['프로젝트 수주 기회 확대', '프로젝트 관리 스페이스', '컨설팅 업무 지원 AI'],
                                color: 'bg-purple-50 text-purple-600'
                            },
                            {
                                title: 'AC / VC 투자사',
                                desc: '더 많은 딜 소싱 기회를 포착하고, 피투자기업의 성장을 체계적으로 관리할 수 있습니다.',
                                icon: <TrendingUp className="w-6 h-6 text-emerald-600" />,
                                features: ['유망 기업 탐색', '투자 기업 성장을 위한 스타트업 협업 구조 분석', '투자사-투자기업간 협업 스페이스'],
                                color: 'bg-emerald-50 text-emerald-600'
                            }
                        ].map((item, index) => (
                            <motion.div
                                key={index}
                                className="group relative bg-white rounded-2xl p-8 border border-slate-200 shadow-sm hover:shadow-xl hover:border-transparent transition-all duration-300"
                                variants={fadeInUp}
                            >
                                <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                    {item.icon}
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                                <p className="text-slate-600 mb-6 leading-relaxed">
                                    {item.desc}
                                </p>
                                <ul className="space-y-3">
                                    {item.features.map((feature, idx) => (
                                        <li key={idx} className="flex items-center gap-2 text-sm text-slate-500">
                                            <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary-500/20 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;
