import React from 'react';
import { ReportTable, Column, KpiCard } from './ReportTable';

interface RupayUpiItem {
    id: string;
    date: string;
    time: string;
    payerName: string;
    payerVpa: string;
    payeeVpa: string;
    rrn: string;
    upiApp: 'PhonePe' | 'Google Pay' | 'Paytm' | 'BHIM' | 'CRED';
    accountType: 'RuPay Credit Card' | 'Savings / Current';
    amount: number;
    status: 'Success' | 'Pending' | 'Failed';
}

const rupayUpiData: RupayUpiItem[] = [];

export default function RupayUpiReport() {
    const kpiCards: KpiCard[] = [
        {
            label: 'Total UPI Inflow',
            value: '₹ 0.00',
            icon: 'pi pi-qrcode',
            color: 'green',
            subtext: '0 QR payments'
        },
        {
            label: 'RuPay Credit on UPI',
            value: '0.0%',
            icon: 'pi pi-credit-card',
            color: 'purple',
            subtext: 'Linked RuPay Credit Cards'
        },
        {
            label: 'Pending NPCI Sync',
            value: '0',
            icon: 'pi pi-clock',
            color: 'amber',
            subtext: '0 awaiting settlement hook'
        },
        {
            label: 'Declined UPI Pin',
            value: '0',
            icon: 'pi pi-times-circle',
            color: 'red',
            subtext: '0 failed'
        }
    ];

    const columns: Column<RupayUpiItem>[] = [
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
            header: 'PAYER & VPA',
            accessor: (item) => (
                <div>
                    <div className="table-primary-text">{item.payerName}</div>
                    <div className="table-sub-text">{item.payerVpa}</div>
                </div>
            )
        },
        {
            header: 'APP & ACCOUNT TYPE',
            accessor: (item) => (
                <div>
                    <div className="table-primary-text">{item.upiApp}</div>
                    <div className="table-sub-text">{item.accountType}</div>
                </div>
            )
        },
        {
            header: 'UPI RRN / REF',
            accessor: (item) => (
                <div>
                    <div className="table-primary-text">{item.rrn}</div>
                    <div className="table-sub-text">{item.id}</div>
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

    const renderDetails = (item: RupayUpiItem) => (
        <div className="detail-grid">
            <div className="detail-row">
                <span className="detail-label">UPI Reference ID</span>
                <span className="detail-val">{item.id}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Payment Timestamp</span>
                <span className="detail-val">{item.date} {item.time}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Payer Name</span>
                <span className="detail-val">{item.payerName}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Payer VPA Handle</span>
                <span className="detail-val">{item.payerVpa}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Payee VPA</span>
                <span className="detail-val">{item.payeeVpa}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">UPI App</span>
                <span className="detail-val">{item.upiApp}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Linked Instrument</span>
                <span className="detail-val">{item.accountType}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Bank RRN (12 Digit)</span>
                <span className="detail-val">{item.rrn}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Amount Paid</span>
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
            title="Rupay UPI Report"
            subtitle="Track UPI collections specifically routed via RuPay Credit on UPI and bank QR code payments."
            columns={columns}
            data={rupayUpiData}
            kpiCards={kpiCards}
            exportFilename="rupay_upi_report"
            renderDetails={renderDetails}
        />
    );
}
