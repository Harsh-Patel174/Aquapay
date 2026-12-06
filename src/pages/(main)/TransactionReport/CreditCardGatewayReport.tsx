import React from 'react';
import { ReportTable, Column, KpiCard } from './ReportTable';

interface CCGatewayItem {
    id: string;
    date: string;
    time: string;
    merchantOrderId: string;
    gatewayName: 'Razorpay' | 'PayU' | 'BillDesk' | 'Cashfree';
    gatewayPaymentId: string;
    cardNetwork: 'Visa' | 'Mastercard' | 'RuPay' | 'Amex';
    cardType: 'Credit' | 'Corporate' | 'Prepaid';
    amount: number;
    mdrFee: number;
    gst: number;
    netAmount: number;
    status: 'Success' | 'Pending' | 'Failed';
}

const ccGatewayData: CCGatewayItem[] = [];

export default function CreditCardGatewayReport() {
    const kpiCards: KpiCard[] = [
        {
            label: 'Gateway Gross Volume',
            value: '₹ 0.00',
            icon: 'pi pi-bolt',
            color: 'purple',
            subtext: '0 PG collections'
        },
        {
            label: 'Net Settled Payout',
            value: '₹ 0.00',
            icon: 'pi pi-check-circle',
            color: 'green',
            subtext: 'After MDR & GST deductions'
        },
        {
            label: 'Total Deductions',
            value: '₹ 0.00',
            icon: 'pi pi-percentage',
            color: 'amber',
            subtext: 'MDR charges + 18% GST'
        },
        {
            label: 'Gateway Drops',
            value: '0',
            icon: 'pi pi-times-circle',
            color: 'red',
            subtext: '0 failed transactions'
        }
    ];

    const columns: Column<CCGatewayItem>[] = [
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
            header: 'GATEWAY & ORDER ID',
            accessor: (item) => (
                <div>
                    <div className="table-primary-text">{item.gatewayName}</div>
                    <div className="table-sub-text">{item.merchantOrderId}</div>
                </div>
            )
        },
        {
            header: 'CARD & NETWORK',
            accessor: (item) => (
                <div>
                    <div className="table-primary-text">{item.cardNetwork} ({item.cardType})</div>
                    <div className="table-sub-text">PG Ref: {item.gatewayPaymentId}</div>
                </div>
            )
        },
        {
            header: 'MDR & GST',
            accessor: (item) => (
                <div>
                    <div className="table-primary-text">₹ {item.mdrFee.toFixed(2)}</div>
                    <div className="table-sub-text">GST: ₹{item.gst.toFixed(2)}</div>
                </div>
            )
        },
        {
            header: 'GROSS / NET',
            accessor: (item) => (
                <div>
                    <div className="table-primary-text">₹ {item.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</div>
                    <div className="table-sub-text" style={{ color: '#16A34A', fontWeight: 600 }}>
                        Net: ₹{item.netAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </div>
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

    const renderDetails = (item: CCGatewayItem) => (
        <div className="detail-grid">
            <div className="detail-row">
                <span className="detail-label">Gateway Txn ID</span>
                <span className="detail-val">{item.id}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Capture Timestamp</span>
                <span className="detail-val">{item.date} {item.time}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Merchant Order ID</span>
                <span className="detail-val">{item.merchantOrderId}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">PG Payment ID</span>
                <span className="detail-val">{item.gatewayPaymentId}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Gateway Engine</span>
                <span className="detail-val">{item.gatewayName}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Card Scheme</span>
                <span className="detail-val">{item.cardNetwork} ({item.cardType})</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Gross Captured</span>
                <span className="detail-val">₹ {item.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">MDR + GST Fee</span>
                <span className="detail-val" style={{ color: '#DC2626' }}>
                    - ₹ {(item.mdrFee + item.gst).toFixed(2)}
                </span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Net Settlement Amount</span>
                <span className="detail-val" style={{ color: '#16A34A', fontSize: '15px' }}>
                    ₹ {item.netAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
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
            title="Creditcard Gateway Report"
            subtitle="Payment Gateway aggregations, interchange MDR, GST breakdown, and net merchant settlements."
            columns={columns}
            data={ccGatewayData}
            kpiCards={kpiCards}
            exportFilename="creditcard_gateway_report"
            renderDetails={renderDetails}
        />
    );
}
