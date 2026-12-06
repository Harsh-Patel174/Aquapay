
'use client';

import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../../../context/AuthContext';
import { authService } from '../../../../services/auth.service';
import login_banner from '../../../../../public/themes/lara-light-blue/assets/aquapa_login_img.png';
import logo from '../../../../../public/themes/lara-light-blue/assets/logo.jpeg'

const SignupPage = () => {
    const [mobile, setMobile] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);

    const { isAuthenticated } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (isAuthenticated) {
            navigate('/');
        }
    }, [isAuthenticated, navigate]);

    const handleSignup = async () => {
        if (!mobile.trim() || !password) {
            setError('Please enter mobile number and password');
            return;
        }

        setError('');
        setLoading(true);

        try {
            await authService.signup({
                mobile,
                email,
                password,
            });

            setSuccess(true);

            setTimeout(() => {
                navigate('/login');
            }, 2000);
        } catch (err: any) {
            setError(
                err.response?.data?.error ||
                'Registration failed. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="
            min-h-screen
            w-full
            flex
            items-center
            justify-center
            p-3
            sm:p-5
        ">
            {/* MAIN SIGNUP CARD */}
            <div className="
                w-full
                max-w-[1200px]
                md:w-[85vw]
                h-auto
                md:h-[85vh]
                md:min-h-[460px]
                md:max-h-[700px]
                bg-white
                rounded-[22px]
                overflow-hidden
                flex
                flex-col
                md:flex-row
                shadow-[0_20px_70px_rgba(0,0,0,0.25)]
            ">

                {/* LEFT SIDE - PROMOTIONAL IMAGE */}
                <div className="
                    hidden
                    md:flex
                    md:w-1/2
                    shrink-0
                    relative
                    overflow-hidden
                    bg-[#001438]
                ">
                    <img
                        src={login_banner}
                        alt="AquaPay - Smart Payments, Seamless Future"
                        className="
                            absolute
                            inset-0
                            w-full
                            h-full
                            object-cover
                            object-center
                        "
                    />
                </div>

                {/* RIGHT SIDE - SIGNUP FORM */}
                <div className="
                    w-full
                    md:w-1/2
                    min-w-0
                    flex
                    flex-col
                    justify-between
                    bg-white
                    px-6
                    py-7
                    sm:px-10
                    sm:py-8
                    md:px-8
                    md:py-8
                    lg:px-10
                    xl:px-12
                ">

                    {/* HEADER */}
                    <header className="
                        w-full
                        max-w-[380px]
                        mx-auto
                        flex
                        items-center
                        justify-between
                    ">
                        <div className="flex items-center min-w-0 flex-1">
                            <img
                                src={logo}
                                alt="AquaPay"
                                className="
  block
w-auto
h-12
sm:h-14
md:h-16
lg:h-14
xl:h-16
max-w-[150px]
sm:max-w-[170px]
lg:max-w-[190px]
xl:max-w-[210px]
object-contain
object-left
shrink
                                "
                            />
                            </div>

                        <Link
                            to="/login"
                            className="
                                flex
                                items-center
                                gap-1.5
                                text-[12px]
                                text-[#64748B]
                                hover:text-[#1877F2]
                                transition-colors
                            "
                        >
                            <svg
                                className="w-[14px] h-[14px]"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeWidth="1.7"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M16 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2m6-10a4 4 0 100-8 4 4 0 000 8z"
                                />
                            </svg>
                            Sign In
                        </Link>
                    </header>

                    {/* SIGNUP FORM CONTENT */}
                    <main className="
                        w-full
                        max-w-[380px]
                        mx-auto
                        py-7
                        md:py-3
                    ">
                        <div className="mb-6">
                            <h1 className="
                                text-[23px]
                                sm:text-[25px]
                                font-semibold
                                tracking-tight
                                text-[#071B3A]
                            ">
                                Sign Up
                            </h1>

                            <p className="
                                text-[12px]
                                text-[#64748B]
                                mt-1
                            ">
                                Enter your details to create your merchant account.
                            </p>
                        </div>

                        {/* ERROR MESSAGE */}
                        {error && (
                            <div className="
                                mb-4
                                p-3
                                rounded-lg
                                bg-red-50
                                border
                                border-red-100
                                text-red-600
                                text-xs
                            ">
                                {error}
                            </div>
                        )}

                        {/* SUCCESS MESSAGE */}
                        {success && (
                            <div className="
                                mb-4
                                p-3
                                rounded-lg
                                bg-green-50
                                border
                                border-green-100
                                text-green-700
                                text-xs
                            ">
                                Registration successful! Redirecting to login...
                            </div>
                        )}

                        <div className="space-y-[14px]">

                           {/* EMAIL ADDRESS */}
                            <div>
                                <label
                                    htmlFor="email"
                                    className="
                                        block
                                        text-[11px]
                                        font-medium
                                        text-[#263754]
                                        mb-1.5
                                    "
                                >
                                    Email Address <span className="text-red-500">*</span>
                                </label>

                                <input
                                    id="email"
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter email address"
                                    autoComplete="email"
                                    className="
                                        w-full
                                        h-[42px]
                                        px-4
                                        rounded-full
                                        border
                                        border-[#DCE5F2]
                                        bg-white
                                        focus:border-[#1877F2]
                                        outline-none
                                        text-[12px]
                                        text-[#263754]
                                        placeholder:text-[#94A3B8]
                                        transition-colors
                                    "
                                />
                            </div>

                            {/* MOBILE NUMBER */}
                            <div>
                                <label
                                    htmlFor="mobile"
                                    className="
                                        block
                                        text-[11px]
                                        font-medium
                                        text-[#263754]
                                        mb-1.5
                                    "
                                >
                                    Mobile Number <span className="text-red-500">*</span>
                                </label>

                                <input
                                    id="mobile"
                                    type="tel"
                                    value={mobile}
                                    onChange={(e) => setMobile(e.target.value)}
                                    placeholder="Enter mobile number"
                                    autoComplete="tel"
                                    className="
                                        w-full
                                        h-[42px]
                                        px-4
                                        rounded-full
                                        border
                                        border-[#DCE5F2]
                                        bg-white
                                        focus:border-[#1877F2]
                                        outline-none
                                        text-[12px]
                                        text-[#263754]
                                        placeholder:text-[#94A3B8]
                                        transition-colors
                                    "
                                />
                            </div>

                            {/* PASSWORD */}
                            <div>
                                <label
                                    htmlFor="password"
                                    className="
                                        block
                                        text-[11px]
                                        font-medium
                                        text-[#263754]
                                        mb-1.5
                                    "
                                >
                                    Password <span className="text-red-500">*</span>
                                </label>

                                <div className="
                                    h-[42px]
                                    w-full
                                    flex
                                    items-center
                                    rounded-full
                                    border
                                    border-[#DCE5F2]
                                    bg-white
                                    overflow-hidden
                                    focus-within:border-[#1877F2]
                                    transition-colors
                                ">
                                    <input
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="Create a strong password"
                                        autoComplete="new-password"
                                        className="
                                            w-full
                                            h-full
                                            px-4
                                            text-[12px]
                                            text-[#263754]
                                            placeholder:text-[#94A3B8]
                                            outline-none
                                            bg-transparent
                                        "
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="
                                            px-3
                                            text-[#94A3B8]
                                            hover:text-[#1877F2]
                                            transition-colors
                                        "
                                        aria-label={
                                            showPassword
                                                ? 'Hide password'
                                                : 'Show password'
                                        }
                                    >
                                        {showPassword ? (
                                            <svg
                                                className="w-[15px] h-[15px]"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeWidth="1.7"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8M9.9 5.2A10.5 10.5 0 0112 5c5 0 9 7 9 7s-1.1 1.9-3 3.5M6.2 6.2C4.1 7.7 3 12 3 12c4 7 9 7 9 7 1.2 0 2.3-.3 3.3-.8"
                                                />
                                            </svg>
                                        ) : (
                                            <svg
                                                className="w-[15px] h-[15px]"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeWidth="1.7"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zm10-3a3 3 0 100 6 3 3 0 000-6z"
                                                />
                                            </svg>
                                        )}
                                    </button>
                                </div>

                                
                                
                            </div>
                            

                            {/* confirm  Password*/}
                            <div>
                                <label
                                    htmlFor="password"
                                    className="
                                        block
                                        text-[11px]
                                        font-medium
                                        text-[#263754]
                                        mb-1.5
                                    "
                                >
                                   Confirm Password <span className="text-red-500">*</span>
                                </label>

                                <div className="
                                    h-[42px]
                                    w-full
                                    flex
                                    items-center
                                    rounded-full
                                    border
                                    border-[#DCE5F2]
                                    bg-white
                                    overflow-hidden
                                    focus-within:border-[#1877F2]
                                    transition-colors
                                ">
                                    <input
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="Confirm Password"
                                        autoComplete="new-password"
                                        className="
                                            w-full
                                            h-full
                                            px-4
                                            text-[12px]
                                            text-[#263754]
                                            placeholder:text-[#94A3B8]
                                            outline-none
                                            bg-transparent
                                        "
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="
                                            px-3
                                            text-[#94A3B8]
                                            hover:text-[#1877F2]
                                            transition-colors
                                        "
                                        aria-label={
                                            showPassword
                                                ? 'Hide password'
                                                : 'Show password'
                                        }
                                    >
                                        {showPassword ? (
                                            <svg
                                                className="w-[15px] h-[15px]"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeWidth="1.7"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8M9.9 5.2A10.5 10.5 0 0112 5c5 0 9 7 9 7s-1.1 1.9-3 3.5M6.2 6.2C4.1 7.7 3 12 3 12c4 7 9 7 9 7 1.2 0 2.3-.3 3.3-.8"
                                                />
                                            </svg>
                                        ) : (
                                            <svg
                                                className="w-[15px] h-[15px]"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeWidth="1.7"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zm10-3a3 3 0 100 6 3 3 0 000-6z"
                                                />
                                            </svg>
                                        )}
                                    </button>
                                </div>

                                
                                
                            </div>




                            {/* TERMS AND CONDITIONS */}
                            <div className="flex items-center gap-2 pt-0.5">
                                <input
                                    id="terms"
                                    type="checkbox"
                                    className="
                                        w-[13px]
                                        h-[13px]
                                        accent-[#1877F2]
                                        cursor-pointer
                                        shrink-0
                                    "
                                />

                                <label
                                    htmlFor="terms"
                                    className="
                                        text-[10px]
                                        text-[#64748B]
                                        cursor-pointer
                                    "
                                >
                                    I agree to the{' '}
                                    <a
                                        href="#terms"
                                        className="text-[#1877F2] hover:underline"
                                    >
                                        Terms of Service
                                    </a>
                                    {' & '}
                                    <a
                                        href="#privacy"
                                        className="text-[#1877F2] hover:underline"
                                    >
                                        Privacy Policy
                                    </a>
                                </label>
                            </div>

                            {/* SIGNUP BUTTON */}
                            <button
                                type="button"
                                onClick={handleSignup}
                                disabled={loading || success}
                                className="
                                    w-full
                                    h-[43px]
                                    mt-1
                                    rounded-full
                                    bg-[#1877F2]
                                    hover:bg-[#0866D9]
                                    text-white
                                    text-[12px]
                                    font-semibold
                                    flex
                                    items-center
                                    justify-center
                                    gap-2
                                    transition-all
                                    duration-200
                                    disabled:opacity-60
                                    disabled:cursor-not-allowed
                                "
                            >
                                {loading ? (
                                    <>
                                        <span className="
                                            w-4
                                            h-4
                                            border-2
                                            border-white/40
                                            border-t-white
                                            rounded-full
                                            animate-spin
                                        " />
                                        Creating Account...
                                    </>
                                ) : (
                                    <>
                                        Sign Up

                                        <svg
                                            className="w-[14px] h-[14px]"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeWidth="1.8"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d="M5 12h14m-6-6l6 6-6 6"
                                            />
                                        </svg>
                                    </>
                                )}
                            </button>
                        </div>
                    </main>

                    {/* FOOTER */}

                </div>
            </div>
        </div>
    );
};

export default SignupPage;
