import React from 'react';
import { ReportTable, Column, KpiCard } from './ReportTable';

interface AllTransactionItem {
    id: string;
    date: string;
    time: string;
    userName: string;
    userEmail: string;
    service: string;
    channel: 'UPI' | 'Payout' | 'Credit Card' | 'POS' | 'Wallet';
    referenceNo: string;
    utr: string;
    amount: number;
    fee: number;
    status: 'Success' | 'Pending' | 'Failed';
}

const allTransactionsData: AllTransactionItem[] = [];

export default function AllTransactionReport() {
    const kpiCards: KpiCard[] = [
        {
            label: 'Total Volume',
            value: '₹ 0.00',
            icon: 'pi pi-wallet',
            color: 'blue',
            subtext: '0 transactions recorded'
        },
        {
            label: 'Successful Txns',
            value: '0',
            icon: 'pi pi-check-circle',
            color: 'green',
            subtext: '0.0% success rate'
        },
        {
            label: 'Pending Approval',
            value: '0',
            icon: 'pi pi-clock',
            color: 'amber',
            subtext: '0 processing'
        },
        {
            label: 'Failed / Declined',
            value: '0',
            icon: 'pi pi-times-circle',
            color: 'red',
            subtext: '0 failed'
        }
    ];

    const columns: Column<AllTransactionItem>[] = [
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
            header: 'USER DETAILS',
            accessor: (item) => (
                <div>
                    <div className="table-primary-text">{item.userName}</div>
                    <div className="table-sub-text">{item.userEmail}</div>
                </div>
            )
        },
        {
            header: 'SERVICE / CHANNEL',
            accessor: (item) => (
                <div>
                    <div className="table-primary-text">{item.service}</div>
                    <div className="table-sub-text">Channel: {item.channel}</div>
                </div>
            )
        },
        {
            header: 'REFERENCE & UTR',
            accessor: (item) => (
                <div>
                    <div className="table-primary-text">{item.referenceNo}</div>
                    <div className="table-sub-text">UTR: {item.utr}</div>
                </div>
            )
        },
        {
            header: 'AMOUNT',
            accessor: (item) => (
                <div>
                    <div className="table-primary-text">₹ {item.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</div>
                    {item.fee > 0 && <div className="table-sub-text">Fee: ₹{item.fee.toFixed(2)}</div>}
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

    const renderDetails = (item: AllTransactionItem) => (
        <div className="detail-grid">
            <div className="detail-row">
                <span className="detail-label">Transaction ID</span>
                <span className="detail-val">{item.id}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Date & Time</span>
                <span className="detail-val">{item.date} at {item.time}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">User Name</span>
                <span className="detail-val">{item.userName}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Email</span>
                <span className="detail-val">{item.userEmail}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Service</span>
                <span className="detail-val">{item.service}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Channel</span>
                <span className="detail-val">{item.channel}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Reference No</span>
                <span className="detail-val">{item.referenceNo}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Bank UTR</span>
                <span className="detail-val">{item.utr}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Gross Amount</span>
                <span className="detail-val" style={{ color: '#16A34A', fontSize: '15px' }}>
                    ₹ {item.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Status</span>
                <span className="detail-val">
                    <span className={`status-tag ${item.status.toLowerCase()}`}>{item.status}</span>
                </span>
            </div>
        </div>
    );

    return (
        <ReportTable
            title="All Transaction Report"
            subtitle="Consolidated real-time ledger of all transactions across Payout, UPI, Credit Card, and POS channels."
            columns={columns}
            data={allTransactionsData}
            kpiCards={kpiCards}
            exportFilename="all_transactions_report"
            renderDetails={renderDetails}
        />
    );
}
