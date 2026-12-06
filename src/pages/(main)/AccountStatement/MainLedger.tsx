import React from 'react';
import { ReportTable, Column, KpiCard } from '../TransactionReport/ReportTable';

interface MainLedgerItem {
    id: string;
    date: string;
    time: string;
    narration: string;
    referenceId: string;
    type: 'Credit' | 'Debit';
    debitAmount: number;
    creditAmount: number;
    runningBalance: number;
    channel: string;
    status: 'Success' | 'Pending' | 'Failed';
    amount?: number;
}

const mainLedgerData: MainLedgerItem[] = [];

export default function MainLedger() {
    const kpiCards: KpiCard[] = [
        {
            label: 'Net Available Balance',
            value: '₹ 0.00',
            icon: 'pi pi-wallet',
            color: 'blue',
            subtext: 'Current operating ledger'
        },
        {
            label: 'Total Inflow (Credits)',
            value: '₹ 0.00',
            icon: 'pi pi-arrow-down-left',
            color: 'green',
            subtext: '0 collections received'
        },
        {
            label: 'Total Outflow (Debits)',
            value: '₹ 0.00',
            icon: 'pi pi-arrow-up-right',
            color: 'red',
            subtext: '0 payouts & settlements'
        },
        {
            label: 'Total Entries',
            value: '0 Entries',
            icon: 'pi pi-book',
            color: 'purple',
            subtext: 'Fully audited passbook'
        }
    ];

    const columns: Column<MainLedgerItem>[] = [
        {
            header: 'DATE & TIME',
            accessor: (item) => (
                <div>
                    <div className="table-primary-text">{item.date}</div>
                    <div className="table-sub-text">{item.time}</div>
                </div>
            )
        },
        {
            header: 'NARRATION / TRANSACTION DETAILS',
            accessor: (item) => (
                <div>
                    <div className="table-primary-text">{item.narration}</div>
                    <div className="table-sub-text">Ref: {item.referenceId} • {item.channel}</div>
                </div>
            )
        },
        {
            header: 'ENTRY TYPE',
            accessor: (item) => (
                <span
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        padding: '3px 9px',
                        borderRadius: '9999px',
                        fontSize: '11px',
                        fontWeight: 600,
                        background: item.type === 'Credit' ? '#DCFCE7' : '#FEE2E2',
                        color: item.type === 'Credit' ? '#15803D' : '#B91C1C'
                    }}
                >
                    <i
                        className={item.type === 'Credit' ? 'pi pi-plus' : 'pi pi-minus'}
                        style={{ fontSize: '9px' }}
                    />
                    {item.type}
                </span>
            )
        },
        {
            header: 'DEBIT (-)',
            accessor: (item) => (
                <div style={{ color: item.debitAmount > 0 ? '#DC2626' : '#94A3B8', fontWeight: 600 }}>
                    {item.debitAmount > 0 ? `- ₹ ${item.debitAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}` : '—'}
                </div>
            )
        },
        {
            header: 'CREDIT (+)',
            accessor: (item) => (
                <div style={{ color: item.creditAmount > 0 ? '#16A34A' : '#94A3B8', fontWeight: 600 }}>
                    {item.creditAmount > 0 ? `+ ₹ ${item.creditAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}` : '—'}
                </div>
            )
        },
        {
            header: 'CLOSING BALANCE',
            accessor: (item) => (
                <div className="table-primary-text" style={{ fontWeight: 700 }}>
                    ₹ {item.runningBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </div>
            )
        },
        {
            header: 'STATUS',
            accessor: (item) => (
                <span className={`status-tag ${item.status.toLowerCase()}`}>
                    <i className={item.status === 'Success' ? 'pi pi-check' : item.status === 'Pending' ? 'pi pi-clock' : 'pi pi-times'} style={{ fontSize: '10px' }} />
                    {item.status}
                </span>
            )
        }
    ];

    const renderDetails = (item: MainLedgerItem) => (
        <div className="detail-grid">
            <div className="detail-row">
                <span className="detail-label">Ledger Entry ID</span>
                <span className="detail-val">{item.id}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Posting Date & Time</span>
                <span className="detail-val">{item.date} {item.time}</span>
            </div>
            <div className="detail-row" style={{ gridColumn: 'span 2' }}>
                <span className="detail-label">Narration</span>
                <span className="detail-val">{item.narration}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Reference ID</span>
                <span className="detail-val">{item.referenceId}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Originating Channel</span>
                <span className="detail-val">{item.channel}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Transaction Type</span>
                <span className="detail-val">
                    <span
                        style={{
                            padding: '3px 8px',
                            borderRadius: '4px',
                            fontSize: '12px',
                            fontWeight: 700,
                            background: item.type === 'Credit' ? '#DCFCE7' : '#FEE2E2',
                            color: item.type === 'Credit' ? '#15803D' : '#B91C1C'
                        }}
                    >
                        {item.type}
                    </span>
                </span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Transaction Impact</span>
                <span
                    className="detail-val"
                    style={{
                        color: item.type === 'Credit' ? '#16A34A' : '#DC2626',
                        fontSize: '15px'
                    }}
                >
                    {item.type === 'Credit'
                        ? `+ ₹ ${item.creditAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`
                        : `- ₹ ${item.debitAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`}
                </span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Closing Wallet Balance</span>
                <span className="detail-val" style={{ color: '#0F172A', fontWeight: 700 }}>
                    ₹ {item.runningBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Audit Status</span>
                <span className="detail-val">
                    <span className={`status-tag ${item.status.toLowerCase()}`}>{item.status}</span>
                </span>
            </div>
        </div>
    );

    return (
        <ReportTable
            title="Main Ledger"
            subtitle="Consolidated real-time passbook showing credits, debits, fee deductions, and closing wallet balance."
            columns={columns}
            data={mainLedgerData}
            kpiCards={kpiCards}
            exportFilename="main_ledger_statement"
            renderDetails={renderDetails}
        />
    );
}
