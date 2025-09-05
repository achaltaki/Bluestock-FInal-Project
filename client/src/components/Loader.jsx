import React, { useEffect, useState } from 'react';
import logo from '../assets/logo/logo.png';

const Loader = ({ onComplete }) => {
    const [loadingWidth, setLoadingWidth] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setLoadingWidth((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    onComplete?.();
                    return 100;
                }
                return prev + 1;
            });
        }, 30);
        return () => clearInterval(interval);
    }, [onComplete]);

    return (
        <div className={`fixed inset-0 flex flex-col items-center justify-center bg-white bg-opacity-75 z-50 transition-opacity duration-500 ${loadingWidth === 100 ? 'opacity-0' : 'opacity-100'}`}>
            <img src={logo} alt="Loading..." className="w-50 mb-4 h-10 h-10" />
            <div className="w-20 h-2 bg-gray-300 rounded mb-4">
                <div
                    className="h-full bg-purple-600 transition-all duration-300"
                    style={{ width: `${loadingWidth}%` }}
                />
            </div>
            <span className="mt-4 text-lg text-gray-700" role="status" aria-live="polite">
                Loading...
            </span>
        </div>
    );
};

export default Loader;
