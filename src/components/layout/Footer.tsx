import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Twitter, Linkedin, TrendingUp } from 'lucide-react';

export const Footer = () => {
    return (
        <footer className="bg-slate-900 text-slate-300 py-16">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="bg-primary-600 text-white p-1 rounded-md">
                                <TrendingUp size={20} />
                            </div>
                            <span className="text-xl font-bold text-white tracking-tight">C-Platform</span>
                        </div>
                        <p className="text-sm leading-relaxed text-slate-400 mb-6">
                            스타트업, 전문가, 투자사를 연결하는<br />
                            대한민국 No.1 창업 협업 플랫폼
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="text-slate-400 hover:text-white transition-colors"><Twitter size={20} /></a>
                            <a href="#" className="text-slate-400 hover:text-white transition-colors"><Github size={20} /></a>
                            <a href="#" className="text-slate-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-6">서비스</h4>
                        <ul className="space-y-3 text-sm">
                            <li><Link to="/intro/startup" className="hover:text-primary-400 transition-colors">스타트업</Link></li>
                            <li><Link to="/intro/consultant" className="hover:text-primary-400 transition-colors">컨설팅사</Link></li>
                            <li><Link to="/intro/vc" className="hover:text-primary-400 transition-colors">AC/VC 투자사</Link></li>
                            <li><Link to="/download" className="hover:text-primary-400 transition-colors">앱 다운로드</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-6">리소스</h4>
                        <ul className="space-y-3 text-sm">
                            <li><Link to="/cases" className="hover:text-primary-400 transition-colors">활용 사례</Link></li>
                            <li><Link to="/blog" className="hover:text-primary-400 transition-colors">블로그</Link></li>
                            <li><Link to="/support" className="hover:text-primary-400 transition-colors">고객센터(FAQ)</Link></li>
                            <li><Link to="/community" className="hover:text-primary-400 transition-colors">커뮤니티</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-6">회사 정보</h4>
                        <ul className="space-y-3 text-sm">
                            <li><Link to="/about" className="hover:text-primary-400 transition-colors">회사 소개</Link></li>
                            <li><Link to="/contact" className="hover:text-primary-400 transition-colors">문의하기</Link></li>
                            <li><Link to="/terms" className="hover:text-primary-400 transition-colors">이용약관</Link></li>
                            <li><Link to="/privacy" className="hover:text-primary-400 transition-colors">개인정보처리방침</Link></li>
                            <li><Link to="/ai-notice" className="hover:text-primary-400 transition-colors">AI·데이터 이용 고지</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-slate-800 text-xs text-slate-500 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p>© 2024 C-Platform Inc. All rights reserved.</p>
                    <div className="flex gap-6">
                        <Link to="/terms" className="hover:text-slate-300">이용약관</Link>
                        <Link to="/privacy" className="hover:text-slate-300">개인정보처리방침</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};
