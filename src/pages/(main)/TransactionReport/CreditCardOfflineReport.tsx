import React from 'react';
import { ReportTable, Column, KpiCard } from './ReportTable';

interface CCOfflineItem {
    id: string;
    date: string;
    time: string;
    cardHolder: string;
    cardMask: string;
    cardBrand: string;
    bankName: string;
    approvalCode: string;
    batchNo: string;
    amount: number;
    status: 'Success' | 'Pending' | 'Failed';
}

const ccOfflineData: CCOfflineItem[] = [];

export default function CreditCardOfflineReport() {
    const kpiCards: KpiCard[] = [
        {
            label: 'Total Swipe Volume',
            value: '₹ 0.00',
            icon: 'pi pi-credit-card',
            color: 'blue',
            subtext: 'Manual / EDC slip swipe'
        },
        {
            label: 'Settled Slips',
            value: '0',
            icon: 'pi pi-check-circle',
            color: 'green',
            subtext: 'Reconciled with bank'
        },
        {
            label: 'Batch Pending',
            value: '0',
            icon: 'pi pi-clock',
            color: 'amber',
            subtext: '0 awaiting batch'
        },
        {
            label: 'Declined Offline',
            value: '0',
            icon: 'pi pi-times-circle',
            color: 'red',
            subtext: '0 declined'
        }
    ];

    const columns: Column<CCOfflineItem>[] = [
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
            header: 'CARDHOLDER & CARD',
            accessor: (item) => (
                <div>
                    <div className="table-primary-text">{item.cardHolder}</div>
                    <div className="table-sub-text">{item.cardMask} ({item.cardBrand})</div>
                </div>
            )
        },
        {
            header: 'ISSUING BANK',
            accessor: (item) => (
                <div>
                    <div className="table-primary-text">{item.bankName}</div>
                    <div className="table-sub-text">Batch: {item.batchNo}</div>
                </div>
            )
        },
        {
            header: 'APPROVAL / SLIP ID',
            accessor: (item) => (
                <div>
                    <div className="table-primary-text">{item.approvalCode}</div>
                    <div className="table-sub-text">Slip: #{item.id}</div>
                </div>
            )
        },
        {
            header: 'AMOUNT',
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

    const renderDetails = (item: CCOfflineItem) => (
        <div className="detail-grid">
            <div className="detail-row">
                <span className="detail-label">Offline Slip ID</span>
                <span className="detail-val">{item.id}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Swipe Timestamp</span>
                <span className="detail-val">{item.date} {item.time}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Cardholder</span>
                <span className="detail-val">{item.cardHolder}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Masked Card</span>
                <span className="detail-val">{item.cardMask}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Bank & Network</span>
                <span className="detail-val">{item.bankName} - {item.cardBrand}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Approval Code</span>
                <span className="detail-val">{item.approvalCode}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Batch No</span>
                <span className="detail-val">{item.batchNo}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Settlement Amount</span>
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
            title="Creditcard Offline Report"
            subtitle="Archive of manually entered, EDC offline swiped credit card transactions and batch settlements."
            columns={columns}
            data={ccOfflineData}
            kpiCards={kpiCards}
            exportFilename="creditcard_offline_report"
            renderDetails={renderDetails}
        />
    );
}
