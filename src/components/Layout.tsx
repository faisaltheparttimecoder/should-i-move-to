import { Outlet, Link, useLocation } from 'react-router-dom';

function Layout() {
    const location = useLocation();
    const isHome = location.pathname === '/';

    return (
        <div className="min-h-screen flex flex-col bg-bg">
            {/* Subtle grid background */}
            <div className="fixed inset-0 bg-grid-pattern bg-grid opacity-100 pointer-events-none" />

            <header className="relative z-10 px-4 sm:px-8 py-5 flex items-center justify-between border-b border-surface/30">
                <Link
                    to="/"
                    className="font-display text-lg sm:text-xl tracking-tight text-text hover:text-accent transition-colors duration-200"
                >
                    Should I Move To<span className="text-accent">...</span>?
                </Link>

                <nav className="flex items-center gap-5">
                    {!isHome && (
                        <Link
                            to="/"
                            className="text-sm font-body text-text-muted hover:text-text transition-colors"
                        >
                            New comparison
                        </Link>
                    )}
                    <a
                        href="https://github.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-body text-text-muted hover:text-text transition-colors"
                    >
                        About
                    </a>
                </nav>
            </header>

            <main className="relative z-10 flex-1">
                <Outlet />
            </main>

            <footer className="relative z-10 px-4 sm:px-8 py-8 border-t border-surface/30">
                <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
                    <p className="text-xs text-text-muted font-body">
                        Data from CSO, Daft.ie, HSE, Met Eireann and other public sources. Not
                        financial advice.
                    </p>
                    <p className="text-xs text-text-muted font-body">Last refreshed March 2026</p>
                </div>
            </footer>
        </div>
    );
}

export default Layout;
