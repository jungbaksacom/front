import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { TrendingUp } from 'lucide-react';

const LoginPage = () => {
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = (provider: string) => {
        // Simulate social login delay
        setTimeout(() => {
            login('user@example.com');
            navigate('/select-org');
        }, 500);
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center px-4">
            <Link to="/" className="flex items-center gap-2 mb-8">
                <div className="bg-primary-600 text-white p-1.5 rounded-lg">
                    <TrendingUp size={24} />
                </div>
                <span className="text-2xl font-bold tracking-tight text-slate-900">C-Platform</span>
            </Link>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 w-full max-w-md text-center">
                <h1 className="text-2xl font-bold text-slate-900 mb-2">로그인</h1>
                <p className="text-slate-600 mb-8">소셜 계정으로 간편하게 시작하세요</p>

                <div className="space-y-3">
                    <button
                        onClick={() => handleLogin('kakao')}
                        className="w-full py-3 rounded-xl bg-[#FEE500] text-[#000000] font-medium hover:bg-[#FDD835] transition-colors flex items-center justify-center gap-2"
                    >
                        <div className="w-5 h-5 bg-black rounded-sm opacity-20" /> {/* Icon placeholder */}
                        카카오로 시작하기
                    </button>
                    <button
                        onClick={() => handleLogin('naver')}
                        className="w-full py-3 rounded-xl bg-[#03C75A] text-white font-medium hover:bg-[#02b351] transition-colors flex items-center justify-center gap-2"
                    >
                        <div className="w-5 h-5 bg-white rounded-sm opacity-20" />
                        네이버로 시작하기
                    </button>
                    <button
                        onClick={() => handleLogin('google')}
                        className="w-full py-3 rounded-xl bg-white border border-slate-200 text-slate-700 font-medium hover:bg-slate-50 transition-colors flex items-center justify-center gap-2"
                    >
                        <div className="w-5 h-5 bg-slate-900 rounded-sm opacity-20" />
                        Google로 시작하기
                    </button>
                </div>

                <div className="mt-8 text-sm text-slate-500">
                    로그인 시 <Link to="/terms" className="underline">이용약관</Link> 및 <Link to="/privacy" className="underline">개인정보처리방침</Link>에 동의하게 됩니다.
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
