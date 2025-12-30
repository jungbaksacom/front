import { Header } from './Header';
import { Footer } from './Footer';
import { Outlet, useLocation } from 'react-router-dom';

export const Layout = () => {
    const location = useLocation();
    const isHome = location.pathname === '/';

    return (
        <div className="min-h-screen bg-slate-50 font-sans flex flex-col">
            <Header />
            <main className={`flex-1 ${isHome ? 'pt-0' : 'pt-24'}`}>
                <Outlet />
            </main>
            {!['/venture-combination', '/matching-analysis'].includes(location.pathname) && !location.pathname.startsWith('/work') && <Footer />}
        </div>
    );
};
