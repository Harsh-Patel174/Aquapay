import React from 'react';
import { ReportTable, Column, KpiCard } from './ReportTable';

interface POSRequestItem {
    id: string;
    date: string;
    time: string;
    merchantName: string;
    terminalId: string;
    requestType: 'Paper Roll Supply' | 'Batch Reconciliation' | 'Terminal Replacement' | 'Chargeback Retrieval';
    priority: 'High' | 'Medium' | 'Low';
    assignedAgent: string;
    resolutionDate: string;
    amount?: number;
    status: 'Approved' | 'Pending' | 'In Progress' | 'Closed';
}

const posRequestsData: POSRequestItem[] = [];

export default function POSReportRequest() {
    const kpiCards: KpiCard[] = [
        {
            label: 'Total Service Requests',
            value: '0 Requests',
            icon: 'pi pi-inbox',
            color: 'blue',
            subtext: 'Ticket lifecycle'
        },
        {
            label: 'Open / In Progress',
            value: '0 Open',
            icon: 'pi pi-clock',
            color: 'amber',
            subtext: '0 active tickets'
        },
        {
            label: 'Resolved / Closed',
            value: '0 Closed',
            icon: 'pi pi-check-circle',
            color: 'green',
            subtext: 'Completed tickets'
        },
        {
            label: 'Dispute Chargebacks',
            value: '₹ 0.00',
            icon: 'pi pi-shield',
            color: 'purple',
            subtext: '0 under inquiry'
        }
    ];

    const columns: Column<POSRequestItem>[] = [
        {
            header: 'REQUEST ID & TIME',
            accessor: (item) => (
                <div>
                    <div className="table-primary-text">{item.id}</div>
                    <div className="table-sub-text">{item.date} {item.time}</div>
                </div>
            )
        },
        {
            header: 'MERCHANT & TERMINAL',
            accessor: (item) => (
                <div>
                    <div className="table-primary-text">{item.merchantName}</div>
                    <div className="table-sub-text">TID: {item.terminalId}</div>
                </div>
            )
        },
        {
            header: 'REQUEST TYPE',
            accessor: (item) => (
                <div>
                    <div className="table-primary-text">{item.requestType}</div>
                    <div className="table-sub-text">
                        Priority:{' '}
                        <span
                            style={{
                                color: item.priority === 'High' ? '#DC2626' : item.priority === 'Medium' ? '#D97706' : '#16A34A',
                                fontWeight: 600
                            }}
                        >
                            {item.priority}
                        </span>
                    </div>
                </div>
            )
        },
        {
            header: 'ASSIGNED / DISPATCH',
            accessor: (item) => (
                <div>
                    <div className="table-primary-text">{item.assignedAgent}</div>
                    <div className="table-sub-text">Target: {item.resolutionDate}</div>
                </div>
            )
        },
        {
            header: 'AMOUNT (IF APPLICABLE)',
            accessor: (item) => (
                <div className="table-primary-text" style={{ fontWeight: 700 }}>
                    {item.amount && item.amount > 0 ? `₹ ${item.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}` : '—'}
                </div>
            )
        },
        {
            header: 'STATUS',
            accessor: (item) => {
                const statusStyle =
                    item.status === 'Closed'
                        ? 'success'
                        : item.status === 'In Progress'
                        ? 'pending'
                        : item.status === 'Approved'
                        ? 'approved'
                        : 'failed';
                return (
                    <span className={`status-tag ${statusStyle}`}>
                        <i className={item.status === 'Closed' ? 'pi pi-check' : 'pi pi-spin pi-spinner'} style={{ fontSize: '10px' }} />
                        {item.status}
                    </span>
                );
            }
        }
    ];

    const renderDetails = (item: POSRequestItem) => (
        <div className="detail-grid">
            <div className="detail-row">
                <span className="detail-label">Service Request ID</span>
                <span className="detail-val">{item.id}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Creation Timestamp</span>
                <span className="detail-val">{item.date} {item.time}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Merchant Name</span>
                <span className="detail-val">{item.merchantName}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Terminal ID (TID)</span>
                <span className="detail-val">{item.terminalId}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Request Type</span>
                <span className="detail-val">{item.requestType}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">SLA Priority</span>
                <span className="detail-val">{item.priority}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Assigned Executive</span>
                <span className="detail-val">{item.assignedAgent}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Target Resolution</span>
                <span className="detail-val">{item.resolutionDate}</span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Claim / Dispute Value</span>
                <span className="detail-val" style={{ color: '#2563EB', fontSize: '15px' }}>
                    {item.amount && item.amount > 0 ? `₹ ${item.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}` : 'N/A'}
                </span>
            </div>
            <div className="detail-row">
                <span className="detail-label">Status</span>
                <span className="detail-val">
                    <span className="status-tag approved">{item.status}</span>
                </span>
            </div>
        </div>
    );

    return (
        <ReportTable
            title="POS Report Request"
            subtitle="Manage operational requests, chargeback retrieval demands, paper roll dispatches, and hardware maintenance tickets."
            columns={columns}
            data={posRequestsData}
            kpiCards={kpiCards}
            exportFilename="pos_requests_report"
            renderDetails={renderDetails}
        />
    );
}
