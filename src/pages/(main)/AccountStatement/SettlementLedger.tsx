import React from 'react';
import { ReportTable, Column, KpiCard } from '../TransactionReport/ReportTable';

interface SettlementItem {
    id: string;
    settlementDate: string;
    cycle: string;
    bankName: string;
    accountMask: string;
    ifsc: string;
    utr: string;
    grossCollection: number;
    mdrFees: number;
    gstDeduction: number;
    netSettled: number;
    settlementMode: 'IMPS Direct' | 'NEFT Auto-Batch' | 'RTGS Clearing';
    status: 'Success' | 'Pending' | 'Failed';
    amount?: number;
    date?: string;
}

const settlementData: SettlementItem[] = [];

export default function SettlementLedger() {
    const kpiCards: KpiCard[] = [
        {
            label: 'Total Settled to Bank',
            value: '₹ 0.00',
            icon: 'pi pi-building-columns',
            color: 'green',
            subtext: '0 successful payouts'
        },
        {
            label: 'Pending In Transit',
            value: '₹ 0.00',
            icon: 'pi pi-clock',
            color: 'amber',
            subtext: 'Nodal clearance cycle'
        },
        {
            label: 'Total MDR Deductions',
            value: '₹ 0.00',
            icon: 'pi pi-percentage',
            color: 'purple',
            subtext: 'Interchange fee & GST'
        },
        {
            label: 'Settlement Cycles',
            value: '0 Cycles',
            icon: 'pi pi-sync',
            color: 'blue',
            subtext: 'T+0 and T+1 batches'
        }
    ];

    const columns: Column<SettlementItem>[] = [
        {
            header: 'DATE & CYCLE',
            accessor: (item) => (
                <div>
                    <div className="table-primary-text">{item.settlementDate}</div>
                    <div className="table-sub-text">{item.cycle}</div>
                </div>
            )
        },
        {
            header: 'SETTLEMENT ID & UTR',
            accessor: (item) => (
                <div>
                    <div className="table-primary-text">{item.id}</div>
                    <div className="table-sub-text">UTR: {item.utr}</div>
                </div>
            )
        },
        {
            header: 'DESTINATION BANK',
            accessor: (item) => (
                <div>
                    <div className="table-primary-text">{item.bankName}</div>
                    <div className="table-sub-text">{item.accountMask} • {item.ifsc}</div>
                </div>
            )
        },
        {
            header: 'GROSS COLLECTION',
            accessor: (item) => (
                <div style={{ color: '#334155', fontWeight: 600 }}>
                    ₹ {item.grossCollection.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </div>
            )
        },
        {
            header: 'MDR & GST FEES',
            accessor: (item) => (
                <div>
                    <div style={{ color: '#DC2626', fontSize: '12.5px', fontWeight: 600 }}>
                        - ₹ {(item.mdrFees + item.gstDeduction).toFixed(2)}
                    </div>
                    <div className="table-sub-text">Fee: ₹{item.mdrFees.toFixed(2)} | GST: ₹{item.gstDeduction.toFixed(2)}</div>
                </div>
            )
        },
        {
            header: 'NET SETTLED AMOUNT',
            accessor: (item) => (
                <div style={{ color: '#16A34A', fontWeight: 700, fontSize: '14px' }}>
                    ₹ {item.netSettled.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </div>
            )
        },
        {
            header: 'STATUS',
            accessor: (item) => (
                <span className={`status-tag ${item.status.toLowerCase()}`}>
                    <i className={item.status === 'Success' ? 'pi pi-check' : item.status === 'Pending' ? 'pi pi-clock' : 'pi pi-times'} style={{ fontSize: '10px' }} />
                    {item.status === 'Success' ? 'Settled' : item.status}
                </span>
            )
        }
    ];

    const renderDetails = (item: SettlementItem) => (
        <div className="detail-grid">
            <div className="detail-row">
                <span className="detail-label">Settlement Batch ID</span>
                <span className="detail-val">{item.id}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Batch Cycle</span>
                <span className="detail-val">{item.settlementDate} ({item.cycle})</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Destination Bank Account</span>
                <span className="detail-val">{item.bankName} - {item.accountMask}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Bank IFSC Code</span>
                <span className="detail-val">{item.ifsc}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Disbursement Channel</span>
                <span className="detail-val">{item.settlementMode}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Bank Settlement UTR</span>
                <span className="detail-val">{item.utr}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Gross Collection Volume</span>
                <span className="detail-val">₹ {item.grossCollection.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Total Fee Deductions (MDR + GST)</span>
                <span className="detail-val" style={{ color: '#DC2626' }}>
                    - ₹ {(item.mdrFees + item.gstDeduction).toFixed(2)}
                </span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Net Bank Credit Amount</span>
                <span className="detail-val" style={{ color: '#16A34A', fontSize: '15px' }}>
                    ₹ {item.netSettled.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Settlement Status</span>
                <span className="detail-val">
                    <span className={`status-tag ${item.status.toLowerCase()}`}>
                        {item.status === 'Success' ? 'Settled' : item.status}
                    </span>
                </span>
            </div>
        </div>
    );

    return (
        <ReportTable
            title="Settlement Ledger"
            subtitle="Merchant payout settlement records, interchange MDR deductions, and bank credit advice summaries."
            columns={columns}
            data={settlementData}
            kpiCards={kpiCards}
            exportFilename="settlement_ledger_statement"
            renderDetails={renderDetails}
        />
    );
}
