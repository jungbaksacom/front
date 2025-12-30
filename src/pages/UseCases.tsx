import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, TrendingUp, Shield, BarChart3, FileText, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

interface UseCase {
  id: string;
  title: string;
  description: string;
  category: string;
  icon: React.ReactNode;
  metrics: string;
}

const useCases: UseCase[] = [
  {
    id: 'ai-business-plan',
    title: 'AI 사업계획서 생성',
    description: '복잡한 사업계획서를 AI가 단 10분 만에 초안부터 완성까지 도와줍니다. 투자자 맞춤형 포맷을 지원합니다.',
    category: '스타트업',
    icon: <FileText className="w-6 h-6 text-blue-600" />,
    metrics: '작성 시간 90% 단축'
  },
  {
    id: 'market-trend-analysis',
    title: '실시간 시장 트렌드 분석',
    description: '빅데이터 기반으로 최신 시장 흐름을 분석하고, 경쟁사의 움직임을 실시간으로 모니터링합니다.',
    category: '전략/기획',
    icon: <Globe className="w-6 h-6 text-purple-600" />,
    metrics: '데이터 처리 100만+ 건/일'
  },
  {
    id: 'portfolio-management',
    title: '투자 포트폴리오 관리',
    description: 'VC 및 투자사를 위한 통합 포트폴리오 관리 솔루션으로, 투자 성과와 지표를 한눈에 파악하세요.',
    category: '투자',
    icon: <BarChart3 className="w-6 h-6 text-green-600" />,
    metrics: '수익률 분석 정확도 99%'
  },
  {
    id: 'compliance-check',
    title: '법률 및 규제 리스크 진단',
    description: '스타트업이 놓치기 쉬운 법률적 이슈와 규제사항을 AI가 사전에 진단하고 가이드를 제공합니다.',
    category: '법률',
    icon: <Shield className="w-6 h-6 text-red-600" />,
    metrics: '리스크 감지율 95%'
  },
  {
    id: 'competitor-benchmarking',
    title: '경쟁사 벤치마킹',
    description: '주요 경쟁사의 서비스, 마케팅 전략, 성장 지표를 비교 분석하여 우리의 강점을 도출합니다.',
    category: '분석',
    icon: <TrendingUp className="w-6 h-6 text-orange-600" />,
    metrics: '분석 리포트 매주 제공'
  },
  {
    id: 'grant-matching',
    title: '정부 지원사업 매칭',
    description: '우리 기업에 딱 맞는 정부 지원사업을 AI가 추천하고, 합격 확률을 높이는 제안서 작성을 돕습니다.',
    category: '지원사업',
    icon: <Star className="w-6 h-6 text-yellow-500" />,
    metrics: '매칭 성공률 85%'
  }
];

const UseCases = () => {
  return (
    <div className="pt-24 pb-20 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
              혁신적인 <span className="text-primary-600">성공 사례</span>를<br />만나보세요
            </h1>
            <p className="text-lg text-slate-600">
              C-Platform을 통해 비즈니스 가치를 극대화한 다양한 분야의 성공 스토리를 소개합니다.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {useCases.map((useCase, index) => (
            <motion.div
              key={useCase.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Link to={`/cases/${useCase.id}`} className="group block h-full">
                <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 h-full flex flex-col relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-500">
                    {useCase.icon}
                  </div>
                  
                  <div className="mb-6 flex items-center justify-between">
                    <div className="p-3 bg-slate-50 rounded-xl group-hover:bg-primary-50 transition-colors">
                      {useCase.icon}
                    </div>
                    <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1 rounded-full group-hover:bg-primary-100 group-hover:text-primary-700 transition-colors">
                      {useCase.category}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-primary-600 transition-colors">
                    {useCase.title}
                  </h3>
                  
                  <p className="text-slate-600 mb-6 flex-grow leading-relaxed">
                    {useCase.description}
                  </p>

                  <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-sm font-medium text-slate-500">
                      성과: <span className="text-slate-900">{useCase.metrics}</span>
                    </span>
                    <span className="flex items-center text-sm font-semibold text-primary-600 group-hover:translate-x-1 transition-transform">
                      자세히 보기 <ArrowRight className="w-4 h-4 ml-1" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UseCases;
