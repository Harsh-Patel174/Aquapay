import React from 'react';
import { ReportTable, Column, KpiCard } from './ReportTable';

interface CCPaymentItem {
    id: string;
    date: string;
    time: string;
    customerName: string;
    cardLast4: string;
    bankName: string;
    billerName: string;
    receiptNo: string;
    paymentMode: 'Net Banking' | 'UPI' | 'Debit Card' | 'Wallet';
    amount: number;
    bbpsRef: string;
    status: 'Success' | 'Pending' | 'Failed';
}

const ccPaymentsData: CCPaymentItem[] = [];

export default function CreditCardPaymentReport() {
    const kpiCards: KpiCard[] = [
        {
            label: 'Total Bill Payments',
            value: '₹ 0.00',
            icon: 'pi pi-credit-card',
            color: 'green',
            subtext: '0 successful settlements'
        },
        {
            label: 'BBPS Synchronized',
            value: '0.0%',
            icon: 'pi pi-bolt',
            color: 'blue',
            subtext: 'Real-time card crediting'
        },
        {
            label: 'Pending Settlement',
            value: '0',
            icon: 'pi pi-clock',
            color: 'amber',
            subtext: '0 under clearance'
        },
        {
            label: 'Reversed Bill Payments',
            value: '0',
            icon: 'pi pi-refresh',
            color: 'red',
            subtext: '0 refunds'
        }
    ];

    const columns: Column<CCPaymentItem>[] = [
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
            header: 'CUSTOMER & CARD',
            accessor: (item) => (
                <div>
                    <div className="table-primary-text">{item.customerName}</div>
                    <div className="table-sub-text">Card Ending: •••• {item.cardLast4}</div>
                </div>
            )
        },
        {
            header: 'BANK & BILLER',
            accessor: (item) => (
                <div>
                    <div className="table-primary-text">{item.bankName}</div>
                    <div className="table-sub-text">{item.paymentMode}</div>
                </div>
            )
        },
        {
            header: 'RECEIPT & BBPS REF',
            accessor: (item) => (
                <div>
                    <div className="table-primary-text">{item.receiptNo}</div>
                    <div className="table-sub-text">Ref: {item.bbpsRef}</div>
                </div>
            )
        },
        {
            header: 'BILL AMOUNT',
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

    const renderDetails = (item: CCPaymentItem) => (
        <div className="detail-grid">
            <div className="detail-row">
                <span className="detail-label">Payment ID</span>
                <span className="detail-val">{item.id}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Payment Time</span>
                <span className="detail-val">{item.date} {item.time}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Customer Name</span>
                <span className="detail-val">{item.customerName}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Card Number</span>
                <span className="detail-val">•••• •••• •••• {item.cardLast4}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Biller Name</span>
                <span className="detail-val">{item.billerName}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Payment Mode</span>
                <span className="detail-val">{item.paymentMode}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Receipt Number</span>
                <span className="detail-val">{item.receiptNo}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">BBPS Reference</span>
                <span className="detail-val">{item.bbpsRef}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Paid Amount</span>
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
            title="Creditcard Payment Report"
            subtitle="Real-time log of customer credit card bill settlements processed via Bharat BillPay and direct bank integrations."
            columns={columns}
            data={ccPaymentsData}
            kpiCards={kpiCards}
            exportFilename="creditcard_payment_report"
            renderDetails={renderDetails}
        />
    );
}
