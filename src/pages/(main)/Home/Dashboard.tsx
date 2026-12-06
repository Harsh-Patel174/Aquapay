
import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';

interface DashboardTransaction {
    id: string;
    date: string;
    time: string;
    userName: string;
    userContact: string;
    service: string;
    channel: string;
    transactionId: string;
    utr: string;
    referenceNo: string;
    amount: number;
    type: 'Credit' | 'Debit';
    status: 'Success' | 'Pending' | 'Failed';
}

const Dashboard = () => {
    const services = [
        { title: 'Credit Card', icon: 'pi pi-credit-card', action: 'Collect', description: 'Collect card bill payments securely and instantly.', color: 'red', route: '/Creditcards' },
        { title: 'Rupay UPI', icon: 'pi pi-qrcode', action: 'QR & VPA', description: 'Scan QR or pay through your UPI address.', color: 'orange', route: '/RupayUpi' },
        { title: 'Add Money', icon: 'pi pi-link', action: 'Top up', description: 'Load money to your wallet or virtual account.',  color: 'purple', route: '/AddMoney' },
        { title: 'Payout', icon: 'pi pi-send', action: 'Transfer', description: 'Send money to bank accounts and beneficiaries.',  color: 'blue', route: '/Payout' }
    ];

    const wallets = [
        { title: 'Main Wallet', balance: '₹ 0.00', percentage: '+59.3%', color: 'green', icon: 'pi pi-wallet' },
        { title: 'Settlement Wallet', balance: '₹ 0.00', percentage: '+27.4%', color: 'green', icon: 'pi pi-building' },
        { title: 'UPI Wallet', balance: '₹ 0.00', percentage: '-1.3%', color: 'red', icon: 'pi pi-qrcode' }
    ];

    const palettes = {
        red: { background: '#FFF1F2', border: '#FFE0E3', accent: '#F43F5E' },
        orange: { background: '#FFF8E7', border: '#FFE7A3', accent: '#D97706' },
        purple: { background: '#F8F0FF', border: '#EED8FF', accent: '#9333EA' },
        blue: { background: '#EFF6FF', border: '#DBEAFE', accent: '#2563EB' }
    };

    const overview = {
        today: 0,
        periods: [
            { title: 'This month', description: 'Current month business', icon: 'pi pi-chart-line', accent: '#2563EB', tint: '#EFF6FF', amount: 0 },
            { title: 'Last month', description: 'Previous month business', icon: 'pi pi-chart-bar', accent: '#D97706', tint: '#FFF8E7', amount: 0 },
            { title: 'This year', description: 'Yearly business growth', icon: 'pi pi-chart-line', accent: '#9333EA', tint: '#F8F0FF', amount: 0 }
        ]
    };

    const formatINR = (value: number | string | null | undefined) =>
        '₹' + Number(value ?? 0).toLocaleString('en-IN', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });

    const now = new Date();
    const today = now.toISOString().split('T')[0];
    const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split('T')[0];

    const [transactions, setTransactions] = useState<DashboardTransaction[]>([]);
    const [fromDate, setFromDate] = useState(firstDayOfMonth);
    const [toDate, setToDate] = useState(today);
    const [appliedFromDate, setAppliedFromDate] = useState(firstDayOfMonth);
    const [appliedToDate, setAppliedToDate] = useState(today);

    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [serviceFilter, setServiceFilter] = useState('All');
    const [minAmount, setMinAmount] = useState('');
    const [maxAmount, setMaxAmount] = useState('');
    const [activePreset, setActivePreset] = useState<'today' | 'yesterday' | 'last7' | 'thisMonth' | 'all' | 'custom'>('thisMonth');

    const [showFilterPanel, setShowFilterPanel] = useState(false);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [currentPage, setCurrentPage] = useState(1);

    const filteredTransactions = useMemo(() => {
        return transactions.filter((tx) => {
            if (statusFilter !== 'All' && tx.status.toLowerCase() !== statusFilter.toLowerCase()) {
                return false;
            }
            if (serviceFilter !== 'All' && tx.service !== serviceFilter) {
                return false;
            }
            if (appliedFromDate && tx.date < appliedFromDate) {
                return false;
            }
            if (appliedToDate && tx.date > appliedToDate) {
                return false;
            }
            if (minAmount && tx.amount < Number(minAmount)) {
                return false;
            }
            if (maxAmount && tx.amount > Number(maxAmount)) {
                return false;
            }
            if (searchTerm.trim()) {
                const term = searchTerm.toLowerCase();
                const str = `${tx.userName} ${tx.userContact} ${tx.service} ${tx.channel} ${tx.transactionId} ${tx.utr} ${tx.referenceNo} ${tx.amount}`.toLowerCase();
                if (!str.includes(term)) {
                    return false;
                }
            }
            return true;
        });
    }, [transactions, statusFilter, serviceFilter, appliedFromDate, appliedToDate, minAmount, maxAmount, searchTerm]);

    const totalFilteredAmount = useMemo(() => {
        return filteredTransactions.reduce((acc, curr) => acc + curr.amount, 0);
    }, [filteredTransactions]);

    const activeFiltersCount = useMemo(() => {
        let count = 0;
        if (statusFilter !== 'All') count++;
        if (serviceFilter !== 'All') count++;
        if (searchTerm.trim()) count++;
        if (minAmount) count++;
        if (maxAmount) count++;
        if (appliedFromDate !== firstDayOfMonth || appliedToDate !== today) count++;
        return count;
    }, [statusFilter, serviceFilter, searchTerm, minAmount, maxAmount, appliedFromDate, appliedToDate, firstDayOfMonth, today]);

    const hasAnyFilterActive = activeFiltersCount > 0;

    const handleFetch = () => {
        setAppliedFromDate(fromDate);
        setAppliedToDate(toDate);
        setActivePreset('custom');
        setCurrentPage(1);
    };

    const handleResetFilters = () => {
        setFromDate(firstDayOfMonth);
        setToDate(today);
        setAppliedFromDate(firstDayOfMonth);
        setAppliedToDate(today);
        setSearchTerm('');
        setStatusFilter('All');
        setServiceFilter('All');
        setMinAmount('');
        setMaxAmount('');
        setActivePreset('thisMonth');
        setCurrentPage(1);
    };

    const applyPreset = (preset: 'today' | 'yesterday' | 'last7' | 'thisMonth' | 'all') => {
        const fmt = (d: Date) => d.toISOString().split('T')[0];
        setActivePreset(preset);
        if (preset === 'today') {
            const t = fmt(now);
            setFromDate(t);
            setToDate(t);
            setAppliedFromDate(t);
            setAppliedToDate(t);
        } else if (preset === 'yesterday') {
            const y = new Date(now);
            y.setDate(y.getDate() - 1);
            const str = fmt(y);
            setFromDate(str);
            setToDate(str);
            setAppliedFromDate(str);
            setAppliedToDate(str);
        } else if (preset === 'last7') {
            const s = new Date(now);
            s.setDate(s.getDate() - 7);
            const from = fmt(s);
            const to = fmt(now);
            setFromDate(from);
            setToDate(to);
            setAppliedFromDate(from);
            setAppliedToDate(to);
        } else if (preset === 'thisMonth') {
            const f = fmt(new Date(now.getFullYear(), now.getMonth(), 1));
            const t = fmt(now);
            setFromDate(f);
            setToDate(t);
            setAppliedFromDate(f);
            setAppliedToDate(t);
        } else if (preset === 'all') {
            setFromDate('');
            setToDate('');
            setAppliedFromDate('');
            setAppliedToDate('');
        }
        setCurrentPage(1);
    };

    const totalPages = Math.max(1, Math.ceil(filteredTransactions.length / rowsPerPage));
    const startIndex = (currentPage - 1) * rowsPerPage;
    const currentTransactions = filteredTransactions.slice(startIndex, startIndex + rowsPerPage);
    const startRecord = filteredTransactions.length === 0 ? 0 : startIndex + 1;
    const endRecord = Math.min(startIndex + rowsPerPage, filteredTransactions.length);

    const handleExportTransactions = () => {
        const headers = [
            'Date',
            'Time',
            'User Details',
            'Transaction Details',
            'Service',
            'Channel',
            'Reference Details',
            'UTR',
            'Amount',
            'Status'
        ];

        const transactionRows: Array<Array<string | number>> = filteredTransactions.map((tx) => [
            tx.date,
            tx.time,
            tx.userName,
            tx.transactionId,
            tx.service,
            tx.channel,
            tx.referenceNo,
            tx.utr,
            tx.amount,
            tx.status
        ]);

        const escapeCsvValue = (value: string | number) =>
            `\"${String(value).replace(/\"/g, '\"\"')}\"`;

        const csvContent = [headers, ...transactionRows]
            .map((row) => row.map(escapeCsvValue).join(','))
            .join('\r\n');

        const blob = new Blob(['\uFEFF' + csvContent], {
            type: 'text/csv;charset=utf-8;'
        });

        const downloadUrl = window.URL.createObjectURL(blob);
        const downloadLink = document.createElement('a');
        const dateStamp = new Date().toISOString().slice(0, 10);

        downloadLink.href = downloadUrl;
        downloadLink.download = `All-Transaction-Report-${dateStamp}.csv`;
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
        window.URL.revokeObjectURL(downloadUrl);
    };

    return (
        <div className="grid dashboard-container">

            <style>{`
                /* Services */

                .svc-tile {
                    display: flex;
                    flex-direction: column;
                    gap: 16px;
                    height: 100%;
                    box-sizing: border-box;
                    padding: 18px;
                    border: 1px solid #E8ECF2;
                    border-radius: 16px;
                    background: #FFFFFF;
                    color: #111827;
                    text-decoration: none;
                    transition: all 0.15s ease;
                }

                .svc-tile:hover {
                    border-color: var(--accent);
                    box-shadow: 0 8px 20px -12px rgba(15,23,42,0.28);
                }

                .svc-arrow {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 30px;
                    height: 30px;
                    border-radius: 50%;
                    background: #F3F4F6;
                    color: #6B7280;
                }

                .svc-tile:hover .svc-arrow {
                    background: var(--accent);
                    color: #FFFFFF;
                }

                /* Transaction Report */

                .transaction-card {
                    width: 100%;
                    min-width: 0;
                    box-sizing: border-box;
                    background: #FFFFFF;
                    border: 1px solid #E5E7EB;
                    border-radius: 16px;
                    overflow: hidden;
                    box-shadow: 0 2px 8px rgba(15,23,42,0.04);
                }

                .transaction-header {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    flex-wrap: wrap;
                    gap: 12px;
                    padding: 20px 24px;
                    border-bottom: 1px solid #F1F5F9;
                }

                /* Main toolbar layout */
                .transaction-toolbar {
                    display: grid;
                    grid-template-columns: minmax(0, auto) minmax(0, 1fr);
                    align-items: center;
                    gap: 16px;
                    padding: 16px 20px;
                    border-bottom: 1px solid #F1F5F9;
                }

                /* Date filters */
                .transaction-date-group {
                    display: flex;
                    align-items: center;
                    flex-wrap: nowrap;
                    gap: 12px;
                    min-width: 0;
                }

                .transaction-date-field {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    white-space: nowrap;
                    min-width: 0;
                }

                .transaction-date-field label {
                    font-size: 12px;
                    color: #64748B;
                    font-weight: 500;
                }

                .transaction-input {
                    width: 155px;
                    min-width: 0;
                    height: 42px;
                    box-sizing: border-box;
                    padding: 0 10px;
                    border: 1px solid #E5E7EB;
                    border-radius: 9px;
                    background: #FFFFFF;
                    color: #374151;
                    font-size: 13px;
                    outline: none;
                }

                .transaction-input:focus {
                    border-color: #93C5FD;
                    box-shadow: 0 0 0 3px rgba(59,130,246,0.08);
                }

                /* Search and action buttons */
                .transaction-actions {
                    display: flex;
                    align-items: center;
                    justify-content: flex-end;
                    flex-wrap: nowrap;
                    gap: 8px;
                    min-width: 0;
                }

                .transaction-search {
                    display: flex;
                    align-items: center;
                    gap: 9px;
                    flex: 1 1 200px;
                    min-width: 120px;
                    max-width: 320px;
                    height: 42px;
                    box-sizing: border-box;
                    padding: 0 12px;
                    border: 1px solid #E5E7EB;
                    border-radius: 9px;
                    background: #FFFFFF;
                }

                .transaction-search:focus-within {
                    border-color: #93C5FD;
                    box-shadow: 0 0 0 3px rgba(59,130,246,0.08);
                }

                .transaction-search input {
                    width: 100%;
                    min-width: 0;
                    border: none;
                    outline: none;
                    background: transparent;
                    font-size: 13px;
                    color: #374151;
                }

                .transaction-button {
                    height: 42px;
                    flex-shrink: 0;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    padding: 0 13px;
                    border: 1px solid #E5E7EB;
                    border-radius: 9px;
                    background: #FFFFFF;
                    color: #4B5563;
                    font-size: 13px;
                    font-weight: 500;
                    white-space: nowrap;
                    cursor: pointer;
                    transition: all 0.15s ease;
                }

                .transaction-button:hover {
                    background: #F9FAFB;
                    border-color: #CBD5E1;
                }

                .transaction-button.primary {
                    background: #111827;
                    color: #FFFFFF;
                    border-color: #111827;
                }

                .transaction-button.primary:hover {
                    background: #374151;
                }

                .filter-badge-count {
                    background: #2563EB;
                    color: #FFFFFF;
                    border-radius: 10px;
                    padding: 1px 6px;
                    font-size: 11px;
                    font-weight: 700;
                    margin-left: 2px;
                }

                .filter-btn-active {
                    background: #EFF6FF !important;
                    border-color: #3B82F6 !important;
                    color: #1D4ED8 !important;
                }

                /* Transaction Filter Panel & Controls */
                .transaction-filter-panel {
                    background: #F8FAFC;
                    border-bottom: 1px solid #E2E8F0;
                    padding: 16px 20px;
                    display: flex;
                    flex-direction: column;
                    gap: 14px;
                    box-sizing: border-box;
                }

                .filter-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
                    gap: 14px;
                    align-items: flex-end;
                }

                .filter-item {
                    display: flex;
                    flex-direction: column;
                    gap: 6px;
                }

                .filter-item label {
                    font-size: 11px;
                    font-weight: 600;
                    text-transform: uppercase;
                    letter-spacing: 0.04em;
                    color: #64748B;
                }

                .filter-select,
                .filter-input {
                    height: 40px;
                    padding: 0 12px;
                    border: 1px solid #CBD5E1;
                    border-radius: 8px;
                    background: #FFFFFF;
                    color: #1E293B;
                    font-size: 13px;
                    outline: none;
                    transition: border-color 0.15s, box-shadow 0.15s;
                    box-sizing: border-box;
                    width: 100%;
                }

                .filter-select:focus,
                .filter-input:focus {
                    border-color: #3B82F6;
                    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
                }

                .preset-chips-row {
                    display: flex;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 8px;
                }

                .preset-chip {
                    padding: 5px 12px;
                    font-size: 12px;
                    font-weight: 500;
                    border-radius: 16px;
                    border: 1px solid #E2E8F0;
                    background: #FFFFFF;
                    color: #475569;
                    cursor: pointer;
                    transition: all 0.15s ease;
                }

                .preset-chip:hover {
                    background: #EFF6FF;
                    border-color: #93C5FD;
                    color: #1D4ED8;
                }

                .preset-chip.active {
                    background: #2563EB;
                    border-color: #2563EB;
                    color: #FFFFFF;
                }

                .active-filters-bar {
                    display: flex;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 8px;
                    padding: 10px 20px;
                    background: #F1F5F9;
                    border-bottom: 1px solid #E2E8F0;
                    font-size: 12px;
                }

                .active-filter-pill {
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    background: #FFFFFF;
                    border: 1px solid #CBD5E1;
                    border-radius: 14px;
                    padding: 3px 10px;
                    color: #334155;
                    font-weight: 500;
                }

                .active-filter-pill button {
                    border: none;
                    background: none;
                    padding: 0;
                    color: #94A3B8;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                }

                .active-filter-pill button:hover {
                    color: #DC2626;
                }

                .status-badge {
                    display: inline-block;
                    padding: 3px 8px;
                    border-radius: 6px;
                    font-size: 11px;
                    font-weight: 600;
                    text-transform: capitalize;
                }

                .status-badge.success {
                    background: #DCFCE7;
                    color: #15803D;
                }

                .status-badge.pending {
                    background: #FEF3C7;
                    color: #B45309;
                }

                .status-badge.failed {
                    background: #FEE2E2;
                    color: #B91C1C;
                }

                .total-amount-badge {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    min-width: 78px;
                    height: 42px;
                    padding: 0 12px;
                    border: 1px solid #34D399;
                    border-radius: 9px;
                    color: #059669;
                    background: #FFFFFF;
                    font-size: 13.5px;
                    font-weight: 600;
                    white-space: nowrap;
                    box-sizing: border-box;
                }

                /* Table */

                .transaction-table-wrapper {
                    width: 100%;
                    overflow-x: auto;
                    -webkit-overflow-scrolling: touch;
                }

                .transaction-table {
                    width: 100%;
                    min-width: 760px;
                    border-collapse: collapse;
                }

                .transaction-table th {
                    padding: 15px 18px;
                    background: #F9FAFB;
                    color: #6B7280;
                    font-size: 11px;
                    font-weight: 600;
                    text-transform: uppercase;
                    letter-spacing: 0.04em;
                    text-align: left;
                    white-space: nowrap;
                }

                .transaction-table td {
                    padding: 14px 18px;
                    border-top: 1px solid #F1F5F9;
                    font-size: 13px;
                }

                /* Overview */

                .overview-card {
                    border-radius: 18px;
                    box-shadow: 0 2px 8px rgba(15,23,42,0.03);
                }

                .overview-today {
                    background: #F8FAFC;
                    border: 1px solid #F1F5F9;
                    border-radius: 14px;
                }

                .overview-periods {
                    display: flex;
                    flex-direction: column;
                    gap: 18px;
                }

                .overview-period {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 10px;
                    min-height: 48px;
                }

                .overview-period-info {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    min-width: 0;
                }

                .overview-period-amount {
                    white-space: nowrap;
                    font-weight: 700;
                    font-size: 14px;
                    color: #111827;
                }

                /* Medium screens: separate toolbar into two clean rows */

                @media (max-width: 1350px) {
                    .transaction-toolbar {
                        grid-template-columns: minmax(0, 1fr);
                        gap: 14px;
                    }

                    .transaction-date-group {
                        flex-wrap: wrap;
                    }

                    .transaction-actions {
                        justify-content: flex-start;
                    }

                    .transaction-search {
                        max-width: none;
                    }
                }

                /* Tablets */

                @media (max-width: 768px) {
                    .transaction-header {
                        padding: 16px;
                    }

                    .transaction-toolbar {
                        padding: 14px;
                    }

                    .transaction-date-group {
                        display: grid;
                        grid-template-columns: repeat(2, minmax(0, 1fr));
                        gap: 12px;
                    }

                    .transaction-date-field {
                        flex-direction: column;
                        align-items: stretch;
                        gap: 6px;
                    }

                    .transaction-date-field input {
                        width: 100%;
                    }

                    .transaction-date-group .primary {
                        grid-column: 1 / -1;
                        width: 100%;
                    }

                    .transaction-actions {
                        display: grid;
                        grid-template-columns: repeat(2, minmax(0, 1fr));
                        gap: 8px;
                    }

                    .transaction-search {
                        grid-column: 1 / -1;
                        width: 100%;
                        max-width: none;
                    }

                    .transaction-actions .transaction-button {
                        width: 100%;
                    }
                }

                /* Small mobile screens */

                @media (max-width: 480px) {
                    .transaction-date-group {
                        grid-template-columns: 1fr;
                    }

                    .transaction-date-group .primary {
                        grid-column: auto;
                    }

                    .transaction-header {
                        padding: 14px;
                    }

                    .transaction-card {
                        border-radius: 12px;
                    }

                    .overview-period {
                        gap: 6px;
                    }

                    .overview-period-info {
                        gap: 9px;
                    }

                    .overview-period-amount {
                        font-size: 13px;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .svc-tile {
                        transition: none;
                    }
                }
            `}</style>

            {/* Dashboard Heading */}
            <div className="col-12">
                <h2 className="text-xl font-bold text-gray-900 mt-0 mb-3">
                    Dashboard
                </h2>
            </div>

            {/* Wallet Cards */}
            <div className="col-12">
                <div
                    className="grid m-0 border-1 border-gray-200 border-round-2xl overflow-hidden"
                    style={{
                        backgroundColor: '#FFFFFF',
                        borderRadius: '20px',
                        boxShadow: '0 2px 8px rgba(15,23,42,0.02)'
                    }}
                >
                    {wallets.map((wallet, index) => (
                        <div
                            key={wallet.title}
                            className={`col-12 md:col-6 xl:col-4 p-0 ${index !== 0 ? 'border-left-1 border-gray-100' : ''}`}
                        >
                            <div className="h-full p-4">
                                <div className="flex justify-content-between align-items-center mb-4">
                                    <span className="text-sm font-semibold text-gray-600">
                                        {wallet.title.toUpperCase()}
                                    </span>

                                    <div
                                        className="flex align-items-center justify-content-center border-round-xl"
                                        style={{
                                            width: '38px',
                                            height: '38px',
                                            backgroundColor: index === 0 ? '#EFF8FF' : index === 1 ? '#FFF9E8' : '#FAF0FF'
                                        }}
                                    >
                                        <i
                                            className={wallet.icon}
                                            style={{
                                                color: index === 0 ? '#0284C7' : index === 1 ? '#F59E0B' : '#A855F7'
                                            }}
                                        />
                                    </div>
                                </div>

                                <h2 className="text-3xl font-bold text-gray-900 mt-0 mb-1">
                                    {wallet.balance}
                                </h2>

                                <div
                                    className="my-4"
                                    style={{ height: '1px', backgroundColor: '#EEF2F7' }}
                                />

                                <span
                                    className="inline-flex align-items-center gap-1 border-round-md px-2 py-1 text-sm font-medium"
                                    style={{
                                        color: wallet.color === 'red' ? '#E11D48' : '#059669',
                                        backgroundColor: wallet.color === 'red' ? '#FFF1F2' : '#ECFDF5'
                                    }}
                                >
                                    <i className={`pi ${wallet.color === 'red' ? 'pi-arrow-down-left' : 'pi-arrow-up-right'}`} />
                                    {wallet.percentage}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Services and Overview */}
            <div className="col-12 flex flex-column lg:flex-row gap-4">

                {/* Services */}
                <div
                    className="bg-white w-full lg:w-8 border-1 border-gray-200 overflow-hidden shadow-1 flex flex-column"
                    style={{ borderRadius: '20px' }}
                >
                    <div className="px-4 pt-4 pb-3 border-bottom-1 border-gray-100">
                        <h2 className="text-base font-semibold text-gray-900 m-0">
                            Services
                        </h2>
                    </div>

                    <div className="p-3 md:p-4">
                        <div className="grid">
                            {services.map((service) => {
                                const palette = palettes[service.color as keyof typeof palettes];

                                return (
                                    <div className="col-12 sm:col-6" key={service.title}>
                                        <Link
                                            to={service.route}
                                            className="svc-tile"
                                            style={{ ['--accent' as any]: palette.accent }}
                                        >
                                            <div className="flex justify-content-between align-items-start">
                                                <div
                                                    className="flex align-items-center justify-content-center"
                                                    style={{
                                                        width: '46px',
                                                        height: '46px',
                                                        borderRadius: '14px',
                                                        background: palette.background,
                                                        border: `1px solid ${palette.border}`,
                                                        color: palette.accent
                                                    }}
                                                >
                                                    <i className={service.icon} style={{ fontSize: '20px' }} />
                                                </div>

                                                <span className="svc-arrow">
                                                    <i className="pi pi-arrow-up-right" style={{ fontSize: '12px' }} />
                                                </span>
                                            </div>

                                            <div>
                                                <h3 className="text-base font-semibold text-gray-900 mt-0 mb-1">
                                                    {service.title}
                                                </h3>
                                                <p className="text-sm text-gray-500 m-0" style={{ lineHeight: '1.45' }}>
                                                    {service.description}
                                                </p>
                                            </div>

                                            <div className="flex align-items-center flex-wrap gap-2 mt-auto">
                                                <span
                                                    className="text-xs font-semibold px-2 py-1"
                                                    style={{
                                                        borderRadius: '8px',
                                                        background: palette.background,
                                                        color: palette.accent
                                                    }}
                                                >
                                                    {service.action}
                                                </span>
                                                {/* <span className="text-xs text-gray-500">
                                                    {service.detail}
                                                </span> */}
                                            </div>
                                        </Link>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Overview */}
                <div className="bg-white w-full lg:w-4 border-1 border-gray-200 overflow-hidden flex flex-column overview-card">

                    <div className="flex justify-content-between align-items-center px-4 pt-4 pb-3 border-bottom-1 border-gray-100">
                        <div>
                            <h2 className="text-base font-semibold text-gray-900 m-0">
                                Overview
                            </h2>
                        </div>

                        <div
                            className="flex align-items-center justify-content-center flex-shrink-0"
                            style={{
                                width: '36px',
                                height: '36px',
                                borderRadius: '11px',
                                background: '#EFF8FF',
                                color: '#0EA5E9'
                            }}
                        >
                            <i className="pi pi-chart-bar" style={{ fontSize: '17px' }} />
                        </div>
                    </div>

                    {/* Today's Collection */}
                    <div className="px-4 pt-4 pb-4 border-bottom-1 border-gray-100">
                        <div className="overview-today p-3">
                            <div className="flex align-items-center gap-2 mb-2">
                                <i className="pi pi-calendar text-sm" style={{ color: '#94A3B8' }} />
                                <span className="text-sm font-medium text-gray-500">
                                    Today&apos;s collection
                                </span>
                            </div>

                            <div className="text-3xl font-bold text-gray-900">
                                {formatINR(overview.today)}
                            </div>
                        </div>
                    </div>

                    {/* Monthly and Yearly Overview */}
                    <div className="px-4 py-3 overview-periods">
                        {overview.periods.map((item) => (
                            <div key={item.title} className="overview-period">
                                <div className="overview-period-info">
                                    <div
                                        className="flex align-items-center justify-content-center flex-shrink-0"
                                        style={{
                                            width: '38px',
                                            height: '38px',
                                            borderRadius: '11px',
                                            background: item.tint
                                        }}
                                    >
                                        <i className={item.icon} style={{ color: item.accent }} />
                                    </div>

                                    <div>
                                        <h3 className="text-sm font-semibold text-gray-800 mt-0 mb-1">
                                            {item.title}
                                        </h3>
                                        <p className="text-xs text-gray-500 m-0">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>

                                <span className="overview-period-amount">
                                    {formatINR(item.amount)}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* All Transaction Report */}
            <div className="col-12">
                <div className="transaction-card">

                    {/* Report Header */}
                    <div className="transaction-header">
                        <div className="flex align-items-center flex-wrap gap-2">
                            <div
                                className="flex align-items-center justify-content-center border-round-lg"
                                style={{
                                    width: '38px',
                                    height: '38px',
                                    background: '#EFF6FF',
                                    color: '#2563EB'
                                }}
                            >
                                <i className="pi pi-chart-bar text-lg" />
                            </div>

                            <div>
                                <h2 className="text-base font-semibold text-gray-900 m-0">
                                    All Transaction Report
                                </h2>
                                <p className="text-xs text-gray-500 mt-1 mb-0">
                                    View and manage your transaction history
                                </p>
                            </div>

                            <span className="text-xs font-medium text-gray-600 bg-gray-100 border-round-2xl px-3 py-2">
                                {filteredTransactions.length} Total Records
                            </span>
                        </div>
                    </div>

                    {/* Responsive Toolbar */}
                    <div className="transaction-toolbar">

                        {/* Date Filters */}
                        <div className="transaction-date-group">

                            <div className="transaction-date-field">
                                <label htmlFor="fromDate">From Date</label>
                                <input
                                    type="date"
                                    id="fromDate"
                                    name="fromDate"
                                    className="transaction-input"
                                    value={fromDate}
                                    onChange={(e) => setFromDate(e.target.value)}
                                />
                            </div>

                            <div className="transaction-date-field">
                                <label htmlFor="toDate">To Date</label>
                                <input
                                    type="date"
                                    id="toDate"
                                    name="toDate"
                                    className="transaction-input"
                                    value={toDate}
                                    onChange={(e) => setToDate(e.target.value)}
                                />
                            </div>

                            <button
                                type="button"
                                className="transaction-button primary"
                                onClick={handleFetch}
                                title="Fetch transactions for selected dates"
                            >
                                <i className="pi pi-refresh" />
                                Fetch
                            </button>
                        </div>

                        {/* Search and Actions */}
                        <div className="transaction-actions">

                            <div className="transaction-search" style={{ position: 'relative' }}>
                                <i className="pi pi-search text-gray-400 text-sm" />
                                <input
                                    type="text"
                                    placeholder="Search by ID, VPA, user..."
                                    aria-label="Search transactions"
                                    value={searchTerm}
                                    onChange={(e) => {
                                        setSearchTerm(e.target.value);
                                        setCurrentPage(1);
                                    }}
                                />
                                {searchTerm && (
                                    <button
                                        type="button"
                                        style={{
                                            border: 'none',
                                            background: 'none',
                                            padding: 0,
                                            cursor: 'pointer',
                                            color: '#94A3B8'
                                        }}
                                        onClick={() => {
                                            setSearchTerm('');
                                            setCurrentPage(1);
                                        }}
                                        title="Clear search"
                                    >
                                        <i className="pi pi-times" style={{ fontSize: '11px' }} />
                                    </button>
                                )}
                            </div>

                            <button
                                type="button"
                                className={`transaction-button ${showFilterPanel || hasAnyFilterActive ? 'filter-btn-active' : ''}`}
                                onClick={() => setShowFilterPanel((prev) => !prev)}
                                title="Toggle filters panel"
                            >
                                <i className="pi pi-filter" />
                                Filter
                                {activeFiltersCount > 0 && (
                                    <span className="filter-badge-count">
                                        {activeFiltersCount}
                                    </span>
                                )}
                            </button>

                            <div
                                className="total-amount-badge"
                                title="Total Volume"
                            >
                                ₹ {totalFilteredAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </div>

                            <button
                                type="button"
                                className="transaction-button"
                                onClick={handleExportTransactions}
                                title="Download transaction report as CSV"
                            >
                                <i className="pi pi-download" />
                                Export
                            </button>

                            <button
                                type="button"
                                className="transaction-button"
                                title="Reset all filters"
                                aria-label="Reset all filters"
                                onClick={handleResetFilters}
                            >
                                <i className="pi pi-sync" />
                            </button>
                        </div>
                    </div>

                    {/* Expandable Filter Panel */}
                    {showFilterPanel && (
                        <div className="transaction-filter-panel">
                            {/* Quick Presets */}
                            <div className="flex align-items-center flex-wrap gap-2">
                                <span className="text-xs font-semibold text-gray-500 uppercase">Quick Date:</span>
                                <div className="preset-chips-row">
                                    <button
                                        type="button"
                                        className={`preset-chip ${activePreset === 'today' ? 'active' : ''}`}
                                        onClick={() => applyPreset('today')}
                                    >
                                        Today
                                    </button>
                                    <button
                                        type="button"
                                        className={`preset-chip ${activePreset === 'yesterday' ? 'active' : ''}`}
                                        onClick={() => applyPreset('yesterday')}
                                    >
                                        Yesterday
                                    </button>
                                    <button
                                        type="button"
                                        className={`preset-chip ${activePreset === 'last7' ? 'active' : ''}`}
                                        onClick={() => applyPreset('last7')}
                                    >
                                        Last 7 Days
                                    </button>
                                    <button
                                        type="button"
                                        className={`preset-chip ${activePreset === 'thisMonth' ? 'active' : ''}`}
                                        onClick={() => applyPreset('thisMonth')}
                                    >
                                        This Month
                                    </button>
                                    <button
                                        type="button"
                                        className={`preset-chip ${activePreset === 'all' ? 'active' : ''}`}
                                        onClick={() => applyPreset('all')}
                                    >
                                        All Time
                                    </button>
                                </div>
                            </div>

                            {/* Dropdowns & Amount Filters */}
                            <div className="filter-grid">
                                <div className="filter-item">
                                    <label htmlFor="status-filter">Status</label>
                                    <select
                                        id="status-filter"
                                        className="filter-select"
                                        value={statusFilter}
                                        onChange={(e) => {
                                            setStatusFilter(e.target.value);
                                            setCurrentPage(1);
                                        }}
                                    >
                                        <option value="All">All Statuses</option>
                                        <option value="Success">Success</option>
                                        <option value="Pending">Pending</option>
                                        <option value="Failed">Failed</option>
                                    </select>
                                </div>

                                <div className="filter-item">
                                    <label htmlFor="service-filter">Service</label>
                                    <select
                                        id="service-filter"
                                        className="filter-select"
                                        value={serviceFilter}
                                        onChange={(e) => {
                                            setServiceFilter(e.target.value);
                                            setCurrentPage(1);
                                        }}
                                    >
                                        <option value="All">All Services</option>
                                        <option value="RuPay UPI">RuPay UPI</option>
                                        <option value="Credit Card">Credit Card</option>
                                        <option value="Payout">Payout</option>
                                        <option value="POS Swipe">POS Terminal</option>
                                        <option value="Add Money">Add Money / Topup</option>
                                    </select>
                                </div>

                                <div className="filter-item">
                                    <label htmlFor="min-amount">Min Amount (₹)</label>
                                    <input
                                        type="number"
                                        id="min-amount"
                                        className="filter-input"
                                        placeholder="Min ₹"
                                        value={minAmount}
                                        onChange={(e) => {
                                            setMinAmount(e.target.value);
                                            setCurrentPage(1);
                                        }}
                                    />
                                </div>

                                <div className="filter-item">
                                    <label htmlFor="max-amount">Max Amount (₹)</label>
                                    <input
                                        type="number"
                                        id="max-amount"
                                        className="filter-input"
                                        placeholder="Max ₹"
                                        value={maxAmount}
                                        onChange={(e) => {
                                            setMaxAmount(e.target.value);
                                            setCurrentPage(1);
                                        }}
                                    />
                                </div>

                                <div className="filter-item">
                                    <label htmlFor="rows-per-page">Rows Per Page</label>
                                    <select
                                        id="rows-per-page"
                                        className="filter-select"
                                        value={rowsPerPage}
                                        onChange={(e) => {
                                            setRowsPerPage(Number(e.target.value));
                                            setCurrentPage(1);
                                        }}
                                    >
                                        <option value={10}>10 rows</option>
                                        <option value={25}>25 rows</option>
                                        <option value={50}>50 rows</option>
                                        <option value={100}>100 rows</option>
                                    </select>
                                </div>

                                <div className="filter-item" style={{ justifyContent: 'flex-end' }}>
                                    <button
                                        type="button"
                                        className="transaction-button"
                                        style={{ height: '40px', background: '#F1F5F9', border: '1px solid #CBD5E1' }}
                                        onClick={handleResetFilters}
                                    >
                                        <i className="pi pi-filter-slash" />
                                        Clear Filters
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Active Filter Chips Bar */}
                    {hasAnyFilterActive && (
                        <div className="active-filters-bar">
                            <span className="text-xs font-semibold text-gray-500 uppercase mr-1">Active:</span>

                            {(appliedFromDate !== firstDayOfMonth || appliedToDate !== today) && (
                                <span className="active-filter-pill">
                                    <i className="pi pi-calendar text-xs text-blue-600" />
                                    {appliedFromDate || 'Start'} to {appliedToDate || 'Today'}
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setFromDate(firstDayOfMonth);
                                            setToDate(today);
                                            setAppliedFromDate(firstDayOfMonth);
                                            setAppliedToDate(today);
                                            setActivePreset('thisMonth');
                                        }}
                                        title="Reset date range"
                                    >
                                        ×
                                    </button>
                                </span>
                            )}

                            {statusFilter !== 'All' && (
                                <span className="active-filter-pill">
                                    Status: {statusFilter}
                                    <button
                                        type="button"
                                        onClick={() => setStatusFilter('All')}
                                        title="Remove status filter"
                                    >
                                        ×
                                    </button>
                                </span>
                            )}

                            {serviceFilter !== 'All' && (
                                <span className="active-filter-pill">
                                    Service: {serviceFilter}
                                    <button
                                        type="button"
                                        onClick={() => setServiceFilter('All')}
                                        title="Remove service filter"
                                    >
                                        ×
                                    </button>
                                </span>
                            )}

                            {searchTerm.trim() && (
                                <span className="active-filter-pill">
                                    Search: &ldquo;{searchTerm}&rdquo;
                                    <button
                                        type="button"
                                        onClick={() => setSearchTerm('')}
                                        title="Remove search filter"
                                    >
                                        ×
                                    </button>
                                </span>
                            )}

                            {(minAmount || maxAmount) && (
                                <span className="active-filter-pill">
                                    Amount: ₹{minAmount || '0'} - ₹{maxAmount || '∞'}
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setMinAmount('');
                                            setMaxAmount('');
                                        }}
                                        title="Remove amount filter"
                                    >
                                        ×
                                    </button>
                                </span>
                            )}

                            <button
                                type="button"
                                style={{
                                    border: 'none',
                                    background: 'none',
                                    color: '#2563EB',
                                    fontSize: '12px',
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                    marginLeft: 'auto'
                                }}
                                onClick={handleResetFilters}
                            >
                                Reset All
                            </button>
                        </div>
                    )}

                    {/* Transaction Table */}
                    <div className="transaction-table-wrapper">
                        <table className="transaction-table">
                            <thead>
                                <tr>
                                    {[
                                        'Date',
                                        'User Details',
                                        'Transaction Details',
                                        'Reference Details',
                                        'Amount',
                                        'Status'
                                    ].map((heading) => (
                                        <th
                                            key={heading}
                                            style={{
                                                textAlign:
                                                    heading === 'Amount'
                                                        ? 'right'
                                                        : heading === 'Status'
                                                            ? 'center'
                                                            : 'left'
                                            }}
                                        >
                                            {heading}
                                        </th>
                                    ))}
                                </tr>
                            </thead>

                            <tbody>
                                {currentTransactions.length > 0 ? (
                                    currentTransactions.map((tx) => (
                                        <tr key={tx.id}>
                                            <td>
                                                <div style={{ fontWeight: 600, color: '#1E293B' }}>{tx.date}</div>
                                                <div style={{ fontSize: '12px', color: '#64748B' }}>{tx.time}</div>
                                            </td>
                                            <td>
                                                <div style={{ fontWeight: 600, color: '#1E293B' }}>{tx.userName}</div>
                                                <div style={{ fontSize: '12px', color: '#64748B' }}>{tx.userContact}</div>
                                            </td>
                                            <td>
                                                <div style={{ fontWeight: 600, color: '#1E293B' }}>{tx.service}</div>
                                                <div style={{ fontSize: '12px', color: '#64748B' }}>{tx.transactionId} • {tx.channel}</div>
                                            </td>
                                            <td>
                                                <div style={{ fontWeight: 500, color: '#334155' }}>Ref: {tx.referenceNo}</div>
                                                <div style={{ fontSize: '12px', color: '#64748B' }}>UTR: {tx.utr}</div>
                                            </td>
                                            <td style={{ textAlign: 'right' }}>
                                                <span
                                                    style={{
                                                        fontWeight: 700,
                                                        color: tx.type === 'Credit' ? '#16A34A' : '#DC2626'
                                                    }}
                                                >
                                                    {tx.type === 'Credit' ? '+ ' : '- '}
                                                    ₹ {tx.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                                                </span>
                                            </td>
                                            <td style={{ textAlign: 'center' }}>
                                                <span className={`status-badge ${tx.status.toLowerCase()}`}>
                                                    {tx.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={6}>
                                            <div
                                                className="flex flex-column align-items-center justify-content-center text-center"
                                                style={{
                                                    minHeight: '240px',
                                                    padding: '30px 16px'
                                                }}
                                            >
                                                <div
                                                    className="flex align-items-center justify-content-center border-round-xl mb-3"
                                                    style={{
                                                        width: '58px',
                                                        height: '58px',
                                                        background: '#F3F6FB',
                                                        color: '#94A3B8'
                                                    }}
                                                >
                                                    <i className="pi pi-inbox" style={{ fontSize: '25px' }} />
                                                </div>

                                                <h3 className="text-base font-semibold text-gray-800 m-0 mb-2">
                                                    {hasAnyFilterActive
                                                        ? 'No transactions match your active filters'
                                                        : 'No transactions found'}
                                                </h3>

                                                <p
                                                    className="text-sm text-gray-500 m-0 mb-3"
                                                    style={{
                                                        maxWidth: '360px',
                                                        lineHeight: '1.6'
                                                    }}
                                                >
                                                    {hasAnyFilterActive
                                                        ? 'Try clearing or broadening your date range, status, or search terms to find records.'
                                                        : 'Your transaction records will appear here. Select a date range and click Fetch to view your reports.'}
                                                </p>

                                                {hasAnyFilterActive && (
                                                    <button
                                                        type="button"
                                                        className="transaction-button"
                                                        onClick={handleResetFilters}
                                                    >
                                                        <i className="pi pi-filter-slash" />
                                                        Reset All Filters
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Table Footer */}
                    <div className="flex justify-content-between align-items-center flex-wrap gap-2 px-3 md:px-4 py-3 border-top-1 border-gray-100">
                        <span className="text-xs text-gray-500">
                            Showing {startRecord} to {endRecord} of {filteredTransactions.length} transactions
                        </span>

                        <div className="flex align-items-center gap-2">
                            <button
                                type="button"
                                className="transaction-button"
                                disabled={currentPage <= 1}
                                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                                style={{
                                    opacity: currentPage <= 1 ? 0.5 : 1,
                                    cursor: currentPage <= 1 ? 'not-allowed' : 'pointer'
                                }}
                            >
                                <i className="pi pi-angle-left" />
                                Previous
                            </button>

                            <button
                                type="button"
                                className="transaction-button"
                                disabled={currentPage >= totalPages || filteredTransactions.length === 0}
                                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                                style={{
                                    opacity: currentPage >= totalPages || filteredTransactions.length === 0 ? 0.5 : 1,
                                    cursor: currentPage >= totalPages || filteredTransactions.length === 0 ? 'not-allowed' : 'pointer'
                                }}
                            >
                                Next
                                <i className="pi pi-angle-right" />
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Dashboard;
