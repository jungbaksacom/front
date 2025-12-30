import React, { useState } from 'react';
import { Bot, MessageSquare, Save, Play } from 'lucide-react';

const AITwin = () => {
    const [qnaList, setQnaList] = useState([
        { q: '초기 스타트업의 밸류에이션은 어떻게 산정하나요?', a: '저는 주로 비교기업법(Comparable Company Analysis)을 활용하되, 초기 단계임을 감안하여 팀의 역량과 시장 크기에 프리미엄을 부여하는 방식을 선호합니다.' }
    ]);

    return (
        <div className="pt-24 pb-20 container mx-auto px-4 max-w-5xl">
            <h1 className="text-2xl font-bold text-slate-900 mb-2">AI Twin 트레이닝</h1>
            <p className="text-slate-600 mb-8">나를 대신해 24시간 응대하는 AI Agent를 학습시킵니다.</p>

            <div className="grid md:grid-cols-2 gap-8 h-[600px]">
                {/* Training Panel */}
                <div className="flex flex-col bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
                        <h2 className="font-bold text-slate-700 flex items-center gap-2">
                            <MessageSquare size={18} /> 학습 데이터 입력
                        </h2>
                        <button className="text-sm text-primary-600 font-medium">대량 업로드</button>
                    </div>
                    <div className="flex-1 p-6 overflow-y-auto space-y-6">
                        {qnaList.map((item, idx) => (
                            <div key={idx} className="bg-slate-50 p-4 rounded-xl space-y-3">
                                <div>
                                    <label className="text-xs font-bold text-slate-500 mb-1 block">Q. 질문 예시</label>
                                    <input type="text" defaultValue={item.q} className="w-full bg-white border border-slate-200 rounded px-3 py-2 text-sm" />
                                </div>
                                <div>
                                    <label className="text-xs font-bold text-slate-500 mb-1 block">A. 나의 답변 스타일</label>
                                    <textarea defaultValue={item.a} className="w-full bg-white border border-slate-200 rounded px-3 py-2 text-sm h-24 resize-none" />
                                </div>
                            </div>
                        ))}

                        <button
                            onClick={() => setQnaList([...qnaList, { q: '', a: '' }])}
                            className="w-full py-3 border-2 border-dashed border-slate-200 rounded-xl text-slate-400 hover:border-primary-500 hover:text-primary-600 transition-colors font-medium"
                        >
                            + 질문/답변 세트 추가
                        </button>
                    </div>
                    <div className="p-4 border-t border-slate-100 bg-white">
                        <button className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 flex items-center justify-center gap-2">
                            <Save size={18} /> 학습 반영하기
                        </button>
                    </div>
                </div>

                {/* Simulation Panel */}
                <div className="flex flex-col bg-gradient-to-br from-indigo-50 to-white rounded-2xl border border-indigo-100 shadow-sm overflow-hidden">
                    <div className="p-4 border-b border-indigo-100 flex justify-between items-center">
                        <h2 className="font-bold text-indigo-900 flex items-center gap-2">
                            <Bot size={18} /> AI Twin 시뮬레이션
                        </h2>
                        <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full font-bold">Online</span>
                    </div>
                    <div className="flex-1 p-6 flex flex-col items-center justify-center text-center">
                        <div className="w-24 h-24 bg-white rounded-full shadow-lg flex items-center justify-center mb-6 relative">
                            <Bot size={40} className="text-indigo-600" />
                            <div className="absolute top-0 right-0 w-6 h-6 bg-green-500 border-4 border-white rounded-full"></div>
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-2">안녕하세요, 김전문 AI입니다.</h3>
                        <p className="text-slate-600 mb-8 max-w-sm">
                            학습된 데이터를 바탕으로 고객과 상담을 진행합니다.
                            우측 테스트 채팅을 통해 답변 품질을 점검해보세요.
                        </p>
                        <button className="px-6 py-3 bg-white text-indigo-600 border border-indigo-200 rounded-xl font-bold shadow-sm hover:shadow-md transition-all flex items-center gap-2">
                            <Play size={18} /> 테스트 채팅 시작
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AITwin;
