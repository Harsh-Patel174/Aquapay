
import React, {
    forwardRef,
    useContext,
    useEffect,
    useImperativeHandle,
    useRef,
    useState
} from 'react';

import { useLocation, useNavigate } from 'react-router-dom';
import { AppTopbarRef } from '@/types';
import { LayoutContext } from './context/layoutcontext';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';


import logo from '../../public/themes/lara-light-blue/assets/logo.jpeg';

const searchPages = [
    {
        label: 'All Transaction Report',
        description: 'View consolidated transaction history',
        path: '/reports/all-transactions',
        keywords: 'dashboard transaction report history all'
    },
    {
        label: 'Payout Report',
        description: 'View IMPS, NEFT and RTGS payouts',
        path: '/reports/payout',
        keywords: 'payout report bank transfer disbursal imps neft'
    },
    {
        label: 'Creditcard Offline Report',
        description: 'Offline EDC swipe transaction reports',
        path: '/reports/creditcard-offline',
        keywords: 'credit card offline swipe slip edc'
    },
    {
        label: 'Creditcard Payment Report',
        description: 'Credit card bill payments & BBPS settlements',
        path: '/reports/creditcard-payment',
        keywords: 'credit card bill payment report settlement'
    },
    {
        label: 'Creditcard Gateway Report',
        description: 'Online PG card collections and MDR report',
        path: '/reports/creditcard-gateway',
        keywords: 'gateway mdr razorpay payu credit card online'
    },
    {
        label: 'POS Report',
        description: 'Point of sale terminal swipe audit',
        path: '/reports/pos',
        keywords: 'pos terminal swipe sales machine report'
    },
    {
        label: 'POS Report Request',
        description: 'POS hardware and statement service tickets',
        path: '/reports/pos-request',
        keywords: 'pos request paper roll chargeback ticket'
    },
    {
        label: 'Rupay UPI Report',
        description: 'RuPay Credit on UPI & QR transactions',
        path: '/reports/rupay-upi',
        keywords: 'rupay upi qr payment report'
    },
    {
        label: 'Credit Card Bill',
        description: 'Pay a credit card bill',
        path: '/Creditcards',
        keywords: 'credit card payment'
    },
    {
        label: 'RuPay UPI',
        description: 'Make a payment with RuPay UPI',
        path: '/RupayUpi',
        keywords: 'rupay upi payment'
    },
    {
        label: 'Add Money',
        description: 'Add funds to your wallet',
        path: '/AddMoney',
        keywords: 'wallet funds top up'
    },
    {
        label: 'Main Ledger',
        description: 'Account passbook, credit/debit records & balance history',
        path: '/account/main-ledger',
        keywords: 'main ledger account statement passbook balance credit debit'
    },
    {
        label: 'Settlement Ledger',
        description: 'Settlement payout cycles, bank credits & MDR deductions',
        path: '/account/settlement-ledger',
        keywords: 'settlement ledger payout bank account statement utr mdr'
    },
    {
        label: 'My Profile',
        description: 'Manage personal, business & KYC information',
        path: '/profile',
        keywords: 'profile my profile account business kyc settings bank password'
    },
    {
        label: 'Charges & Slabs',
        description: 'View MDR charges, gateway fees & retailer commission',
        path: '/charges',
        keywords: 'charges commission slab mdr fee pricing pricing schedule'
    },
    {
        label: 'Help Center',
        description: 'Knowledgebase, FAQs, guides & troubleshooting',
        path: '/support/help',
        keywords: 'help center faq guides question answer troubleshooting documentation'
    },
    {
        label: 'Contact Support',
        description: 'Raise support ticket, toll-free helpline & grievance',
        path: '/support/contact',
        keywords: 'contact support ticket helpline email phone grievance dispute complaint'
    }
];

const AppTopbar = forwardRef<AppTopbarRef>((props, ref) => {
    const { onMenuToggle } = useContext(LayoutContext);
    const { user, logout } = useAuth();

    const userName = (user as any)?.name || 'Harsh Patel';
    const userRole = (user as any)?.role
        ? String((user as any).role).charAt(0).toUpperCase() + String((user as any).role).slice(1)
        : 'Retailer';

    const getInitials = (name: string) => {
        if (!name) return 'HA';
        const parts = name.trim().split(/\s+/);
        if (parts.length >= 2) {
            return (parts[0][0] + parts[1][0]).toUpperCase();
        }
        return name.slice(0, 2).toUpperCase();
    };

    const userInitials = getInitials(userName);

    const navigate = useNavigate();
    const location = useLocation();

    const menubuttonRef = useRef<HTMLButtonElement>(null);
    const topbarmenuRef = useRef<HTMLDivElement>(null);
    const topbarmenubuttonRef = useRef<HTMLButtonElement>(null);

    const profileRef = useRef<HTMLDivElement>(null);
    const notificationRef = useRef<HTMLDivElement>(null);
    const searchRef = useRef<HTMLDivElement>(null);

    const [profileOpen, setProfileOpen] = useState(false);
    const [notificationsOpen, setNotificationsOpen] = useState(false);
    const [hasUnreadNotifications, setHasUnreadNotifications] = useState(true);
    const [activeTab, setActiveTab] = useState('profile');

    const [searchQuery, setSearchQuery] = useState('');
    const [searchOpen, setSearchOpen] = useState(false);

    const searchResults = searchPages.filter((page) => {
        const searchableText =
            `${page.label} ${page.description} ${page.keywords}`.toLowerCase();

        const terms = searchQuery.trim().toLowerCase().split(/\s+/).filter(Boolean);

        return terms.every((term) => searchableText.includes(term));
    });

    useEffect(() => {
        setSearchOpen(false);
        setSearchQuery('');
    }, [location.pathname]);

    const selectSearchResult = (path: string) => {
        setSearchQuery('');
        setSearchOpen(false);
        navigate(path);
    };

    const handleSearchSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (searchResults.length > 0) {
            selectSearchResult(searchResults[0].path);
        }
    };

    useImperativeHandle(ref, () => ({
        menubutton: menubuttonRef.current,
        topbarmenu: topbarmenuRef.current,
        topbarmenubutton: topbarmenubuttonRef.current
    }));

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (!(event.target instanceof Node)) return;

            if (profileRef.current && !profileRef.current.contains(event.target)) {
                setProfileOpen(false);
            }

            if (notificationRef.current && !notificationRef.current.contains(event.target)) {
                setNotificationsOpen(false);
            }

            if (searchRef.current && !searchRef.current.contains(event.target)) {
                setSearchOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <>
            <style>{`

                /* =========================================
                   FIXED NAVBAR
                ========================================= */

.layout-topbar.app-topbar {
    position: fixed !important;
    top: 0;
    left: 0;
    right: 0;

    display: flex;
    align-items: center;
    justify-content: space-between;

    width: 100%;
    height: 62px;
    min-height: 62px;

    gap: 18px;
    padding: 0 24px;
    box-sizing: border-box;

    background: #FFFFFF;
    border-bottom: 1px solid #E9EDF3;

    /* Navbar shadow removed */
    box-shadow: none;

    z-index: 1100;
}

                /* Desktop content spacing */

                @media (min-width: 769px) {
                    .layout-main-container {
                        padding-top: 5.25rem !important;
                    }

                    .layout-sidebar {
                        top: 62px !important;
                        left: 0 !important;
                        height: calc(100vh - 62px) !important;
                    }
                }

                /* =========================================
                   LEFT SECTION
                ========================================= */

                .app-topbar-left {
                    display: flex;
                    align-items: center;
                    gap: 14px;

                    flex-shrink: 0;
                    min-width: 0;
                    order: 1;
                }

                .app-topbar-menu-btn {
                    display: flex !important;
                    align-items: center;
                    justify-content: center;

                    width: 38px;
                    height: 38px;
                    min-width: 38px;

                    border: 1px solid #E5EAF1 !important;
                    border-radius: 50%;

                    background: #FFFFFF !important;
                    color: #64748B !important;

                    cursor: pointer;
                    transition: all 0.2s ease;
                }

                .app-topbar-menu-btn:hover {
                    background: #EFF6FF !important;
                    border-color: #BFDBFE !important;
                    color: #2563EB !important;
                }

                .app-topbar-menu-btn i {
                    font-size: 19px;
                }

                .app-topbar-logo {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                }

                .app-topbar-logo img {
                    display: block;
                    width: 140px;
                    height: 44px;
                    max-width: 100%;
                    object-fit: contain;
                }

                /* =========================================
                   SEARCH
                ========================================= */

                .app-topbar-search {
                    position: relative;

                    width: 100%;
                    max-width: 390px;
                    min-width: 180px;

                    flex: 1 1 300px;
                    order: 2;

                    margin: 0 auto;
                    z-index: 1002;
                }

                .app-topbar-search form {
                    width: 100%;
                    margin: 0;
                }

                .app-topbar-search input {
                    display: block;
                    width: 100%;
                    height: 38px;

                    box-sizing: border-box;
                    padding: 0 14px;

                    border: 1px solid #DCE2EA;
                    border-radius: 10px;

                    outline: none;
                    background: #F8FAFC;
                    color: #1F2937;

                    font-size: 14px;
                    transition: all 0.2s ease;
                }

                .app-topbar-search input::placeholder {
                    color: #9CA3AF;
                }

                .app-topbar-search input:focus {
                    background: #FFFFFF;
                    border-color: #60A5FA;
                    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.08);
                }

                .app-search-results {
                    position: absolute;
                    top: calc(100% + 8px);
                    left: 0;
                    right: 0;

                    z-index: 1300;

                    background: #FFFFFF;
                    border: 1px solid #E5E7EB;
                    border-radius: 12px;

                    box-shadow: 0 12px 30px rgba(15, 23, 42, 0.12);
                    overflow: hidden;
                }

                .app-search-result {
                    display: flex;
                    flex-direction: column;
                    align-items: flex-start;

                    width: 100%;
                    padding: 12px 14px;

                    border: none;
                    background: #FFFFFF;

                    text-align: left;
                    cursor: pointer;
                    transition: background 0.15s ease;
                }

                .app-search-result:hover {
                    background: #F8FAFC;
                }

                /* =========================================
                   RIGHT SECTION
                ========================================= */

                .app-topbar-right {
                    position: relative !important;

                    display: flex !important;
                    align-items: center;
                    justify-content: flex-end;

                    width: auto !important;
                    height: auto !important;

                    flex: 0 0 auto;
                    flex-shrink: 0;

                    order: 3;
                    margin: 0 !important;
                    padding: 0 !important;

                    transform: none !important;
                    visibility: visible !important;
                    opacity: 1 !important;

                    background: transparent !important;
                    box-shadow: none !important;
                    border: none !important;

                    z-index: 1001;
                }

                .app-topbar-right-content {
                    display: flex;
                    align-items: center;
                    justify-content: flex-end;
                    gap: 16px;
                    white-space: nowrap;
                }

                /* Wallet */

                .app-wallet-btn {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;

                    width: 160px;
                    height: 38px;
                    padding: 0 12px;

                    border: 1px solid #3B82F6;
                    border-radius: 9999px;

                    background: #F5F9FF;
                    color: #2563EB;

                    font-size: 16px;
                    font-weight: 700;
                    white-space: nowrap;

                    cursor: pointer;
                    transition: all 0.2s ease;
                }

                .app-wallet-btn:hover {
                    background: #EFF6FF;
                    box-shadow: 0 3px 10px rgba(37, 99, 235, 0.10);
                }

                .app-wallet-btn i {
                    font-size: 17px;
                }

                /* Header icons */

                .app-header-icon-btn {
                    position: relative;

                    display: flex !important;
                    align-items: center;
                    justify-content: center;

                    width: 38px;
                    height: 38px;

                    border: none !important;
                    border-radius: 50%;

                    background: transparent !important;
                    color: #64748B !important;

                    cursor: pointer;
                    transition: all 0.2s ease;
                }

                .app-header-icon-btn:hover {
                    background: #F1F5F9 !important;
                    color: #2563EB !important;
                }

                .app-header-icon-btn > i {
                    font-size: 20px;
                }

                .app-notification-badge {
                    position: absolute;
                    top: -1px;
                    right: -1px;

                    display: flex;
                    align-items: center;
                    justify-content: center;

                    width: 19px;
                    height: 19px;

                    border: 2px solid #FFFFFF;
                    border-radius: 50%;

                    background: #EF4444;
                    color: #FFFFFF;

                    font-size: 10px;
                    font-weight: 700;
                }

                /* Profile Pill Button */

                .app-profile-btn {
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;

                    height: 38px;
                    padding: 2px 12px 2px 3px;

                    border: 1px solid #E2E8F0;
                    border-radius: 9999px;

                    background: #FFFFFF;
                    color: #0F172A;

                    cursor: pointer;
                    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
                    box-shadow: none;
                    user-select: none;
                }

                .app-profile-btn:hover {
                    background: #F8FAFC;
                    border-color: #CBD5E1;
                    box-shadow: none;
                }

                .app-profile-btn.active {
                    border-color: #3B82F6;
                    box-shadow: none;
                }

                .app-profile-avatar-wrapper {
                    position: relative;
                    width: 32px;
                    height: 32px;
                    flex-shrink: 0;
                }

                .app-profile-avatar {
                    width: 100%;
                    height: 100%;
                    border-radius: 50%;
                    background: #2563EB;
                    color: #FFFFFF;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 12.5px;
                    font-weight: 700;
                    letter-spacing: 0.5px;
                }

                .app-profile-info {
                    display: flex;
                    flex-direction: column;
                    align-items: flex-start;
                    text-align: left;
                    line-height: 1.25;
                }

                .app-profile-name {
                    font-size: 12.5px;
                    font-weight: 700;
                    color: #0F172A;
                    margin: 0;
                    white-space: nowrap;
                    letter-spacing: -0.01em;
                }

                .app-profile-role {
                    font-size: 11px;
                    font-weight: 500;
                    color: #64748B;
                    margin: 1px 0 0 0;
                    white-space: nowrap;
                }

                .app-profile-chevron {
                    color: #64748B;
                    font-size: 11px;
                    margin-left: 2px;
                    transition: transform 0.2s ease, color 0.2s ease;
                    flex-shrink: 0;
                }

                .app-profile-btn:hover .app-profile-chevron {
                    color: #1E293B;
                }

                .app-profile-chevron.rotated {
                    transform: rotate(180deg);
                }

                /* =========================================
                   DROPDOWNS
                ========================================= */

                .app-topbar-dropdown {
                    position: absolute;
                    top: calc(100% + 12px);
                    right: 0;

                    z-index: 1300;

                    background: #FFFFFF;
                    border: 1px solid #E5E7EB;
                    border-radius: 13px;

                    box-shadow: 0 12px 30px rgba(15, 23, 42, 0.12);
                    overflow: hidden;
                }

                .app-notification-dropdown {
                    box-sizing: border-box;
                    width: min(390px, calc(100vw - 24px));
                    max-width: calc(100vw - 24px);
                    white-space: normal;
                }

                .app-notification-content {
                    flex: 1;
                    min-width: 0;
                    overflow-wrap: anywhere;
                }

                .app-notification-content h3,
                .app-notification-content p {
                    white-space: normal;
                    overflow-wrap: anywhere;
                }

                .app-profile-dropdown {
                    width: 300px;
                    max-width: calc(100vw - 24px);
                }

                /* =========================================
                   TABLET
                ========================================= */

                @media (max-width: 1100px) {
                    .layout-topbar.app-topbar {
                        gap: 14px;
                        padding: 0 18px;
                    }

                    .app-topbar-logo img {
                        width: 140px;
                        height: 52px;
                    }

                    .app-topbar-search {
                        max-width: 320px;
                    }

                    .app-topbar-right-content {
                        gap: 10px;
                    }

                    .app-wallet-btn {
                        width: 145px;
                        font-size: 16px;
                    }
                }

                /* =========================================
                   MOBILE / TABLET
                ========================================= */

                @media (max-width: 768px) {

                    .layout-topbar.app-topbar {
                        display: flex !important;
                        position: fixed !important;

                        top: 0;
                        left: 0;
                        right: 0;

                        align-items: center;
                        justify-content: space-between;

                        width: 100%;
                        height: auto !important;
                        min-height: 0 !important;

                        padding: 10px 16px !important;
                        gap: 10px;

                        flex-wrap: wrap !important;
                    }

                    /* First row: hamburger and logo */

                    .app-topbar-left {
                        order: 1;
                        flex: 1 1 auto;
                        min-width: 0;
                        gap: 10px;
                    }

                    .app-topbar-menu-btn {
                        width: 40px;
                        height: 40px;
                        min-width: 40px;
                    }

                    .app-topbar-logo img {
                        width: 135px;
                        height: 46px;
                    }

                    /* First row: wallet, notification, profile */

                    .app-topbar-right {
                        display: flex !important;

                        position: relative !important;
                        top: auto !important;
                        right: auto !important;
                        left: auto !important;

                        width: auto !important;
                        height: auto !important;

                        flex: 0 0 auto !important;
                        order: 2;
                        z-index: 1003 !important;

                        margin: 0 !important;
                        padding: 0 !important;

                        transform: none !important;
                        visibility: visible !important;
                        opacity: 1 !important;

                        background: transparent !important;
                        box-shadow: none !important;
                    }

                    .app-topbar-right-content {
                        display: flex !important;
                        align-items: center;
                        gap: 8px;
                    }

                    .app-wallet-btn {
                        width: auto;
                        min-width: 112px;
                        height: 40px;

                        padding: 0 10px;
                        gap: 7px;

                        font-size: 15px;
                    }

                    .app-wallet-btn i {
                        font-size: 17px;
                    }

                    .app-header-icon-btn {
                        width: 38px;
                        height: 38px;
                    }

                    .app-profile-btn {
                        height: 38px;
                        padding: 2px 10px 2px 3px;
                        gap: 8px;
                    }

                    .app-profile-avatar-wrapper {
                        width: 32px;
                        height: 32px;
                    }

                    .app-profile-avatar {
                        font-size: 12px;
                    }

                    .app-profile-name {
                        font-size: 12px;
                    }

                    .app-profile-role {
                        font-size: 10px;
                    }

                    /* Second row: search */

                    .app-topbar-search {
                        position: relative !important;
                        display: block !important;

                        order: 3;
                        flex: 0 0 100% !important;

                        width: 100% !important;
                        max-width: none !important;
                        min-width: 0 !important;

                        margin: 2px 0 0 !important;
                        z-index: 1002;
                    }

                    .app-topbar-search input {
                        height: 40px;
                    }

                    /*
                     * SIDEBAR:
                     * Starts below the first navbar row.
                     * Covers the search bar when opened.
                     */

                    .layout-sidebar {
                        position: fixed !important;

                        top: 70px !important;
                        bottom: 0 !important;

                        height: calc(100dvh - 70px) !important;
                        max-height: calc(100dvh - 70px) !important;

                        overflow-x: hidden !important;
                        overflow-y: auto !important;
                        overscroll-behavior-y: contain;
                        -webkit-overflow-scrolling: touch;
                        z-index: 1200 !important;
                    }

                    .layout-main-container {
                        padding-top: 138px !important;
                    }
                }

                /* =========================================
                   SMALL MOBILE
                ========================================= */

                @media (max-width: 480px) {

                    .layout-topbar.app-topbar {
                        padding: 9px 12px !important;
                        gap: 9px;
                    }

                    .app-topbar-left {
                        gap: 8px;
                    }

                    .app-topbar-menu-btn {
                        width: 36px;
                        height: 36px;
                        min-width: 36px;
                    }

                    .app-topbar-menu-btn i {
                        font-size: 17px;
                    }

                    .app-topbar-logo img {
                        width: 112px;
                        height: 40px;
                    }

                    .app-topbar-right {
                        flex: 0 0 auto !important;
                        width: auto !important;
                        position: relative !important;
                    }

                    .app-topbar-right-content {
                        gap: 5px;
                    }

                    .app-wallet-btn {
                        min-width: auto;
                        width: auto;
                        height: 36px;

                        padding: 0 9px;
                        gap: 6px;

                        font-size: 13px;
                        border-radius: 9999px;
                    }

                    .app-wallet-btn i {
                        font-size: 15px;
                    }

                    .app-header-icon-btn {
                        width: 34px;
                        height: 34px;
                    }

                    .app-header-icon-btn > i {
                        font-size: 17px;
                    }

                    .app-profile-btn {
                        width: 34px;
                        height: 34px;
                        padding: 0;
                        border-radius: 50%;
                        justify-content: center;
                    }

                    .app-profile-avatar-wrapper {
                        width: 30px;
                        height: 30px;
                    }

                    .app-profile-avatar {
                        font-size: 11px;
                    }

                    .app-profile-info,
                    .app-profile-chevron {
                        display: none;
                    }

                    .app-notification-badge {
                        width: 17px;
                        height: 17px;
                        font-size: 9px;
                    }

                    .app-topbar-search {
                        margin-top: 2px !important;
                    }

                    .app-topbar-search input {
                        height: 38px;
                        font-size: 13px;
                    }

                    .layout-sidebar {
                        top: 70px !important;
                        height: calc(100dvh - 70px) !important;
                        max-height: calc(100dvh - 70px) !important;
                        z-index: 1200 !important;
                    }

                    .app-notification-dropdown {
                        position: fixed;
                        top: 72px;
                        right: 12px;

                        width: calc(100vw - 24px);
                        max-width: none;
                    }

                    .app-profile-dropdown {
                        right: 0;
                        width: 280px;
                    }
                }

                /* =========================================
                   VERY SMALL MOBILE
                ========================================= */

                @media (max-width: 350px) {

                    .app-topbar-logo img {
                        width: 92px;
                    }

                    .app-wallet-btn {
                        padding: 0 7px;
                        font-size: 12px;
                    }

                    .app-topbar-right-content {
                        gap: 3px;
                    }
                }

            `}</style>

            <div className="layout-topbar app-topbar">

                {/* LEFT SECTION */}

                <div className="app-topbar-left">

                    <button
                        ref={menubuttonRef}
                        type="button"
                        className="p-link app-topbar-menu-btn"
                        onClick={onMenuToggle}
                        aria-label="Toggle sidebar"
                    >
                        <i className="pi pi-bars" />
                    </button>

                    <div className="app-topbar-logo">
                    <Link to="/">
                        
                        <img src={logo} alt="AquaPay" />
                    </Link>
                    </div>

                </div>

                {/* RIGHT SECTION */}

                <div
                    ref={topbarmenuRef}
                    className="app-topbar-right"
                >

                    <div className="app-topbar-right-content">

                        {/* WALLET */}

                        <button
                            type="button"
                            className="app-wallet-btn"
                            title="Wallet Balance"
                        >
                            <i className="pi pi-wallet" />
                            <span>₹ 0.00</span>
                        </button>

                        {/* NOTIFICATIONS */}

                        <div className="relative" ref={notificationRef}>

                            <button
                                type="button"
                                className="p-link app-header-icon-btn"
                                title="Notifications"
                                aria-label="Notifications"
                                aria-expanded={notificationsOpen}
                                onClick={() => {
                                    setNotificationsOpen(!notificationsOpen);
                                    setProfileOpen(false);
                                }}
                            >
                                <i className="pi pi-bell" />

                                {hasUnreadNotifications && (
                                    <span className="app-notification-badge">
                                        1
                                    </span>
                                )}
                            </button>

                            {notificationsOpen && (
                                <div className="app-topbar-dropdown app-notification-dropdown">

                                    <div className="flex align-items-center justify-content-between px-3 py-3 border-bottom-1 border-gray-100">

                                        <div className="flex align-items-center gap-2">
                                            <h2 className="text-base font-semibold text-gray-900 m-0">
                                                Notifications
                                            </h2>

                                            {hasUnreadNotifications && (
                                                <span className="text-xs font-medium text-green-700 bg-green-50 border-round-2xl px-2 py-1">
                                                    1 New
                                                </span>
                                            )}
                                        </div>

                                        <button
                                            type="button"
                                            className="flex align-items-center gap-1 border-none bg-transparent text-sm text-blue-500 cursor-pointer"
                                            onClick={() => setHasUnreadNotifications(false)}
                                        >
                                            <i className="pi pi-check" />
                                            Mark read
                                        </button>

                                    </div>

                                    {/* Notification 1 */}

                                    <div className="flex gap-3 px-3 py-3 border-bottom-1 border-gray-100">

                                        <div
                                            className="flex align-items-center justify-content-center border-circle bg-green-50 text-green-500 flex-shrink-0 mt-1"
                                            style={{ width: '34px', height: '34px' }}
                                        >
                                            <i className="pi pi-check" />
                                        </div>

                                        <div className="app-notification-content">

                                            <div className="flex align-items-center justify-content-between gap-2">
                                                <h3 className="text-sm font-semibold text-gray-900 m-0">
                                                    Your onboarding has been completed
                                                </h3>

                                                {hasUnreadNotifications && (
                                                    <span
                                                        className="border-circle bg-green-500 flex-shrink-0"
                                                        style={{ width: '8px', height: '8px' }}
                                                    />
                                                )}
                                            </div>

                                            <p className="text-sm text-gray-600 line-height-3 mt-1 mb-2">
                                                Welcome to the platform! Your merchant account is active and verified.
                                            </p>

                                            <span className="text-xs text-gray-400">
                                                Just now
                                            </span>

                                        </div>
                                    </div>

                                    {/* Notification 2 */}

                                    <div className="flex gap-3 px-3 py-3 border-bottom-1 border-gray-100">

                                        <div
                                            className="flex align-items-center justify-content-center border-circle bg-blue-50 text-blue-500 flex-shrink-0 mt-1"
                                            style={{ width: '34px', height: '34px' }}
                                        >
                                            <i className="pi pi-bolt" />
                                        </div>

                                        <div className="app-notification-content">
                                            <h3 className="text-sm font-semibold text-gray-900 m-0">
                                                Wallet auto-settlement completed
                                            </h3>

                                            <p className="text-sm text-gray-600 line-height-3 mt-1 mb-2">
                                                Daily batch settlement payout dispatched to registered bank account.
                                            </p>

                                            <span className="text-xs text-gray-400">
                                                1h ago
                                            </span>
                                        </div>

                                    </div>

                                    {/* Notification 3 */}

                                    <div className="flex gap-3 px-3 py-3">

                                        <div
                                            className="flex align-items-center justify-content-center border-circle bg-purple-50 text-purple-500 flex-shrink-0 mt-1"
                                            style={{ width: '34px', height: '34px' }}
                                        >
                                            <i className="pi pi-link" />
                                        </div>

                                        <div className="app-notification-content">
                                            <h3 className="text-sm font-semibold text-gray-900 m-0">
                                                UPI Gateway connected
                                            </h3>

                                            <p className="text-sm text-gray-600 line-height-3 mt-1 mb-2">
                                                Rupay &amp; QR instant payment collection routes verified successfully.
                                            </p>

                                            <span className="text-xs text-gray-400">
                                                Yesterday
                                            </span>
                                        </div>

                                    </div>

                                </div>
                            )}

                        </div>

                        {/* PROFILE */}

                        <div className="relative" ref={profileRef}>

                            <button
                                type="button"
                                onClick={() => {
                                    setProfileOpen(!profileOpen);
                                    setNotificationsOpen(false);
                                }}
                                className={`app-profile-btn ${profileOpen ? 'active' : ''}`}
                                title="Open profile"
                                aria-label="Open profile"
                                aria-expanded={profileOpen}
                            >
                                <div className="app-profile-avatar-wrapper">
                                    <div className="app-profile-avatar">
                                        {userInitials}
                                    </div>
                                </div>

                                <div className="app-profile-info">
                                    <span className="app-profile-name">{userName}</span>
                                    <span className="app-profile-role">{userRole}</span>
                                </div>

                                <svg
                                    className={`app-profile-chevron ${profileOpen ? 'rotated' : ''}`}
                                    width="13"
                                    height="13"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="m6 9 6 6 6-6" />
                                </svg>
                            </button>

                            {profileOpen && (
                                <div className="app-topbar-dropdown app-profile-dropdown">

                                    {/* USER INFORMATION */}

                                    <div className="flex align-items-center justify-content-between px-3 py-3">

                                        <div className="flex align-items-center gap-3">

                                            <div className="app-profile-avatar-wrapper" style={{ width: '38px', height: '38px' }}>
                                                <div className="app-profile-avatar" style={{ fontSize: '14px' }}>
                                                    {userInitials}
                                                </div>
                                            </div>

                                            <div>
                                                <h3 className="text-sm font-semibold text-gray-800 m-0">
                                                    {userName}
                                                </h3>

                                                <p className="text-xs font-semibold text-gray-400 mt-1 mb-0">
                                                    {userRole}
                                                </p>
                                            </div>

                                        </div>

                                        <button
                                            type="button"
                                            className="flex align-items-center justify-content-center border-none bg-transparent text-gray-700 cursor-pointer"
                                            title="Logout"
                                            onClick={() => {
                                                setProfileOpen(false);
                                                logout();
                                            }}
                                        >
                                            <i className="pi pi-sign-out text-xl" />
                                        </button>

                                    </div>

                                    {/* PROFILE / SUPPORT TABS */}

                                    <div className="grid m-0 px-2">

                                        <div className="col-6 p-0">
                                            <button
                                                type="button"
                                                onClick={() => setActiveTab('profile')}
                                                className={`flex align-items-center justify-content-center gap-2 w-full border-none bg-white cursor-pointer ${
                                                    activeTab === 'profile'
                                                        ? 'text-blue-500'
                                                        : 'text-gray-700'
                                                }`}
                                                style={{
                                                    height: '48px',
                                                    borderBottom: activeTab === 'profile'
                                                        ? '2px solid #2196F3'
                                                        : '2px solid transparent',
                                                    fontSize: '14px'
                                                }}
                                            >
                                                <i className="pi pi-user" />
                                                Profile
                                            </button>
                                        </div>

                                        <div className="col-6 p-0">
                                            <button
                                                type="button"
                                                onClick={() => setActiveTab('support')}
                                                className={`flex align-items-center justify-content-center gap-2 w-full border-none bg-white cursor-pointer ${
                                                    activeTab === 'support'
                                                        ? 'text-blue-500'
                                                        : 'text-gray-700'
                                                }`}
                                                style={{
                                                    height: '48px',
                                                    borderBottom: activeTab === 'support'
                                                        ? '2px solid #2196F3'
                                                        : '2px solid transparent',
                                                    fontSize: '14px'
                                                }}
                                            >
                                                <i className="pi pi-headphones" />
                                                Support
                                            </button>
                                        </div>

                                    </div>

                                    {/* DROPDOWN ITEMS */}

                                    <div className="border-top-1 border-gray-100">

                                        {activeTab === 'profile' ? (
                                            <>
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        navigate('/profile');
                                                        setProfileOpen(false);
                                                    }}
                                                    className="flex align-items-center gap-3 w-full px-3 py-3 border-none bg-white text-gray-700 text-left cursor-pointer hover:bg-gray-50"
                                                    style={{ fontSize: '14px' }}
                                                >
                                                    <i className="pi pi-user" />
                                                    My Profile
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        navigate('/charges');
                                                        setProfileOpen(false);
                                                    }}
                                                    className="flex align-items-center gap-3 w-full px-3 py-3 border-none bg-white text-gray-700 text-left cursor-pointer hover:bg-gray-50"
                                                    style={{ fontSize: '14px' }}
                                                >
                                                    <i className="pi pi-percentage" />
                                                    Charges
                                                </button>
                                            </>
                                        ) : (
                                            <>
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        navigate('/support/help');
                                                        setProfileOpen(false);
                                                    }}
                                                    className="flex align-items-center gap-3 w-full px-3 py-3 border-none bg-white text-gray-700 text-left cursor-pointer hover:bg-gray-50"
                                                    style={{ fontSize: '14px' }}
                                                >
                                                    <i className="pi pi-question-circle" />
                                                    Help Center
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        navigate('/support/contact');
                                                        setProfileOpen(false);
                                                    }}
                                                    className="flex align-items-center gap-3 w-full px-3 py-3 border-none bg-white text-gray-700 text-left cursor-pointer hover:bg-gray-50"
                                                    style={{ fontSize: '14px' }}
                                                >
                                                    <i className="pi pi-envelope" />
                                                    Contact Support
                                                </button>
                                            </>
                                        )}

                                    </div>

                                </div>
                            )}

                        </div>

                    </div>
                </div>

                {/* SEARCH SECTION */}

                <div
                    className="app-topbar-search"
                    ref={searchRef}
                >

                    <form onSubmit={handleSearchSubmit}>
                        <input
                            type="search"
                            value={searchQuery}
                            onChange={(event) => {
                                setSearchQuery(event.target.value);
                                setSearchOpen(true);
                            }}
                            onFocus={() => setSearchOpen(true)}
                            onKeyDown={(event) => {
                                if (event.key === 'Escape') {
                                    setSearchOpen(false);
                                }
                            }}
                            placeholder="Search transaction, service or reports"
                            aria-label="Search transaction, service or reports"
                            aria-autocomplete="list"
                            aria-controls="topbar-search-results"
                            aria-expanded={searchOpen && searchQuery.trim().length > 0}
                        />
                    </form>

                    {searchOpen && searchQuery.trim().length > 0 && (
                        <div
                            id="topbar-search-results"
                            role="listbox"
                            className="app-search-results"
                        >
                            {searchResults.length > 0 ? (
                                searchResults.map((page) => (
                                    <button
                                        key={page.path}
                                        type="button"
                                        role="option"
                                        aria-selected="false"
                                        onClick={() => selectSearchResult(page.path)}
                                        className="app-search-result"
                                    >
                                        <span className="font-semibold text-gray-900">
                                            {page.label}
                                        </span>

                                        <span className="text-sm text-gray-500 mt-1">
                                            {page.description}
                                        </span>
                                    </button>
                                ))
                            ) : (
                                <p
                                    className="m-0 px-3 py-3 text-sm text-gray-500"
                                    role="status"
                                >
                                    No matching pages found.
                                </p>
                            )}
                        </div>
                    )}

                </div>

            </div>
        </>
    );
});

AppTopbar.displayName = 'AppTopbar';

export default AppTopbar;
