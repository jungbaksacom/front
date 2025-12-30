import { useState, useEffect } from 'react';
import { TrendingUp, Menu, X, Check } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export const Header = () => {
    const { isAuthenticated, user, logout, currentOrg, organizations, selectOrg } = useAuth();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const isHome = location.pathname === '/';

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`fixed w-full z-[100] transition-all duration-300 ${isScrolled || !isHome ? 'bg-white/80 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
            <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
                <Link to="/" className="flex items-center gap-2">
                    <div className="bg-primary-600 text-white p-1.5 rounded-lg">
                        <TrendingUp size={24} />
                    </div>
                    <span className={`text-xl font-bold tracking-tight ${(isScrolled || !isHome) ? 'text-slate-900' : 'text-slate-900'}`}>
                        C-Platform
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-6">
                    {!isAuthenticated || !user?.id ? (
                        /* Public Menu */
                        <>
                            <div className="relative group">
                                <button className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors flex items-center gap-1">
                                    서비스 소개
                                </button>
                                <div className="absolute top-full -left-4 w-48 bg-white rounded-xl shadow-xl border border-slate-100 p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all transform translate-y-2 group-hover:translate-y-0">
                                    <Link to="/intro/startup" className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg">스타트업</Link>
                                    <Link to="/intro/consultant" className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg">컨설팅사/전문가</Link>
                                    <Link to="/intro/vc" className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg">AC/VC 투자사</Link>
                                </div>
                            </div>
                            <Link to="/cases" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">활용사례</Link>
                            <Link to="/pricing" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">요금제</Link>
                        </>
                    ) : (
                        /* Authenticated / Organization Specific Menu */
                        <>
                            {currentOrg && (
                                <Link to="/workspace" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">대시보드</Link>
                            )}
                            {currentOrg?.type === 'startup' && (
                                <>
                                    <Link to="/venture-combination" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">컨설팅 요청</Link>
                                    <Link to="/projects" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">프로젝트 스페이스</Link>
                                    <Link to="/work-ai" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">업무지원 AI</Link>
                                    <Link to="/gov-support" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">정부지원사업</Link>
                                    <Link to="/newsletters" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">맞춤 뉴스레터</Link>

                                </>
                            )}
                            {currentOrg?.type === 'consulting' && (
                                <>
                                    <Link to="/venture-combination" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">기업/전문가 매칭</Link>
                                    <Link to="/projects" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">프로젝트 스페이스</Link>
                                    <Link to="/work-ai" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">업무지원 AI</Link>
                                    <Link to="/gov-support" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">정부지원사업</Link>
                                    <Link to="/newsletters" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">맞춤 뉴스레터</Link>

                                </>
                            )}
                            {currentOrg?.type === 'accelerator' && (
                                <>
                                    <Link to="/venture-combination" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">기업/전문가 매칭</Link>
                                    <Link to="/funds" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">펀드 스페이스</Link>
                                    <Link to="/investments" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">투자 스페이스</Link>
                                    <Link to="/projects" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">프로젝트 스페이스</Link>
                                    <Link to="/work-ai" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">업무지원 AI</Link>
                                    <Link to="/gov-support" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">정부지원사업</Link>
                                    <Link to="/newsletters" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">맞춤 뉴스레터</Link>

                                </>
                            )}
                            {currentOrg?.type === 'kocc' && (
                                <>
                                    <Link to="/matching-analysis" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">매칭 의뢰 분석</Link>
                                    <Link to="/venture-combination" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">기업/전문가 매칭</Link>
                                    <Link to="/funds" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">펀드 스페이스</Link>
                                    <Link to="/investments" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">투자 스페이스</Link>
                                    <Link to="/projects" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">프로젝트 스페이스</Link>
                                    <Link to="/work-ai" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">업무지원 AI</Link>
                                    <Link to="/gov-support" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">정부지원사업</Link>
                                    <Link to="/newsletters" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">맞춤 뉴스레터</Link>

                                </>
                            )}
                        </>
                    )}
                </nav>

                {/* Organization Menu (Moved outside the condition for cleaner structure if we want a different check, but let's do it inside or separate) */}
                {/* Actually, let's keep the existing structure but replace the Nav content based on context */}


                <div className="hidden md:flex items-center gap-4">
                    {/* Authenticated User Menu */}
                    {!isAuthenticated || !user?.id ? (
                        <>
                            <Link to="/login" className="text-sm font-medium text-slate-600 hover:text-slate-900 px-3 py-2">로그인</Link>
                            <Link to="/signup" className="text-sm font-medium bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors shadow-sm hover:shadow-md">
                                무료 시작하기
                            </Link>
                        </>
                    ) : (
                        <div className="flex items-center gap-4">
                            {/* Organization Switch Dropdown */}
                            {organizations.length > 0 && (
                                <div className="relative group">
                                    <button className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors flex items-center gap-1">
                                        조직전환
                                    </button>
                                    <div className="absolute top-full right-0 w-56 bg-white rounded-xl shadow-xl border border-slate-100 p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all transform translate-y-2 group-hover:translate-y-0 z-50">
                                        {organizations.map((org) => (
                                            <button
                                                key={org.id}
                                                onClick={() => {
                                                    selectOrg(org.id);
                                                    // Navigate to appropriate dashboard based on org type
                                                    navigate('/workspace');
                                                }}
                                                className="w-full flex items-center justify-between px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg transition-colors"
                                            >
                                                <span className="truncate">{org.name}</span>
                                                {currentOrg?.id === org.id && (
                                                    <Check size={16} className="text-primary-600 flex-shrink-0 ml-2" />
                                                )}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* User Management Dropdown */}
                            <div className="relative group">
                                <button className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors flex items-center gap-1">
                                    사용자 관리
                                </button>
                                <div className="absolute top-full right-0 w-48 bg-white rounded-xl shadow-xl border border-slate-100 p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all transform translate-y-2 group-hover:translate-y-0 z-50">
                                    <Link to="/user/profile" className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg">기본 프로필 관리</Link>
                                    <Link to="/user/ai-twin" className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg">사용자 AI 트윈 관리</Link>
                                    <Link to="/user/organizations" className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg">가입 조직/프로필 관리</Link>
                                </div>
                            </div>

                            {/* Organization Management Dropdown */}
                            {currentOrg?.role === 'admin' && (
                                <div className="relative group">
                                    <button className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors flex items-center gap-1">
                                        조직 관리
                                    </button>
                                    <div className="absolute top-full right-0 w-48 bg-white rounded-xl shadow-xl border border-slate-100 p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all transform translate-y-2 group-hover:translate-y-0 z-50">
                                        <Link to="/org/profile" className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg">기업 프로필 관리</Link>
                                        <Link to="/org/knowledge" className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg">공통 지식 관리</Link>
                                        <Link to="/org/ai-twin" className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg">기업 AI 트윈 관리</Link>
                                        <Link to="/org/plan" className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg">서비스 플랜 관리</Link>
                                        <Link to="/org/billing" className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg">결제 관리</Link>
                                        <Link to="/org/members" className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg">기업 구성원 관리</Link>
                                        <Link to="/user/organizations" className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg">기업 회원 탈퇴</Link>
                                    </div>
                                </div>
                            )}
                            <div className="w-px h-4 bg-slate-200"></div>

                            <button
                                onClick={() => {
                                    logout();
                                    navigate('/');
                                }}
                                className="text-sm font-medium text-slate-600 hover:text-red-600 transition-colors"
                            >
                                로그아웃
                            </button>
                        </div>
                    )}
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden p-2 text-slate-600"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Navigation */}
            {isMobileMenuOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-slate-100 p-4 flex flex-col gap-4 shadow-lg animate-fade-in">
                    <Link to="/intro/startup" className="text-base font-medium text-slate-600 py-2">서비스 소개</Link>
                    <Link to="/cases" className="text-base font-medium text-slate-600 py-2">활용사례</Link>
                    <Link to="/pricing" className="text-base font-medium text-slate-600 py-2">요금제</Link>
                    <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
                        <Link to="/login" className="w-full text-center text-slate-600 font-medium py-2 border border-slate-200 rounded-lg">로그인</Link>
                        <Link to="/signup" className="w-full text-center bg-primary-600 text-white font-medium py-2 rounded-lg">무료 시작하기</Link>
                    </div>
                </div>
            )}
        </header>
    );
};
