import React from 'react';
import { ReportTable, Column, KpiCard } from './ReportTable';

interface POSItem {
    id: string;
    date: string;
    time: string;
    terminalId: string;
    merchantId: string;
    invoiceNo: string;
    cardNetwork: string;
    cardLast4: string;
    rrn: string;
    batchNo: string;
    amount: number;
    tip: number;
    status: 'Success' | 'Pending' | 'Failed';
}

const posData: POSItem[] = [];

export default function POSReport() {
    const kpiCards: KpiCard[] = [
        {
            label: 'Total Swipe & Tap Volume',
            value: '₹ 0.00',
            icon: 'pi pi-print',
            color: 'blue',
            subtext: 'EDC Smart POS sales'
        },
        {
            label: 'Active Terminals',
            value: '0 Terminals',
            icon: 'pi pi-desktop',
            color: 'green',
            subtext: '0 active devices'
        },
        {
            label: 'Settlement In Progress',
            value: '0 Batches',
            icon: 'pi pi-clock',
            color: 'amber',
            subtext: 'Auto batch closure at 23:59'
        },
        {
            label: 'Declined Swipes',
            value: '0',
            icon: 'pi pi-times-circle',
            color: 'red',
            subtext: '0 declined'
        }
    ];

    const columns: Column<POSItem>[] = [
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
            header: 'TERMINAL & MERCHANT',
            accessor: (item) => (
                <div>
                    <div className="table-primary-text">{item.terminalId}</div>
                    <div className="table-sub-text">MID: {item.merchantId}</div>
                </div>
            )
        },
        {
            header: 'CARD & INVOICE',
            accessor: (item) => (
                <div>
                    <div className="table-primary-text">{item.cardNetwork} (•••• {item.cardLast4})</div>
                    <div className="table-sub-text">{item.invoiceNo}</div>
                </div>
            )
        },
        {
            header: 'RRN & BATCH',
            accessor: (item) => (
                <div>
                    <div className="table-primary-text">RRN: {item.rrn}</div>
                    <div className="table-sub-text">Batch: {item.batchNo}</div>
                </div>
            )
        },
        {
            header: 'SWIPE AMOUNT',
            accessor: (item) => (
                <div className="table-primary-text" style={{ fontWeight: 700 }}>
                    ₹ {item.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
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

    const renderDetails = (item: POSItem) => (
        <div className="detail-grid">
            <div className="detail-row">
                <span className="detail-label">POS Transaction ID</span>
                <span className="detail-val">{item.id}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Time of Swipe</span>
                <span className="detail-val">{item.date} at {item.time}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Terminal ID (TID)</span>
                <span className="detail-val">{item.terminalId}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Merchant ID (MID)</span>
                <span className="detail-val">{item.merchantId}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Invoice / Bill No</span>
                <span className="detail-val">{item.invoiceNo}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Card Scheme</span>
                <span className="detail-val">{item.cardNetwork}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Masked Card</span>
                <span className="detail-val">•••• •••• •••• {item.cardLast4}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Retrieval Ref (RRN)</span>
                <span className="detail-val">{item.rrn}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Batch No</span>
                <span className="detail-val">{item.batchNo}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Charged Amount</span>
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
            title="POS Report"
            subtitle="Real-time transaction logs and terminal audit reports for Point-of-Sale swipe and contactless devices."
            columns={columns}
            data={posData}
            kpiCards={kpiCards}
            exportFilename="pos_transaction_report"
            renderDetails={renderDetails}
        />
    );
}
