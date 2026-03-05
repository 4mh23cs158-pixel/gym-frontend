export default function Footer() {
    return (
        <footer className="mt-auto border-t border-gray-200 bg-white/60 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M6.5 6.5h-2a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h2" />
                                <path d="M17.5 6.5h2a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-2" />
                                <rect x="6.5" y="4" width="2" height="16" rx="1" />
                                <rect x="15.5" y="4" width="2" height="16" rx="1" />
                                <line x1="8.5" y1="12" x2="15.5" y2="12" />
                            </svg>
                        </div>
                        <span className="text-sm font-semibold text-gray-700">TrackFit</span>
                    </div>

                    <p className="text-sm text-gray-500">
                        © {new Date().getFullYear()} TrackFit — Built with{' '}
                        <span className="font-medium text-primary-600">FastAPI</span> +{' '}
                        <span className="font-medium text-accent-600">React</span>
                    </p>
                </div>
            </div>
        </footer>
    );
}
