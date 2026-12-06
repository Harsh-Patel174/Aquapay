
import React, { useMemo, useState } from 'react';

interface Transaction {
    id: number;
    date: string;
    time: string;
    userName: string;
    email: string;
    transaction: string;
    transactionId: string;
    utr: string;
    amount: number;
    status: 'Success' | 'Pending' | 'Failed';
}

interface TransferReturnReportProps {
    reportType?: 'transfer' | 'return' | 'combined';
}

const transferTransactions: Transaction[] = [];
const returnTransactions: Transaction[] = [];

const TransferReturnReport = ({
    reportType = 'transfer'
}: TransferReturnReportProps) => {
    const reportTitle =
        reportType === 'combined'
            ? 'Transfer Return Report'
            : reportType === 'return'
              ? 'Return Report'
              : 'Transfer Report';
    const transactions =
        reportType === 'combined'
            ? [...transferTransactions, ...returnTransactions]
            : reportType === 'return'
              ? returnTransactions
              : transferTransactions;
    const [fromDate, setFromDate] = useState('2026-10-12');
    const [toDate, setToDate] = useState('2026-10-12');
    const [searchTerm, setSearchTerm] = useState('');
    const [rowsPerPage, setRowsPerPage] = useState(50);
    const [currentPage, setCurrentPage] = useState(1);
    const [showFilters, setShowFilters] = useState(false);
    const [statusFilter, setStatusFilter] = useState('All');
    const [appliedFromDate, setAppliedFromDate] = useState('2026-10-12');
    const [appliedToDate, setAppliedToDate] = useState('2026-10-12');

    const formatDate = (date: string) => {
        if (!date) return '';
        const [year, month, day] = date.split('-');
        return `${day}-${month}-${year}`;
    };

    const formatAmount = (amount: number) => {
        return amount.toLocaleString('en-IN', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    };

    const filteredTransactions = useMemo(() => {
        const search = searchTerm.trim().toLowerCase();

        return transactions.filter((item) => {
            const matchesSearch =
                !search ||
                [
                    item.userName,
                    item.email,
                    item.transaction,
                    item.transactionId,
                    item.utr,
                    item.status
                ].some((value) => value.toLowerCase().includes(search));

            const matchesStatus =
                statusFilter === 'All' || item.status === statusFilter;

            const matchesDate =
                item.date >= appliedFromDate &&
                item.date <= appliedToDate;

            return matchesSearch && matchesStatus && matchesDate;
        });
    }, [
        transactions,
        searchTerm,
        statusFilter,
        appliedFromDate,
        appliedToDate
    ]);

    const totalPages = Math.max(
        1,
        Math.ceil(filteredTransactions.length / rowsPerPage)
    );

    const startIndex = (currentPage - 1) * rowsPerPage;

    const currentTransactions = filteredTransactions.slice(
        startIndex,
        startIndex + rowsPerPage
    );

    const startRecord =
        filteredTransactions.length === 0 ? 0 : startIndex + 1;

    const endRecord = Math.min(
        startIndex + rowsPerPage,
        filteredTransactions.length
    );

    const totalAmount = filteredTransactions.reduce(
        (total, item) => total + item.amount,
        0
    );

    const handleFetch = () => {
        if (!fromDate || !toDate) {
            alert('Please select both dates.');
            return;
        }

        if (fromDate > toDate) {
            alert('From date cannot be after To date.');
            return;
        }

        setAppliedFromDate(fromDate);
        setAppliedToDate(toDate);
        setCurrentPage(1);
    };

    const handleRefresh = () => {
        setSearchTerm('');
        setStatusFilter('All');
        setFromDate('2026-10-12');
        setToDate('2026-10-12');
        setAppliedFromDate('2026-10-12');
        setAppliedToDate('2026-10-12');
        setCurrentPage(1);
    };

    const handleExport = () => {
        if (filteredTransactions.length === 0) {
            alert('No transactions available to export.');
            return;
        }

        const headers = [
            'Date',
            'Time',
            'User Name',
            'Email',
            'Transaction Details',
            'Transaction ID',
            'UTR',
            'Amount',
            'Status'
        ];

        const rows = filteredTransactions.map((item) => [
            formatDate(item.date),
            item.time,
            item.userName,
            item.email,
            item.transaction,
            item.transactionId,
            item.utr,
            item.amount,
            item.status
        ]);

        const csvContent = [
            headers,
            ...rows
        ].map((row) =>
            row.map((value) =>
                `"${String(value).replace(/"/g, '""')}"`
            ).join(',')
        ).join('\n');

        const blob = new Blob(
            ['\uFEFF' + csvContent],
            { type: 'text/csv;charset=utf-8;' }
        );

        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');

        link.href = url;
        link.download = `${reportTitle.replace(/\s+/g, '-')}.csv`;
        link.click();

        URL.revokeObjectURL(url);
    };

    return (
        <div className="transfer-report-page">

            {/* Page Header */}
            <div className="report-header">
                <div>
                    <h2>{reportTitle}</h2>
                    <p>{filteredTransactions.length} total records</p>
                </div>

                <div className="date-filter-group">
                    <div className="date-field">
                        <label htmlFor="fromDate">From</label>
                        <input
                            id="fromDate"
                            type="date"
                            value={fromDate}
                            onChange={(e) => setFromDate(e.target.value)}
                        />
                    </div>

                    <div className="date-field">
                        <label htmlFor="toDate">To</label>
                        <input
                            id="toDate"
                            type="date"
                            value={toDate}
                            onChange={(e) => setToDate(e.target.value)}
                        />
                    </div>

                    <button
                        type="button"
                        className="fetch-button"
                        onClick={handleFetch}
                    >
                        <i className="pi pi-sync" />
                        Fetch
                    </button>
                </div>
            </div>

            {/* Report Card */}
            <div className="report-card">

                {/* Toolbar */}
                <div className="report-toolbar">

                    <div className="report-search">
                        <i className="pi pi-search" />
                        <input
                            type="text"
                            placeholder="Search..."
                            value={searchTerm}
                            onChange={(e) => {
                                setSearchTerm(e.target.value);
                                setCurrentPage(1);
                            }}
                            aria-label="Search transactions"
                        />
                        <span className="search-shortcut">⌘K</span>
                    </div>

                    <div className="toolbar-actions">

                        <div className="total-amount">
                            ₹ {formatAmount(totalAmount)}
                        </div>

                        <button
                            type="button"
                            className="toolbar-button"
                            onClick={handleExport}
                        >
                            <i className="pi pi-download" />
                            Export
                        </button>

                        <button
                            type="button"
                            className="toolbar-button"
                            onClick={handleRefresh}
                        >
                            <i className="pi pi-sync" />
                            Refresh
                        </button>

                        <button
                            type="button"
                            className={`toolbar-button ${showFilters ? 'filter-active' : ''}`}
                            onClick={() => setShowFilters(!showFilters)}
                        >
                            <i className="pi pi-filter" />
                            Filters
                        </button>

                    </div>
                </div>

                {/* Filter Panel */}
                {showFilters && (
                    <div className="filter-panel">
                        <div className="filter-field">
                            <label htmlFor="statusFilter">
                                Transaction Status
                            </label>

                            <select
                                id="statusFilter"
                                value={statusFilter}
                                onChange={(e) => {
                                    setStatusFilter(e.target.value);
                                    setCurrentPage(1);
                                }}
                            >
                                <option value="All">All Status</option>
                                <option value="Success">Success</option>
                                <option value="Pending">Pending</option>
                                <option value="Failed">Failed</option>
                            </select>
                        </div>

                        <button
                            type="button"
                            className="clear-filter-button"
                            onClick={() => {
                                setStatusFilter('All');
                                setCurrentPage(1);
                            }}
                        >
                            Clear Filters
                        </button>
                    </div>
                )}

                {/* Transaction Table */}
                <div className="report-table-wrapper">
                    <table className="report-table">
                        <thead>
                            <tr>
                                <th className="date-column">DATE</th>
                                <th className="user-column">USER DETAILS</th>
                                <th className="transaction-column">
                                    TRANSACTION DETAILS
                                </th>
                                <th className="reference-column">
                                    REFERENCE DETAILS
                                </th>
                                <th className="amount-column">AMOUNT</th>
                                <th className="status-column">STATUS</th>
                            </tr>
                        </thead>

                        <tbody>
                            {currentTransactions.length > 0 ? (
                                currentTransactions.map((item) => (
                                    <tr key={item.id}>
                                        <td>
                                            <div className="table-primary">
                                                {formatDate(item.date)}
                                            </div>
                                            <div className="table-secondary">
                                                {item.time}
                                            </div>
                                        </td>

                                        <td>
                                            <div className="table-primary">
                                                {item.userName}
                                            </div>
                                            <div className="table-secondary">
                                                {item.email}
                                            </div>
                                        </td>

                                        <td>
                                            <div className="table-primary">
                                                {item.transaction}
                                            </div>
                                            <div className="table-secondary">
                                                {item.transactionId}
                                            </div>
                                        </td>

                                        <td>
                                            <div className="reference-value">
                                                UTR: {item.utr}
                                            </div>
                                        </td>

                                        <td className="amount-cell">
                                            ₹ {formatAmount(item.amount)}
                                        </td>

                                        <td>
                                            <span
                                                className={`status-badge ${item.status.toLowerCase()}`}
                                            >
                                                {item.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={6}>
                                        <div className="empty-report">
                                            <i className="pi pi-inbox" />
                                            <h3>No Transactions Found</h3>
                                            <p>
                                                No transactions match the selected
                                                date range or search criteria.
                                            </p>
                                            <button
                                                type="button"
                                                onClick={handleRefresh}
                                            >
                                                Reset Report
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Footer */}
                <div className="report-footer">

                    <div className="footer-indicator">
                        <span />
                    </div>

                    <div className="pagination-controls">
                        <span className="rows-label">
                            Rows per page:
                        </span>

                        <select
                            value={rowsPerPage}
                            onChange={(e) => {
                                setRowsPerPage(Number(e.target.value));
                                setCurrentPage(1);
                            }}
                            aria-label="Rows per page"
                        >
                            <option value={5}>5</option>
                            <option value={10}>10</option>
                            <option value={25}>25</option>
                            <option value={50}>50</option>
                        </select>

                        <span className="page-count">
                            {startRecord}-{endRecord} of {filteredTransactions.length}
                        </span>

                        <div className="pagination-arrows">
                            <button
                                type="button"
                                disabled={currentPage === 1}
                                onClick={() =>
                                    setCurrentPage((page) => Math.max(1, page - 1))
                                }
                                aria-label="Previous page"
                            >
                                <i className="pi pi-angle-left" />
                            </button>

                            <button
                                type="button"
                                disabled={currentPage >= totalPages}
                                onClick={() =>
                                    setCurrentPage((page) =>
                                        Math.min(totalPages, page + 1)
                                    )
                                }
                                aria-label="Next page"
                            >
                                <i className="pi pi-angle-right" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Styling */}
            <style>{`
                
.transfer-report-page {
    width: 100%;
    min-height: 100vh;
    padding: 16px 18px;
    box-sizing: border-box;
    background: #F7F9FC;
    color: #172B45;
}

.report-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    margin-bottom: 17px;
}

.report-header h2 {
    margin: 0 0 5px;
    font-size: 23px;
    font-weight: 600;
    color: #172B45;
    letter-spacing: -0.4px;
}

.report-header p {
    margin: 0;
    font-size: 12px;
    color: #526A88;
}

.date-filter-group {
    display: flex;
    align-items: center;
    gap: 10px;
}

.date-field {
    position: relative;
    width: 155px;
    height: 44px;
    border: 1px solid #D7E0EC;
    border-radius: 8px;
    background: #FFFFFF;
    box-sizing: border-box;
    padding: 13px 9px 2px;
}

.date-field label {
    position: absolute;
    top: -7px;
    left: 8px;
    padding: 0 3px;
    background: #F7F9FC;
    color: #71839C;
    font-size: 11px;
}

.date-field input {
    width: 100%;
    height: 100%;
    border: none;
    outline: none;
    background: transparent;
    color: #263449;
    font-size: 14px;
    min-width: 0;
}

.fetch-button {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    height: 44px;
    min-width: 86px;
    padding: 0 14px;
    border: 1px solid #2860E9;
    border-radius: 8px;
    background: #2860E9;
    color: #FFFFFF;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
}

.fetch-button i {
    font-size: 12px;
}

.report-card {
    display: flex;
    flex-direction: column;
    width: 100%;
    min-height: 390px;
    background: #FFFFFF;
    border: 1px solid #E7ECF4;
    border-radius: 11px;
    overflow: hidden;
    box-sizing: border-box;
}

.report-toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 12px;
    padding: 16px;
}

.report-search {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 390px;
    max-width: 100%;
    height: 36px;
    padding: 0 12px;
    border: 1px solid #D7E0EC;
    border-radius: 7px;
    background: #FFFFFF;
    box-sizing: border-box;
}

.report-search i {
    color: #94A3B8;
    font-size: 14px;
}

.report-search input {
    flex: 1;
    min-width: 0;
    height: 100%;
    border: none;
    outline: none;
    background: transparent;
    font-size: 13px;
    color: #334155;
}

.report-search input::placeholder {
    color: #94A3B8;
}

.search-shortcut {
    color: #94A3B8;
    font-size: 12px;
}

.toolbar-actions {
    display: flex;
    align-items: center;
    gap: 9px;
}

.total-amount {
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 78px;
    height: 36px;
    padding: 0 11px;
    border: 1px solid #34D399;
    border-radius: 7px;
    color: #059669;
    background: #FFFFFF;
    font-size: 13px;
    font-weight: 600;
    white-space: nowrap;
    box-sizing: border-box;
}

.toolbar-button {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    height: 36px;
    padding: 0 12px;
    border: 1px solid #38BDF8;
    border-radius: 7px;
    background: #FFFFFF;
    color: #1877F2;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    white-space: nowrap;
    transition: background 0.2s ease;
}

.toolbar-button:hover,
.toolbar-button.filter-active {
    background: #EFF6FF;
}

.toolbar-button i {
    font-size: 13px;
}

.filter-panel {
    display: flex;
    align-items: flex-end;
    gap: 14px;
    padding: 13px 16px;
    border-top: 1px solid #EDF1F5;
    background: #F8FAFC;
}

.filter-field {
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.filter-field label {
    color: #64748B;
    font-size: 13px;
}

.filter-field select {
    min-width: 150px;
    height: 36px;
    border: 1px solid #D7E0EC;
    border-radius: 6px;
    background: #FFFFFF;
    padding: 0 8px;
    color: #334155;
    font-size: 13px;
}

.clear-filter-button {
    height: 36px;
    padding: 0 13px;
    border: 1px solid #D7E0EC;
    border-radius: 6px;
    background: #FFFFFF;
    color: #52647D;
    font-size: 13px;
    cursor: pointer;
}

.report-table-wrapper {
    flex: 1;
    width: 100%;
    overflow-x: auto;
}

.report-table {
    width: 100%;
    min-width: 850px;
    border-collapse: collapse;
    table-layout: fixed;
}

.report-table thead {
    background: #F8FAFC;
}

.report-table th {
    height: 46px;
    padding: 0 13px;
    border-top: 1px solid #F0F3F7;
    border-bottom: 1px solid #E8EDF4;
    text-align: left;
    color: #334155;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.3px;
    white-space: nowrap;
}

.report-table td {
    height: 65px;
    padding: 10px 13px;
    border-bottom: 1px solid #F0F3F7;
    vertical-align: middle;
    box-sizing: border-box;
}

.report-table tbody tr:hover {
    background: #FBFCFF;
}

.report-table tbody tr:last-child td {
    border-bottom: none;
}

.date-column { width: 14%; }
.user-column { width: 21%; }
.transaction-column { width: 21%; }
.reference-column { width: 22%; }

.amount-column {
    width: 12%;
    text-align: center !important;
}

.status-column {
    width: 10%;
    text-align: center !important;
}

.table-primary {
    margin-bottom: 5px;
    color: #172B45;
    font-size: 14px;
    font-weight: 500;
    overflow-wrap: anywhere;
}

.table-secondary {
    color: #8295B0;
    font-size: 12px;
    overflow-wrap: anywhere;
}

.reference-value {
    color: #64748B;
    font-size: 13px;
    font-family: monospace;
    overflow-wrap: anywhere;
}

.amount-cell {
    text-align: center;
    color: #172B45;
    font-size: 14px;
    font-weight: 600;
    white-space: nowrap;
}

.status-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 53px;
    padding: 5px 11px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 500;
    white-space: nowrap;
}

.status-badge.success {
    color: #059669;
    background: #ECFDF5;
    border: 1px solid #A7F3D0;
}

.status-badge.pending {
    color: #D97706;
    background: #FFFBEB;
    border: 1px solid #FDE68A;
}

.status-badge.failed {
    color: #DC2626;
    background: #FEF2F2;
    border: 1px solid #FECACA;
}

.empty-report {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 220px;
    text-align: center;
}

.empty-report > i {
    color: #94A3B8;
    font-size: 30px;
}

.empty-report h3 {
    margin: 12px 0 5px;
    color: #263449;
    font-size: 16px;
}

.empty-report p {
    color: #8295B0;
    font-size: 13px;
}

.empty-report button {
    border: none;
    border-radius: 6px;
    background: #EFF6FF;
    color: #2563EB;
    padding: 8px 13px;
    font-size: 13px;
    cursor: pointer;
}

.report-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 46px;
    padding: 0 19px;
    border-top: 1px solid #E8EDF4;
    box-sizing: border-box;
}

.footer-indicator span {
    display: block;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #CBD5E1;
}

.pagination-controls {
    display: flex;
    align-items: center;
    gap: 13px;
    color: #52647D;
    font-size: 13px;
}

.rows-label,
.page-count {
    white-space: nowrap;
}

.pagination-controls select {
    width: 40px;
    height: 28px;
    padding: 0 2px;
    border: none;
    border-bottom: 1px solid #D7E0EC;
    outline: none;
    background: #FFFFFF;
    color: #172B45;
    font-size: 13px;
    cursor: pointer;
}

.pagination-arrows {
    display: flex;
    align-items: center;
    gap: 8px;
}

.pagination-arrows button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 22px;
    height: 26px;
    border: none;
    background: transparent;
    color: #64748B;
    cursor: pointer;
}

.pagination-arrows button:disabled {
    color: #CBD5E1;
    cursor: not-allowed;
}

@media (max-width: 900px) {
    .report-header {
        align-items: flex-start;
        flex-direction: column;
    }

    .date-filter-group {
        width: 100%;
        flex-wrap: wrap;
    }

    .report-toolbar {
        align-items: flex-start;
        flex-direction: column;
    }

    .report-search {
        width: 100%;
    }

    .toolbar-actions {
        width: 100%;
        flex-wrap: wrap;
    }
}

@media (max-width: 600px) {
    .transfer-report-page {
        padding: 12px;
    }

    .report-header h2 {
        font-size: 21px;
    }

    .date-filter-group {
        display: grid;
        grid-template-columns: 1fr 1fr;
    }

    .date-field {
        width: 100%;
    }

    .fetch-button {
        grid-column: 1 / -1;
        width: 100%;
    }

    .toolbar-actions {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .total-amount,
    .toolbar-button {
        width: 100%;
    }

    .report-footer {
        align-items: flex-start;
        flex-direction: column;
        gap: 12px;
        padding: 12px;
    }

    .pagination-controls {
        width: 100%;
        justify-content: space-between;
        gap: 6px;
        font-size: 11px;
    }

    .filter-panel {
        flex-wrap: wrap;
    }
}

            `}</style>

        </div>
    );
};

export default TransferReturnReport;
