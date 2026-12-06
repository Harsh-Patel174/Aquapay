
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const NotFoundPage = () => {
    const navigate = useNavigate();

    return (
        <div
            className="flex align-items-start justify-content-center min-h-screen w-full"
            style={{
                backgroundColor: '#F8FAFC',
                padding: '40px 20px',
                boxSizing: 'border-box'
            }}
        >
            <div
                className="flex flex-column align-items-center text-center w-full"
                style={{
                    maxWidth: '480px',
                    marginTop: '0px'
                }}
            >
                {/* 404 Number */}
<h1
    className="m-0 font-bold"
    style={{
        fontSize: '72px',
        lineHeight: '1.1',
        letterSpacing: '-3px',
        color: '#1877F2'
    }}
>
    404
</h1>

                {/* Heading */}
                <h2
                    className="m-0 font-semibold text-gray-900"
                    style={{
                        fontSize: '25px',
                        lineHeight: '1.4',
                        letterSpacing: '-0.5px'
                    }}
                >
                    Page Not Found
                </h2>

                {/* Description */}
                <p
                    className="text-sm text-gray-500 mt-2 mb-0"
                    style={{
                        maxWidth: '340px',
                        lineHeight: '1.6'
                    }}
                >
                    The page or transaction record you are looking for
                    doesn't exist, has been moved, or is temporarily unavailable.
                </p>

                {/* Action Buttons */}
                <div className="flex align-items-center justify-content-center flex-wrap gap-2 mt-4">

                    {/* Return to Dashboard */}
                    <Link
                        to="/"
                        className="flex align-items-center justify-content-center gap-2 border-round-lg no-underline font-semibold text-white transition-all transition-duration-200"
                        style={{
                            height: '40px',
                            padding: '0 16px',
                            backgroundColor: '#1877F2',
                            fontSize: '12px',
                            boxShadow: '0 2px 5px rgba(24,119,242,0.15)'
                        }}
                    >
                        <i className="pi pi-th-large" />
                        Return to Dashboard
                    </Link>

                    {/* Go Back */}
                    <button
                        type="button"
                        onClick={() => navigate(-1)}
                        className="flex align-items-center justify-content-center gap-2 border-1 border-gray-200 border-round-lg bg-white text-gray-700 cursor-pointer transition-all transition-duration-200"
                        style={{
                            height: '40px',
                            padding: '0 16px',
                            fontSize: '12px'
                        }}
                    >
                        <i className="pi pi-arrow-left text-gray-400" />
                        Go Back
                    </button>

                </div>
            </div>
        </div>
    );
};

export default NotFoundPage;
