import React, { useState, useMemo } from 'react';

export interface Column<T> {
    header: string;
    accessor: (item: T) => React.ReactNode;
    className?: string;
    style?: React.CSSProperties;
}

export interface KpiCard {
    label: string;
    value: string;
    icon: string;
    color?: string; // 'blue' | 'green' | 'amber' | 'purple' | 'red'
    subtext?: string;
}

export interface ReportTableProps<T extends { id: string | number; status?: string; amount?: number; date?: string }> {
    title: string;
    subtitle?: string;
    columns: Column<T>[];
    data: T[];
    kpiCards?: KpiCard[];
    exportFilename?: string;
    renderDetails?: (item: T) => React.ReactNode;
}

export function ReportTable<T extends { id: string | number; status?: string; amount?: number; date?: string }>({
    title,
    subtitle,
    columns,
    data,
    kpiCards,
    exportFilename,
    renderDetails
}: ReportTableProps<T>) {
    const now = new Date();
    const today = now.toISOString().split('T')[0];
    const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split('T')[0];
    const [fromDate, setFromDate] = useState(firstDayOfMonth);
    const [toDate, setToDate] = useState(today);
    const [appliedFromDate, setAppliedFromDate] = useState(firstDayOfMonth);
    const [appliedToDate, setAppliedToDate] = useState(today);

    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [showFilters, setShowFilters] = useState(false);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedItem, setSelectedItem] = useState<T | null>(null);

    // Filtering
    const filteredData = useMemo(() => {
        return data.filter((item) => {
            // Status filter
            if (statusFilter !== 'All' && item.status) {
                if (item.status.toLowerCase() !== statusFilter.toLowerCase()) return false;
            }

            // Date filter
            if (item.date) {
                if (appliedFromDate && item.date < appliedFromDate) return false;
                if (appliedToDate && item.date > appliedToDate) return false;
            }

            // Search filter
            if (searchTerm.trim()) {
                const term = searchTerm.toLowerCase();
                const json = JSON.stringify(item).toLowerCase();
                if (!json.includes(term)) return false;
            }

            return true;
        });
    }, [data, statusFilter, appliedFromDate, appliedToDate, searchTerm]);

    const totalAmount = useMemo(() => {
        return filteredData.reduce((acc, curr) => acc + (curr.amount || 0), 0);
    }, [filteredData]);

    // Pagination
    const totalPages = Math.max(1, Math.ceil(filteredData.length / rowsPerPage));
    const startIndex = (currentPage - 1) * rowsPerPage;
    const currentRows = filteredData.slice(startIndex, startIndex + rowsPerPage);
    const startRecord = filteredData.length === 0 ? 0 : startIndex + 1;
    const endRecord = Math.min(startIndex + rowsPerPage, filteredData.length);

    const handleFetch = () => {
        setAppliedFromDate(fromDate);
        setAppliedToDate(toDate);
        setCurrentPage(1);
    };

    const handleRefresh = () => {
        setSearchTerm('');
        setStatusFilter('All');
        setFromDate(firstDayOfMonth);
        setToDate(today);
        setAppliedFromDate(firstDayOfMonth);
        setAppliedToDate(today);
        setCurrentPage(1);
    };

    const handleExport = () => {
        if (filteredData.length === 0) {
            alert('No data to export.');
            return;
        }

        const headers = columns.map((c) => c.header);
        const rows = filteredData.map((item) => {
            return columns.map((c) => {
                const val = c.accessor(item);
                if (typeof val === 'string' || typeof val === 'number') return val;
                // fallback for nested jsx string extract
                return JSON.stringify(val);
            });
        });

        const csvContent = [
            headers.join(','),
            ...rows.map((row) =>
                row
                    .map((val) => `"${String(val).replace(/"/g, '""')}"`)
                    .join(',')
            )
        ].join('\n');

        const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${(exportFilename || title).toLowerCase().replace(/\s+/g, '_')}_${today}.csv`;
        a.click();
        URL.revokeObjectURL(url);
    };

    const formatAmount = (num: number) => {
        return num.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    };

    return (
        <div className="report-container">
            {/* Page Header */}
            <div className="report-page-header">
                <div>
                    <h1 className="report-page-title">{title}</h1>
                    <p className="report-page-subtitle">
                        {subtitle || `Detailed view and transaction analysis for ${title.toLowerCase()}`}
                    </p>
                </div>

                <div className="date-filter-box">
                    <div className="date-input-wrap">
                        <label>From</label>
                        <input
                            type="date"
                            value={fromDate}
                            onChange={(e) => setFromDate(e.target.value)}
                        />
                    </div>

                    <div className="date-input-wrap">
                        <label>To</label>
                        <input
                            type="date"
                            value={toDate}
                            onChange={(e) => setToDate(e.target.value)}
                        />
                    </div>

                    <button type="button" className="fetch-btn" onClick={handleFetch}>
                        <i className="pi pi-sync" />
                        Fetch
                    </button>
                </div>
            </div>

            {/* KPI Summary Cards */}
            {kpiCards && kpiCards.length > 0 && (
                <div className="kpi-grid">
                    {kpiCards.map((kpi, idx) => (
                        <div key={idx} className="kpi-card">
                            <div className="kpi-content">
                                <span className="kpi-label">{kpi.label}</span>
                                <div className="kpi-value">{kpi.value}</div>
                                {kpi.subtext && <span className="kpi-subtext">{kpi.subtext}</span>}
                            </div>
                            <div className={`kpi-icon-badge ${kpi.color || 'blue'}`}>
                                <i className={kpi.icon} />
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Main Table Card */}
            <div className="report-main-card">
                {/* Toolbar */}
                <div className="report-toolbar">
                    <div className="search-box">
                        <i className="pi pi-search search-icon" />
                        <input
                            type="text"
                            placeholder="Search records, reference, user, UTR..."
                            value={searchTerm}
                            onChange={(e) => {
                                setSearchTerm(e.target.value);
                                setCurrentPage(1);
                            }}
                        />
                        {searchTerm && (
                            <button
                                type="button"
                                className="clear-search-btn"
                                onClick={() => setSearchTerm('')}
                            >
                                <i className="pi pi-times" />
                            </button>
                        )}
                    </div>

                    <div className="toolbar-right">
                        <div className="total-amount-badge" title="Total Volume">
                            ₹ {formatAmount(totalAmount)}
                        </div>

                        <button type="button" className="tool-btn" onClick={handleExport}>
                            <i className="pi pi-download" />
                            <span>Export</span>
                        </button>

                        <button type="button" className="tool-btn" onClick={handleRefresh}>
                            <i className="pi pi-refresh" />
                            <span>Refresh</span>
                        </button>

                        <button
                            type="button"
                            className={`tool-btn ${showFilters ? 'active' : ''}`}
                            onClick={() => setShowFilters(!showFilters)}
                        >
                            <i className="pi pi-filter" />
                            <span>Filters</span>
                        </button>
                    </div>
                </div>

                {/* Filter Drawer / Panel */}
                {showFilters && (
                    <div className="filter-panel-inner">
                        <div className="filter-item">
                            <label>Status Filter</label>
                            <select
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

                        <button
                            type="button"
                            className="clear-all-filter-btn"
                            onClick={() => {
                                setStatusFilter('All');
                                setCurrentPage(1);
                            }}
                        >
                            Reset Filters
                        </button>
                    </div>
                )}

                {/* Table */}
                <div className="table-responsive">
                    <table className="custom-report-table">
                        <thead>
                            <tr>
                                {columns.map((col, index) => (
                                    <th
                                        key={index}
                                        className={col.className || ''}
                                        style={col.style}
                                    >
                                        {col.header}
                                    </th>
                                ))}
                                {renderDetails && <th className="action-th">ACTION</th>}
                            </tr>
                        </thead>
                        <tbody>
                            {currentRows.length > 0 ? (
                                currentRows.map((item, rowIndex) => (
                                    <tr key={item.id || rowIndex}>
                                        {columns.map((col, cIndex) => (
                                            <td
                                                key={cIndex}
                                                className={col.className || ''}
                                                style={col.style}
                                            >
                                                {col.accessor(item)}
                                            </td>
                                        ))}
                                        {renderDetails && (
                                            <td className="action-td">
                                                <button
                                                    type="button"
                                                    className="view-detail-btn"
                                                    title="View details"
                                                    onClick={() => setSelectedItem(item)}
                                                >
                                                    <i className="pi pi-eye" />
                                                </button>
                                            </td>
                                        )}
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td
                                        colSpan={columns.length + (renderDetails ? 1 : 0)}
                                        className="empty-cell"
                                    >
                                        <div className="empty-state">
                                            <div className="empty-icon-wrap">
                                                <i className="pi pi-search" />
                                            </div>
                                            <h3>No transactions found</h3>
                                            <p>No records match your selected date range or search query.</p>
                                            <button
                                                type="button"
                                                className="btn-reset"
                                                onClick={handleRefresh}
                                            >
                                                Clear Filters & Refresh
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination Footer */}
                <div className="table-pagination">
                    <div className="records-count">
                        Showing <strong>{startRecord}</strong> to <strong>{endRecord}</strong> of{' '}
                        <strong>{filteredData.length}</strong> entries
                    </div>

                    <div className="pagination-actions">
                        <div className="rows-select-wrap">
                            <span>Rows:</span>
                            <select
                                value={rowsPerPage}
                                onChange={(e) => {
                                    setRowsPerPage(Number(e.target.value));
                                    setCurrentPage(1);
                                }}
                            >
                                <option value={10}>10</option>
                                <option value={25}>25</option>
                                <option value={50}>50</option>
                                <option value={100}>100</option>
                            </select>
                        </div>

                        <div className="page-nav-btns">
                            <button
                                type="button"
                                className="nav-btn"
                                disabled={currentPage === 1}
                                onClick={() => setCurrentPage(1)}
                                title="First page"
                            >
                                <i className="pi pi-angle-double-left" />
                            </button>
                            <button
                                type="button"
                                className="nav-btn"
                                disabled={currentPage === 1}
                                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                                title="Previous page"
                            >
                                <i className="pi pi-angle-left" />
                            </button>
                            <span className="current-page-pill">
                                {currentPage} / {totalPages}
                            </span>
                            <button
                                type="button"
                                className="nav-btn"
                                disabled={currentPage >= totalPages}
                                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                                title="Next page"
                            >
                                <i className="pi pi-angle-right" />
                            </button>
                            <button
                                type="button"
                                className="nav-btn"
                                disabled={currentPage >= totalPages}
                                onClick={() => setCurrentPage(totalPages)}
                                title="Last page"
                            >
                                <i className="pi pi-angle-double-right" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Modal for viewing detailed transaction breakdown */}
            {selectedItem && (
                <div className="modal-backdrop" onClick={() => setSelectedItem(null)}>
                    <div className="modal-card" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <div>
                                <h3>Transaction Details</h3>
                                <span className="modal-sub">ID: #{selectedItem.id}</span>
                            </div>
                            <button
                                type="button"
                                className="close-btn"
                                onClick={() => setSelectedItem(null)}
                            >
                                <i className="pi pi-times" />
                            </button>
                        </div>

                        <div className="modal-body">
                            {renderDetails ? (
                                renderDetails(selectedItem)
                            ) : (
                                <pre className="json-dump">
                                    {JSON.stringify(selectedItem, null, 2)}
                                </pre>
                            )}
                        </div>

                        <div className="modal-footer">
                            <button
                                type="button"
                                className="btn-modal-close"
                                onClick={() => setSelectedItem(null)}
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Scoped CSS */}
            <style>{`
                .report-container {
                    width: 100%;
                    padding: 4px 6px 40px;
                    box-sizing: border-box;
                    color: #0F172A;
                }

                .report-page-header {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    flex-wrap: wrap;
                    gap: 16px;
                    margin-bottom: 22px;
                }

                .report-page-title {
                    font-size: 22px;
                    font-weight: 700;
                    color: #0F172A;
                    margin: 0 0 4px;
                    letter-spacing: -0.02em;
                }

                .report-page-subtitle {
                    font-size: 13px;
                    color: #64748B;
                    margin: 0;
                }

                .date-filter-box {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    flex-wrap: wrap;
                }

                .date-input-wrap {
                    position: relative;
                    width: 145px;
                    height: 40px;
                    border: 1px solid #CBD5E1;
                    border-radius: 8px;
                    background: #FFFFFF;
                    padding: 10px 10px 2px;
                    box-sizing: border-box;
                }

                .date-input-wrap label {
                    position: absolute;
                    top: -7px;
                    left: 8px;
                    background: #FFFFFF;
                    padding: 0 4px;
                    font-size: 10px;
                    font-weight: 600;
                    color: #64748B;
                    border-radius: 2px;
                }

                .date-input-wrap input {
                    width: 100%;
                    height: 100%;
                    border: none;
                    outline: none;
                    background: transparent;
                    color: #0F172A;
                    font-size: 13px;
                    font-weight: 500;
                }

                .fetch-btn {
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    height: 40px;
                    padding: 0 16px;
                    background: #2563EB;
                    color: #FFFFFF;
                    border: none;
                    border-radius: 8px;
                    font-size: 13px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.15s ease;
                }

                .fetch-btn:hover {
                    background: #1D4ED8;
                }

                .kpi-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
                    gap: 16px;
                    margin-bottom: 22px;
                }

                .kpi-card {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    background: #FFFFFF;
                    border: 1px solid #E2E8F0;
                    border-radius: 12px;
                    padding: 18px 20px;
                    box-shadow: 0 1px 2px rgba(15, 23, 42, 0.03);
                }

                .kpi-label {
                    font-size: 12px;
                    font-weight: 600;
                    color: #64748B;
                    text-transform: uppercase;
                    letter-spacing: 0.04em;
                }

                .kpi-value {
                    font-size: 22px;
                    font-weight: 700;
                    color: #0F172A;
                    margin-top: 4px;
                    letter-spacing: -0.02em;
                }

                .kpi-subtext {
                    font-size: 11px;
                    color: #10B981;
                    font-weight: 500;
                    margin-top: 3px;
                    display: block;
                }

                .kpi-icon-badge {
                    width: 44px;
                    height: 44px;
                    border-radius: 10px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 18px;
                    flex-shrink: 0;
                }

                .kpi-icon-badge.blue {
                    background: #EFF6FF;
                    color: #2563EB;
                }

                .kpi-icon-badge.green {
                    background: #ECFDF5;
                    color: #059669;
                }

                .kpi-icon-badge.amber {
                    background: #FFFBEB;
                    color: #D97706;
                }

                .kpi-icon-badge.purple {
                    background: #F5F3FF;
                    color: #7C3AED;
                }

                .kpi-icon-badge.red {
                    background: #FEF2F2;
                    color: #DC2626;
                }

                .report-main-card {
                    background: #FFFFFF;
                    border: 1px solid #E2E8F0;
                    border-radius: 12px;
                    overflow: hidden;
                    box-shadow: 0 1px 3px rgba(15, 23, 42, 0.04);
                }

                .report-toolbar {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    flex-wrap: wrap;
                    gap: 12px;
                    padding: 16px 20px;
                    border-bottom: 1px solid #F1F5F9;
                }

                .search-box {
                    position: relative;
                    width: 100%;
                    max-width: 360px;
                }

                .search-icon {
                    position: absolute;
                    left: 12px;
                    top: 50%;
                    transform: translateY(-50%);
                    color: #94A3B8;
                    font-size: 13px;
                }

                .search-box input {
                    width: 100%;
                    height: 38px;
                    padding: 0 32px 0 34px;
                    border: 1px solid #CBD5E1;
                    border-radius: 8px;
                    font-size: 13px;
                    color: #0F172A;
                    background: #F8FAFC;
                    outline: none;
                    transition: all 0.15s ease;
                    box-sizing: border-box;
                }

                .search-box input:focus {
                    background: #FFFFFF;
                    border-color: #3B82F6;
                    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
                }

                .clear-search-btn {
                    position: absolute;
                    right: 8px;
                    top: 50%;
                    transform: translateY(-50%);
                    border: none;
                    background: transparent;
                    color: #94A3B8;
                    cursor: pointer;
                    padding: 4px;
                }

                .toolbar-right {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    flex-wrap: wrap;
                }

                .total-amount-badge {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    min-width: 78px;
                    height: 38px;
                    padding: 0 12px;
                    border: 1px solid #34D399;
                    border-radius: 8px;
                    color: #059669;
                    background: #FFFFFF;
                    font-size: 13.5px;
                    font-weight: 600;
                    white-space: nowrap;
                    box-sizing: border-box;
                }

                .tool-btn {
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    height: 38px;
                    padding: 0 13px;
                    border: 1px solid #CBD5E1;
                    background: #FFFFFF;
                    color: #334155;
                    border-radius: 8px;
                    font-size: 12.5px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.15s ease;
                }

                .tool-btn:hover {
                    background: #F8FAFC;
                    color: #0F172A;
                    border-color: #94A3B8;
                }

                .tool-btn.active {
                    background: #EFF6FF;
                    border-color: #3B82F6;
                    color: #2563EB;
                }

                .filter-panel-inner {
                    display: flex;
                    align-items: center;
                    gap: 16px;
                    padding: 12px 20px;
                    background: #F8FAFC;
                    border-bottom: 1px solid #E2E8F0;
                }

                .filter-item {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }

                .filter-item label {
                    font-size: 12px;
                    font-weight: 600;
                    color: #475569;
                }

                .filter-item select {
                    height: 34px;
                    padding: 0 10px;
                    border: 1px solid #CBD5E1;
                    border-radius: 6px;
                    background: #FFFFFF;
                    font-size: 12.5px;
                    color: #0F172A;
                    outline: none;
                }

                .clear-all-filter-btn {
                    border: none;
                    background: transparent;
                    color: #DC2626;
                    font-size: 12px;
                    font-weight: 600;
                    cursor: pointer;
                    padding: 4px 8px;
                }

                .clear-all-filter-btn:hover {
                    text-decoration: underline;
                }

                .table-responsive {
                    width: 100%;
                    overflow-x: auto;
                }

                .custom-report-table {
                    width: 100%;
                    border-collapse: collapse;
                    text-align: left;
                }

                .custom-report-table th {
                    background: #F8FAFC;
                    padding: 12px 18px;
                    font-size: 11.5px;
                    font-weight: 700;
                    color: #475569;
                    text-transform: uppercase;
                    letter-spacing: 0.05em;
                    border-bottom: 1px solid #E2E8F0;
                    white-space: nowrap;
                }

                .custom-report-table td {
                    padding: 13px 18px;
                    font-size: 13px;
                    color: #1E293B;
                    border-bottom: 1px solid #F1F5F9;
                    vertical-align: middle;
                }

                .custom-report-table tr:hover td {
                    background: #F8FAFC;
                }

                .action-th, .action-td {
                    text-align: center;
                    width: 70px;
                }

                .view-detail-btn {
                    width: 32px;
                    height: 32px;
                    border: 1px solid #E2E8F0;
                    border-radius: 6px;
                    background: #FFFFFF;
                    color: #64748B;
                    cursor: pointer;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    transition: all 0.15s ease;
                }

                .view-detail-btn:hover {
                    background: #EFF6FF;
                    border-color: #3B82F6;
                    color: #2563EB;
                }

                .table-primary-text {
                    font-weight: 600;
                    color: #0F172A;
                }

                .table-sub-text {
                    font-size: 11.5px;
                    color: #64748B;
                    margin-top: 2px;
                }

                .status-tag {
                    display: inline-flex;
                    align-items: center;
                    gap: 5px;
                    padding: 3px 9px;
                    border-radius: 9999px;
                    font-size: 11px;
                    font-weight: 600;
                    letter-spacing: 0.02em;
                }

                .status-tag.success {
                    background: #DCFCE7;
                    color: #15803D;
                }

                .status-tag.pending {
                    background: #FEF3C7;
                    color: #B45309;
                }

                .status-tag.failed {
                    background: #FEE2E2;
                    color: #B91C1C;
                }

                .status-tag.approved {
                    background: #E0E7FF;
                    color: #4338CA;
                }

                .empty-cell {
                    padding: 48px 20px !important;
                    text-align: center;
                }

                .empty-state {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                }

                .empty-icon-wrap {
                    width: 52px;
                    height: 52px;
                    border-radius: 50%;
                    background: #F1F5F9;
                    color: #94A3B8;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 22px;
                    margin-bottom: 12px;
                }

                .empty-state h3 {
                    font-size: 16px;
                    font-weight: 700;
                    color: #0F172A;
                    margin: 0 0 6px;
                }

                .empty-state p {
                    font-size: 13px;
                    color: #64748B;
                    margin: 0 0 16px;
                }

                .btn-reset {
                    padding: 8px 16px;
                    background: #2563EB;
                    color: #FFFFFF;
                    border: none;
                    border-radius: 8px;
                    font-size: 12.5px;
                    font-weight: 600;
                    cursor: pointer;
                }

                .table-pagination {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    flex-wrap: wrap;
                    gap: 16px;
                    padding: 14px 20px;
                    background: #FFFFFF;
                    border-top: 1px solid #F1F5F9;
                }

                .records-count {
                    font-size: 12.5px;
                    color: #64748B;
                }

                .pagination-actions {
                    display: flex;
                    align-items: center;
                    gap: 16px;
                }

                .rows-select-wrap {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    font-size: 12px;
                    color: #64748B;
                }

                .rows-select-wrap select {
                    height: 30px;
                    padding: 0 8px;
                    border: 1px solid #CBD5E1;
                    border-radius: 6px;
                    background: #FFFFFF;
                    font-size: 12px;
                    color: #0F172A;
                }

                .page-nav-btns {
                    display: flex;
                    align-items: center;
                    gap: 5px;
                }

                .nav-btn {
                    width: 30px;
                    height: 30px;
                    border: 1px solid #CBD5E1;
                    border-radius: 6px;
                    background: #FFFFFF;
                    color: #475569;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    font-size: 12px;
                    transition: all 0.15s ease;
                }

                .nav-btn:hover:not(:disabled) {
                    background: #F1F5F9;
                    color: #0F172A;
                }

                .nav-btn:disabled {
                    opacity: 0.4;
                    cursor: not-allowed;
                }

                .current-page-pill {
                    font-size: 12px;
                    font-weight: 600;
                    color: #334155;
                    padding: 0 8px;
                }

                /* Modal */
                .modal-backdrop {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(15, 23, 42, 0.45);
                    backdrop-filter: blur(2px);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 1500;
                    padding: 16px;
                }

                .modal-card {
                    background: #FFFFFF;
                    border-radius: 14px;
                    width: 100%;
                    max-width: 520px;
                    box-shadow: 0 20px 40px rgba(15, 23, 42, 0.15);
                    overflow: hidden;
                    animation: scaleUp 0.15s ease-out;
                }

                @keyframes scaleUp {
                    from { transform: scale(0.96); opacity: 0; }
                    to { transform: scale(1); opacity: 1; }
                }

                .modal-header {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 18px 22px;
                    border-bottom: 1px solid #E2E8F0;
                }

                .modal-header h3 {
                    margin: 0;
                    font-size: 17px;
                    font-weight: 700;
                    color: #0F172A;
                }

                .modal-sub {
                    font-size: 11.5px;
                    color: #64748B;
                }

                .close-btn {
                    border: none;
                    background: transparent;
                    color: #94A3B8;
                    font-size: 16px;
                    cursor: pointer;
                    padding: 4px;
                }

                .close-btn:hover {
                    color: #0F172A;
                }

                .modal-body {
                    padding: 20px 22px;
                    max-height: 70vh;
                    overflow-y: auto;
                }

                .modal-footer {
                    padding: 14px 22px;
                    background: #F8FAFC;
                    border-top: 1px solid #E2E8F0;
                    display: flex;
                    justify-content: flex-end;
                }

                .btn-modal-close {
                    padding: 8px 18px;
                    border: 1px solid #CBD5E1;
                    border-radius: 8px;
                    background: #FFFFFF;
                    color: #334155;
                    font-size: 13px;
                    font-weight: 600;
                    cursor: pointer;
                }

                .btn-modal-close:hover {
                    background: #F1F5F9;
                }

                .detail-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 14px;
                }

                .detail-row {
                    display: flex;
                    flex-direction: column;
                }

                .detail-label {
                    font-size: 11px;
                    font-weight: 600;
                    text-transform: uppercase;
                    color: #64748B;
                    letter-spacing: 0.03em;
                }

                .detail-val {
                    font-size: 13.5px;
                    font-weight: 600;
                    color: #0F172A;
                    margin-top: 2px;
                }
            `}</style>
        </div>
    );
}
