import React from 'react';
import { ReportTable, Column, KpiCard } from './ReportTable';

interface PayoutItem {
    id: string;
    date: string;
    time: string;
    beneficiaryName: string;
    accountNo: string;
    bankName: string;
    ifsc: string;
    mode: 'IMPS' | 'NEFT' | 'RTGS';
    utr: string;
    amount: number;
    fee: number;
    status: 'Success' | 'Pending' | 'Failed';
}

const payoutData: PayoutItem[] = [];

export default function PayoutReport() {
    const kpiCards: KpiCard[] = [
        {
            label: 'Total Disbursed',
            value: '₹ 0.00',
            icon: 'pi pi-send',
            color: 'blue',
            subtext: '0 successful payouts'
        },
        {
            label: 'Average Ticket',
            value: '₹ 0.00',
            icon: 'pi pi-chart-line',
            color: 'purple',
            subtext: 'Per beneficiary transfer'
        },
        {
            label: 'Processing Queue',
            value: '0',
            icon: 'pi pi-clock',
            color: 'amber',
            subtext: '0 awaiting bank ack'
        },
        {
            label: 'Failed Disbursals',
            value: '0',
            icon: 'pi pi-exclamation-triangle',
            color: 'red',
            subtext: '0 refunded to wallet'
        }
    ];

    const columns: Column<PayoutItem>[] = [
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
            header: 'BENEFICIARY DETAILS',
            accessor: (item) => (
                <div>
                    <div className="table-primary-text">{item.beneficiaryName}</div>
                    <div className="table-sub-text">{item.accountNo} ({item.bankName})</div>
                </div>
            )
        },
        {
            header: 'TRANSFER MODE',
            accessor: (item) => (
                <div>
                    <div className="table-primary-text">{item.mode}</div>
                    <div className="table-sub-text">IFSC: {item.ifsc}</div>
                </div>
            )
        },
        {
            header: 'PAYOUT ID & UTR',
            accessor: (item) => (
                <div>
                    <div className="table-primary-text">{item.id}</div>
                    <div className="table-sub-text">UTR: {item.utr}</div>
                </div>
            )
        },
        {
            header: 'AMOUNT',
            accessor: (item) => (
                <div>
                    <div className="table-primary-text">₹ {item.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</div>
                    <div className="table-sub-text">Fee: ₹{item.fee.toFixed(2)}</div>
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

    const renderDetails = (item: PayoutItem) => (
        <div className="detail-grid">
            <div className="detail-row">
                <span className="detail-label">Payout Reference</span>
                <span className="detail-val">{item.id}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Disbursal Time</span>
                <span className="detail-val">{item.date} {item.time}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Beneficiary</span>
                <span className="detail-val">{item.beneficiaryName}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Account No</span>
                <span className="detail-val">{item.accountNo}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Bank & IFSC</span>
                <span className="detail-val">{item.bankName} ({item.ifsc})</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Transfer Channel</span>
                <span className="detail-val">{item.mode}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Bank UTR / Ref</span>
                <span className="detail-val">{item.utr}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Disbursed Amount</span>
                <span className="detail-val" style={{ color: '#16A34A', fontSize: '15px' }}>
                    ₹ {item.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Gateway Convenience Fee</span>
                <span className="detail-val">₹ {item.fee.toFixed(2)}</span>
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
            title="Payout Report"
            subtitle="Track all outgoing IMPS, NEFT, and RTGS disbursements sent to verified beneficiary bank accounts."
            columns={columns}
            data={payoutData}
            kpiCards={kpiCards}
            exportFilename="payout_report"
            renderDetails={renderDetails}
        />
    );
}
