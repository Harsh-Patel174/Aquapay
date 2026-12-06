
'use client';

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../../context/AuthContext';
import { authService } from '../../../../services/auth.service';
import logo from '../../../../../public/themes/lara-light-blue/assets/logo.jpeg';
import login_banner from '../../../../../public/themes/lara-light-blue/assets/aquapa_login_img.png';


const LoginPage = () => {
    const [mobile, setMobile] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loginMethod, setLoginMethod] = useState<'password' | 'otp'>('password');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (isAuthenticated) {
            navigate('/');
        }
    }, [isAuthenticated, navigate]);

    const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!mobile.trim()) {
            setError('Please enter your email or username');
            return;
        }

        if (loginMethod === 'password' && !password) {
            setError('Please enter your password');
            return;
        }

        if (loginMethod === 'otp') {
            setError('OTP login is not connected yet. Please use password login.');
            return;
        }

        setError('');
        setLoading(true);

        try {
            const response = await authService.login({
                mobile,
                password
            });

            login(response.data.token, response.data.user);
            navigate('/');
        } catch (err: any) {
            setError(
                err.response?.data?.error ||
                'Login failed. Please check your credentials.'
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

            {/* MAIN LOGIN CARD - SAME DIMENSIONS AS SIGNUP */}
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

                {/* RIGHT SIDE - LOGIN FORM */}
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
                            to="/signup"
                            className="
                                flex
                                items-center
                                gap-1.5
                                text-[12px]
                                text-[#64748B]
                                hover:text-[#1877F2]
                                transition-colors
                                shrink-0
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
                            Sign Up
                        </Link>
                    </header>

                    {/* LOGIN CONTENT */}
                    <main className="
                        w-full
                        max-w-[380px]
                        mx-auto
                        py-7
                        md:py-3
                        min-h-[350px]
                    ">

                        {/* HEADING */}
                        <div className="mb-6">
                            <h1 className="
                                text-[23px]
                                sm:text-[25px]
                                font-semibold
                                tracking-tight
                                text-[#071B3A]
                            ">
                                Sign In
                            </h1>

                            <p className="
                                text-[12px]
                                text-[#64748B]
                                mt-1
                            ">
                                Welcome back, enter your credentials to continue.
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

                        {/* LOGIN METHOD TOGGLE */}
                        <div className="
                            flex
                            items-center
                            w-full
                            bg-[#EFF3F9]
                            rounded-full
                            p-[4px]
                            mb-5
                        ">
                            <button
                                type="button"
                                onClick={() => {
                                    setLoginMethod('password');
                                    setError('');
                                }}
                                className={`
                                    flex-1
                                    py-[9px]
                                    rounded-full
                                    text-[12px]
                                    font-semibold
                                    transition-all
                                    duration-200
                                    ${
                                        loginMethod === 'password'
                                            ? 'bg-white text-[#1877F2] shadow-sm'
                                            : 'text-slate-600 hover:text-[#1877F2]'
                                    }
                                `}
                            >
                                Password
                            </button>

                            <button
                                type="button"
                                onClick={() => {
                                    setLoginMethod('otp');
                                    setError('');
                                }}
                                className={`
                                    flex-1
                                    py-[9px]
                                    rounded-full
                                    text-[12px]
                                    font-semibold
                                    transition-all
                                    duration-200
                                    ${
                                        loginMethod === 'otp'
                                            ? 'bg-white text-[#1877F2] shadow-sm'
                                            : 'text-slate-600 hover:text-[#1877F2]'
                                    }
                                `}
                            >
                                Login with OTP
                            </button>
                        </div>

                        {/* LOGIN FORM */}
                        <form onSubmit={handleLogin} className="space-y-[14px]">

                            {/* EMAIL / USERNAME */}
                            <div>
                                <label
                                    htmlFor="login-mobile"
                                    className="
                                        block
                                        text-[11px]
                                        font-medium
                                        text-[#263754]
                                        mb-1.5
                                    "
                                >
                                    Email or Username
                                    <span className="text-red-500">*</span>
                                </label>

                                <input
                                    id="login-mobile"
                                    type="text"
                                    value={mobile}
                                    onChange={(e) => setMobile(e.target.value)}
                                    placeholder="Enter email or username"
                                    autoComplete="username"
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

                            {/* PASSWORD / OTP */}
                            <div>
                                <label
                                    htmlFor="login-password"
                                    className="
                                        block
                                        text-[11px]
                                        font-medium
                                        text-[#263754]
                                        mb-1.5
                                    "
                                >
                                    {loginMethod === 'password' ? 'Password' : 'OTP'}
                                    <span className="text-red-500">*</span>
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
                                        id="login-password"
                                        type={
                                            loginMethod === 'otp'
                                                ? 'text'
                                                : showPassword
                                                    ? 'text'
                                                    : 'password'
                                        }
                                        value={
                                            loginMethod === 'password'
                                                ? password
                                                : undefined
                                        }
                                        onChange={(e) => {
                                            if (loginMethod === 'password') {
                                                setPassword(e.target.value);
                                            }
                                        }}
                                        placeholder={
                                            loginMethod === 'otp'
                                                ? 'Enter OTP'
                                                : 'Enter your password'
                                        }
                                        maxLength={loginMethod === 'otp' ? 6 : undefined}
                                        autoComplete="current-password"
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

                                    {loginMethod === 'password' && (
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
                                            <i className={`pi ${showPassword ? 'pi-eye' : 'pi-eye-slash'} text-sm`} />
                                        </button>
                                    )}
                                </div>
                            </div>

                            {/* FORGOT PASSWORD / RESEND OTP ROW */}
                            <div className="flex justify-end items-center pt-0.5 min-h-[18px]">
                                {loginMethod === 'password' ? (
                                    <Link
                                        to="/forgot-password"
                                        className="
                                            text-[11px]
                                            font-medium
                                            text-[#1877F2]
                                            hover:underline
                                            transition-colors
                                        "
                                    >
                                        Forgot password?
                                    </Link>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            if (!mobile.trim()) {
                                                setError('Please enter your email or username first to receive an OTP.');
                                            } else {
                                                setError('');
                                                // Resend OTP logic
                                            }
                                        }}
                                        className="
                                            text-[11px]
                                            font-medium
                                            text-[#1877F2]
                                            hover:underline
                                            transition-colors
                                            bg-transparent
                                            border-none
                                            p-0
                                            cursor-pointer
                                        "
                                    >
                                        Resend OTP?
                                    </button>
                                )}
                            </div>

                            {/* SIGN IN BUTTON */}
                            <button
                                type="submit"
                                disabled={loading}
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
                                        Signing In...
                                    </>
                                ) : (
                                    <>
                                        Sign In
                                        <i className="pi pi-sign-in text-[13px]" />
                                    </>
                                )}
                            </button>
                        </form>
                    </main>

                    {/* FOOTER - SAME AS SIGNUP */}

                </div>
            </div>
        </div>
    );
};

export default LoginPage;
