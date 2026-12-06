import React, { useState } from 'react';

interface ChargeItem {
    id: string;
    service: string;
    category: 'upi' | 'creditcard' | 'payout' | 'pos' | 'wallet';
    slab: string;
    type: 'Percentage' | 'Flat' | 'Zero';
    charge: string;
    retailerCommission: string;
    settlementTAT: string;
    notes: string;
}

const CHARGES_DATA: ChargeItem[] = [
    // UPI & QR
    {
        id: 'upi-1',
        service: 'RuPay UPI QR Collection (P2M)',
        category: 'upi',
        slab: '₹1 - ₹2,000',
        type: 'Zero',
        charge: '0.00%',
        retailerCommission: '₹0.00',
        settlementTAT: 'Instant (Real-time)',
        notes: 'Zero MDR as per NPCI & RBI guidelines'
    },
    {
        id: 'upi-2',
        service: 'RuPay UPI QR Collection (P2M)',
        category: 'upi',
        slab: '₹2,001 - ₹1,00,000',
        type: 'Zero',
        charge: '0.00%',
        retailerCommission: '₹0.00',
        settlementTAT: 'Instant (Real-time)',
        notes: 'Compliant with Government zero-MDR mandate'
    },
    {
        id: 'upi-3',
        service: 'RuPay Credit Card on UPI',
        category: 'upi',
        slab: 'Up to ₹2,000',
        type: 'Zero',
        charge: '0.00%',
        retailerCommission: '₹0.00',
        settlementTAT: 'Instant (Real-time)',
        notes: 'No MDR on transactions up to ₹2,000'
    },
    {
        id: 'upi-4',
        service: 'RuPay Credit Card on UPI',
        category: 'upi',
        slab: 'Above ₹2,000',
        type: 'Percentage',
        charge: '1.75% + GST',
        retailerCommission: '0.15%',
        settlementTAT: 'T+1 Working Day',
        notes: 'Interchange fee applies to merchant billing'
    },

    // Credit Card Bill Payments
    {
        id: 'cc-1',
        service: 'Credit Card Bill Payment (BBPS)',
        category: 'creditcard',
        slab: '₹100 - ₹5,000',
        type: 'Flat',
        charge: '₹0.00 (Free)',
        retailerCommission: '₹4.00 flat',
        settlementTAT: 'Real-time BBPS Assured',
        notes: 'Retailer gets flat commission per bill'
    },
    {
        id: 'cc-2',
        service: 'Credit Card Bill Payment (BBPS)',
        category: 'creditcard',
        slab: '₹5,001 - ₹25,000',
        type: 'Percentage',
        charge: '₹0.00 (Free)',
        retailerCommission: '0.20%',
        settlementTAT: 'Real-time BBPS Assured',
        notes: 'Earn up to ₹50 commission per transaction'
    },
    {
        id: 'cc-3',
        service: 'Credit Card Bill Payment (BBPS)',
        category: 'creditcard',
        slab: '₹25,001 - ₹1,00,000',
        type: 'Percentage',
        charge: '₹0.00 (Free)',
        retailerCommission: '0.25%',
        settlementTAT: 'Real-time BBPS Assured',
        notes: 'High-value customer bill settlement tier'
    },
    {
        id: 'cc-4',
        service: 'Credit Card Payment Gateway (Online)',
        category: 'creditcard',
        slab: 'Any Amount',
        type: 'Percentage',
        charge: '1.85% + GST',
        retailerCommission: '0.10%',
        settlementTAT: 'T+1 Working Day',
        notes: 'Visa & Mastercard commercial cards'
    },

    // Payouts & Disbursals
    {
        id: 'po-1',
        service: 'IMPS Fast Bank Payout',
        category: 'payout',
        slab: '₹1 - ₹1,000',
        type: 'Flat',
        charge: '₹3.50 + GST',
        retailerCommission: '₹0.00',
        settlementTAT: 'Instant (24x7x365)',
        notes: 'Nodal bank switch API fee'
    },
    {
        id: 'po-2',
        service: 'IMPS Fast Bank Payout',
        category: 'payout',
        slab: '₹1,001 - ₹25,000',
        type: 'Flat',
        charge: '₹5.50 + GST',
        retailerCommission: '₹0.00',
        settlementTAT: 'Instant (24x7x365)',
        notes: 'Instant account credit with live UTR'
    },
    {
        id: 'po-3',
        service: 'IMPS Fast Bank Payout',
        category: 'payout',
        slab: '₹25,001 - ₹2,00,000',
        type: 'Flat',
        charge: '₹8.00 + GST',
        retailerCommission: '₹0.00',
        settlementTAT: 'Instant (24x7x365)',
        notes: 'High-volume instant settlement'
    },
    {
        id: 'po-4',
        service: 'NEFT Batch Disbursal',
        category: 'payout',
        slab: 'Any Amount',
        type: 'Flat',
        charge: '₹2.00 + GST',
        retailerCommission: '₹0.00',
        settlementTAT: 'Hourly RBI Batches',
        notes: 'Low-cost scheduled bank transfers'
    },
    {
        id: 'po-5',
        service: 'RTGS High-Value Payout',
        category: 'payout',
        slab: '₹2,00,000 and above',
        type: 'Flat',
        charge: '₹15.00 + GST',
        retailerCommission: '₹0.00',
        settlementTAT: 'Real-time RTGS',
        notes: 'For enterprise high-value vendor settlement'
    },

    // POS & EDC Terminals
    {
        id: 'pos-1',
        service: 'Smart POS - RuPay Debit Card',
        category: 'pos',
        slab: 'Any Amount',
        type: 'Zero',
        charge: '0.00%',
        retailerCommission: '₹0.00',
        settlementTAT: 'T+1 Nodal Settlement',
        notes: 'No MDR on domestic RuPay debit'
    },
    {
        id: 'pos-2',
        service: 'Smart POS - Visa / Mastercard Debit',
        category: 'pos',
        slab: 'Up to ₹2,000',
        type: 'Percentage',
        charge: '0.40% + GST',
        retailerCommission: '0.05%',
        settlementTAT: 'T+1 Nodal Settlement',
        notes: 'Capped as per RBI debit guidelines'
    },
    {
        id: 'pos-3',
        service: 'Smart POS - Visa / Mastercard Debit',
        category: 'pos',
        slab: 'Above ₹2,000',
        type: 'Percentage',
        charge: '0.85% + GST',
        retailerCommission: '0.05%',
        settlementTAT: 'T+1 Nodal Settlement',
        notes: 'Standard merchant debit interchange'
    },
    {
        id: 'pos-4',
        service: 'Smart POS - Domestic Credit Card',
        category: 'pos',
        slab: 'Any Amount',
        type: 'Percentage',
        charge: '1.60% + GST',
        retailerCommission: '0.10%',
        settlementTAT: 'T+1 Nodal Settlement',
        notes: 'Standard consumer credit cards'
    },

    // Wallet Load
    {
        id: 'wl-1',
        service: 'Add Money via UPI',
        category: 'wallet',
        slab: 'Any Amount',
        type: 'Zero',
        charge: '0.00% (Free)',
        retailerCommission: '₹0.00',
        settlementTAT: 'Instant',
        notes: 'Direct UPI handle / intent / QR top-up'
    },
    {
        id: 'wl-2',
        service: 'Add Money via Net Banking',
        category: 'wallet',
        slab: 'Any Amount',
        type: 'Flat',
        charge: '₹8.00 flat',
        retailerCommission: '₹0.00',
        settlementTAT: 'Instant',
        notes: 'Major 50+ retail banks supported'
    },
    {
        id: 'wl-3',
        service: 'Add Money via Corporate Credit Card',
        category: 'wallet',
        slab: 'Any Amount',
        type: 'Percentage',
        charge: '2.10% + GST',
        retailerCommission: '₹0.00',
        settlementTAT: 'Instant',
        notes: 'Commercial & corporate credit cards'
    }
];

export default function Charges() {
    const [selectedCategory, setSelectedCategory] = useState<'all' | 'upi' | 'creditcard' | 'payout' | 'pos' | 'wallet'>('all');
    const [searchFilter, setSearchFilter] = useState('');

    // Calculator state
    const [calcService, setCalcService] = useState<'creditcard' | 'payout_imps' | 'pos_debit' | 'pos_credit' | 'rupay_upi'>('creditcard');
    const [calcAmount, setCalcAmount] = useState<number>(5000);

    const filteredCharges = CHARGES_DATA.filter(item => {
        const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
        const matchesSearch = item.service.toLowerCase().includes(searchFilter.toLowerCase()) ||
            item.slab.toLowerCase().includes(searchFilter.toLowerCase()) ||
            item.notes.toLowerCase().includes(searchFilter.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    // Calculate dynamic fee estimation
    const computeEstimate = () => {
        const amt = calcAmount || 0;
        let fee = 0;
        let gst = 0;
        let commission = 0;

        if (calcService === 'creditcard') {
            fee = 0; // Free to customer
            commission = amt <= 5000 ? 4 : (amt * 0.002); // 0.20%
        } else if (calcService === 'payout_imps') {
            fee = amt <= 1000 ? 3.5 : amt <= 25000 ? 5.5 : 8.0;
            gst = +(fee * 0.18).toFixed(2);
            commission = 0;
        } else if (calcService === 'pos_debit') {
            const mdrRate = amt <= 2000 ? 0.004 : 0.0085;
            fee = +(amt * mdrRate).toFixed(2);
            gst = +(fee * 0.18).toFixed(2);
            commission = +(amt * 0.0005).toFixed(2);
        } else if (calcService === 'pos_credit') {
            fee = +(amt * 0.016).toFixed(2);
            gst = +(fee * 0.18).toFixed(2);
            commission = +(amt * 0.001).toFixed(2);
        } else if (calcService === 'rupay_upi') {
            fee = 0;
            gst = 0;
            commission = 0;
        }

        const totalDeduction = +(fee + gst).toFixed(2);
        const netSettlement = +(amt - totalDeduction).toFixed(2);

        return {
            amount: amt,
            fee,
            gst,
            totalDeduction,
            commission: +commission.toFixed(2),
            netSettlement
        };
    };

    const est = computeEstimate();

    return (
        <div className="p-4 md:p-6" style={{ backgroundColor: '#F8FAFC', minHeight: '100vh' }}>
            {/* PAGE HEADER */}
            <div className="flex flex-column md:flex-row md:align-items-center md:justify-content-between gap-3 mb-5">
                <div>
                    <div className="flex align-items-center gap-2 mb-2">
                        <span className="text-base font-semibold text-blue-600 uppercase tracking-wider">
                            Transparent Pricing & MDR
                        </span>
                        <span className="bg-emerald-50 text-emerald-700 text-sm px-2.5 py-0.5 border-round font-semibold">
                            Live Slabs
                        </span>
                    </div>
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 m-0">
                        Platform Charges & Commissions
                    </h1>
                    <p className="text-base text-gray-600 mt-2 mb-0">
                        Detailed breakdown of merchant discount rates (MDR), gateway fees, and retailer commissions.
                    </p>
                </div>

                <div className="flex align-items-center gap-3">
                    <button
                        type="button"
                        onClick={() => window.print()}
                        className="px-4 py-2.5 border-1 border-gray-300 bg-white hover:bg-gray-50 text-gray-700 border-round-lg font-semibold text-base flex align-items-center gap-2 cursor-pointer transition-colors shadow-none"
                    >
                        <i className="pi pi-print text-base" />
                        Print Schedule
                    </button>
                    <a
                        href="#fee-calculator"
                        className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white border-round-lg font-semibold text-base flex align-items-center gap-2 no-underline transition-colors"
                    >
                        <i className="pi pi-calculator text-base" />
                        Fee Estimator
                    </a>
                </div>
            </div>

            {/* QUICK STAT HIGHLIGHTS */}
            <div className="grid mb-5">
                <div className="col-12 sm:col-6 lg:col-3">
                    <div className="bg-white p-4 border-round-xl border-1 border-gray-100 shadow-none flex align-items-center gap-3">
                        <div className="w-3.5rem h-3.5rem border-round-lg bg-blue-50 text-blue-600 flex align-items-center justify-content-center text-2xl flex-shrink-0">
                            <i className="pi pi-qrcode" />
                        </div>
                        <div>
                            <div className="text-sm font-semibold text-gray-500 uppercase">UPI Collections</div>
                            <div className="text-2xl font-bold text-gray-900 mt-1">0.00% MDR</div>
                            <div className="text-sm text-emerald-600 font-medium mt-1">
                                <i className="pi pi-check text-xs mr-1" />
                                100% Free on RuPay
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-12 sm:col-6 lg:col-3">
                    <div className="bg-white p-4 border-round-xl border-1 border-gray-100 shadow-none flex align-items-center gap-3">
                        <div className="w-3.5rem h-3.5rem border-round-lg bg-emerald-50 text-emerald-600 flex align-items-center justify-content-center text-2xl flex-shrink-0">
                            <i className="pi pi-credit-card" />
                        </div>
                        <div>
                            <div className="text-sm font-semibold text-gray-500 uppercase">Credit Card BBPS</div>
                            <div className="text-2xl font-bold text-gray-900 mt-1">Up to 0.25%</div>
                            <div className="text-sm text-emerald-600 font-medium mt-1">
                                <i className="pi pi-arrow-up-right text-xs mr-1" />
                                Retailer Commission
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-12 sm:col-6 lg:col-3">
                    <div className="bg-white p-4 border-round-xl border-1 border-gray-100 shadow-none flex align-items-center gap-3">
                        <div className="w-3.5rem h-3.5rem border-round-lg bg-purple-50 text-purple-600 flex align-items-center justify-content-center text-2xl flex-shrink-0">
                            <i className="pi pi-send" />
                        </div>
                        <div>
                            <div className="text-sm font-semibold text-gray-500 uppercase">IMPS Disbursals</div>
                            <div className="text-2xl font-bold text-gray-900 mt-1">From ₹3.50</div>
                            <div className="text-sm text-purple-600 font-medium mt-1">
                                <i className="pi pi-bolt text-xs mr-1" />
                                Instant 24x7 Nodal
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-12 sm:col-6 lg:col-3">
                    <div className="bg-white p-4 border-round-xl border-1 border-gray-100 shadow-none flex align-items-center gap-3">
                        <div className="w-3.5rem h-3.5rem border-round-lg bg-amber-50 text-amber-600 flex align-items-center justify-content-center text-2xl flex-shrink-0">
                            <i className="pi pi-tablet" />
                        </div>
                        <div>
                            <div className="text-sm font-semibold text-gray-500 uppercase">Smart POS Swipe</div>
                            <div className="text-2xl font-bold text-gray-900 mt-1">0.40% / 1.60%</div>
                            <div className="text-sm text-gray-500 font-medium mt-1">
                                Debit / Credit Cards
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* MAIN CONTENT GRID */}
            <div className="grid">
                {/* CHARGES TABLE SECTION */}
                <div className="col-12 lg:col-8">
                    <div className="bg-white border-round-xl border-1 border-gray-200 p-4 md:p-5 shadow-none">
                        {/* Filters & Search */}
                        <div className="flex flex-column sm:flex-row sm:align-items-center justify-content-between gap-3 mb-4">
                            <div className="flex flex-wrap gap-1.5">
                                {[
                                    { id: 'all', label: 'All Services' },
                                    { id: 'upi', label: 'UPI & QR' },
                                    { id: 'creditcard', label: 'Credit Card BBPS' },
                                    { id: 'payout', label: 'Payouts' },
                                    { id: 'pos', label: 'POS Terminal' },
                                    { id: 'wallet', label: 'Wallet Load' }
                                ].map((tab) => (
                                    <button
                                        key={tab.id}
                                        type="button"
                                        onClick={() => setSelectedCategory(tab.id as any)}
                                        className={`px-3.5 py-2 text-sm font-semibold border-round-lg cursor-pointer transition-colors border-none ${
                                            selectedCategory === tab.id
                                                ? 'bg-blue-600 text-white shadow-none'
                                                : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                                        }`}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </div>

                            <div className="relative">
                                <i className="pi pi-search absolute left-3 top-50 text-gray-400 text-sm" style={{ transform: 'translateY(-50%)' }} />
                                <input
                                    type="text"
                                    value={searchFilter}
                                    onChange={(e) => setSearchFilter(e.target.value)}
                                    placeholder="Search slab or service..."
                                    className="pl-6 pr-3 py-2 border-1 border-gray-200 border-round-lg text-sm w-full sm:w-16rem focus:outline-none focus:border-blue-500"
                                />
                            </div>
                        </div>

                        {/* Charges Table */}
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse" style={{ minWidth: '700px' }}>
                                <thead>
                                    <tr className="border-bottom-1 border-gray-200 bg-gray-50 text-gray-700 text-sm uppercase font-bold tracking-wide">
                                        <th className="py-3.5 px-3">Service Name</th>
                                        <th className="py-3.5 px-3">Transaction Slab</th>
                                        <th className="py-3.5 px-3">Platform Charge</th>
                                        <th className="py-3.5 px-3 text-right">Commission</th>
                                        <th className="py-3.5 px-3">Settlement</th>
                                    </tr>
                                </thead>
                                <tbody className="text-sm text-gray-800">
                                    {filteredCharges.length > 0 ? (
                                        filteredCharges.map((item, idx) => (
                                            <tr
                                                key={item.id}
                                                className={`border-bottom-1 border-gray-100 hover:bg-slate-50 transition-colors ${
                                                    idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/40'
                                                }`}
                                            >
                                                <td className="py-3.5 px-3">
                                                    <div className="font-semibold text-gray-900 text-base">{item.service}</div>
                                                    <div className="text-gray-500 text-xs mt-0.5">{item.notes}</div>
                                                </td>
                                                <td className="py-3.5 px-3">
                                                    <span className="font-mono bg-gray-100 text-gray-800 px-2.5 py-1 border-round text-sm font-medium">
                                                        {item.slab}
                                                    </span>
                                                </td>
                                                <td className="py-3.5 px-3">
                                                    <span
                                                        className={`font-semibold px-2.5 py-1 border-round text-sm ${
                                                            item.charge.includes('0.00%') || item.charge.includes('Free')
                                                                ? 'bg-emerald-50 text-emerald-700 border-1 border-emerald-200'
                                                                : 'bg-blue-50 text-blue-700 border-1 border-blue-100'
                                                        }`}
                                                    >
                                                        {item.charge}
                                                    </span>
                                                </td>
                                                <td className="py-3.5 px-3 text-right">
                                                    {item.retailerCommission !== '₹0.00' ? (
                                                        <span className="font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 border-round text-sm">
                                                            +{item.retailerCommission}
                                                        </span>
                                                    ) : (
                                                        <span className="text-gray-400 font-medium text-base">-</span>
                                                    )}
                                                </td>
                                                <td className="py-3.5 px-3">
                                                    <div className="flex align-items-center gap-1.5 text-gray-700 text-sm font-medium">
                                                        <i className="pi pi-clock text-xs text-gray-400" />
                                                        <span>{item.settlementTAT}</span>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={5} className="py-8 text-center text-gray-400">
                                                <i className="pi pi-filter-slash text-3xl mb-2" />
                                                <div className="text-base font-medium">No charges found matching your query.</div>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* GST Note Banner */}
                        <div className="mt-5 p-3.5 bg-blue-50 border-round-lg border-1 border-blue-100 flex align-items-start gap-3 text-sm text-blue-900 leading-normal">
                            <i className="pi pi-info-circle text-blue-600 text-lg mt-0.5 flex-shrink-0" />
                            <div>
                                <strong>GST & Tax Applicability:</strong> Standard GST of 18% is applicable only on platform convenience fees and IMPS gateway charges. Zero-MDR services (RuPay UPI & Debit) carry 0% GST. Commissions are credited gross with TDS deducted as per Section 194H where applicable.
                            </div>
                        </div>
                    </div>
                </div>

                {/* SIDEBAR: INTERACTIVE FEE ESTIMATOR */}
                <div className="col-12 lg:col-4" id="fee-calculator">
                    <div className="bg-white border-round-xl border-1 border-gray-200 p-4 md:p-5 shadow-none sticky top-2">
                        <div className="flex align-items-center justify-content-between mb-3">
                            <h3 className="text-lg font-bold text-gray-900 m-0 flex align-items-center gap-2">
                                <i className="pi pi-calculator text-blue-600 text-lg" />
                                Fee & Net Estimator
                            </h3>
                            <span className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 border-round font-semibold">
                                Simulator
                            </span>
                        </div>
                        <p className="text-sm text-gray-500 mb-4 leading-normal">
                            Simulate customer transaction amount to preview MDR fees, GST, and your earned retailer commission.
                        </p>

                        <div className="space-y-4">
                            {/* Service Type Selection */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                                    Select Service / Payment Mode
                                </label>
                                <select
                                    value={calcService}
                                    onChange={(e) => setCalcService(e.target.value as any)}
                                    className="w-full p-2.5 border-1 border-gray-200 border-round-lg text-sm bg-white text-gray-800 font-medium focus:outline-none focus:border-blue-500"
                                >
                                    <option value="creditcard">Credit Card Bill Payment (BBPS)</option>
                                    <option value="rupay_upi">RuPay UPI QR Collection (Zero MDR)</option>
                                    <option value="payout_imps">IMPS Instant Bank Payout</option>
                                    <option value="pos_debit">Smart POS Swipe (Debit Card)</option>
                                    <option value="pos_credit">Smart POS Swipe (Credit Card)</option>
                                </select>
                            </div>

                            {/* Transaction Amount Input */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                                    Transaction Amount (₹)
                                </label>
                                <div className="relative">
                                    <span className="absolute left-3.5 top-50 font-bold text-gray-500 text-base" style={{ transform: 'translateY(-50%)' }}>
                                        ₹
                                    </span>
                                    <input
                                        type="number"
                                        min="10"
                                        max="500000"
                                        step="100"
                                        value={calcAmount}
                                        onChange={(e) => setCalcAmount(Math.max(0, Number(e.target.value)))}
                                        className="w-full pl-7 pr-3 py-2.5 border-1 border-gray-200 border-round-lg text-base font-bold text-gray-900 focus:outline-none focus:border-blue-500"
                                        placeholder="5000"
                                    />
                                </div>
                            </div>

                            {/* Quick Amount Buttons */}
                            <div className="flex gap-2 flex-wrap">
                                {[1000, 2500, 5000, 10000, 25000].map(val => (
                                    <button
                                        key={val}
                                        type="button"
                                        onClick={() => setCalcAmount(val)}
                                        className={`px-3 py-1.5 text-sm border-round-md cursor-pointer transition-colors border-1 font-semibold ${
                                            calcAmount === val
                                                ? 'bg-blue-50 border-blue-400 text-blue-700'
                                                : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                                        }`}
                                    >
                                        ₹{val.toLocaleString('en-IN')}
                                    </button>
                                ))}
                            </div>

                            {/* ESTIMATION SUMMARY BOX */}
                            <div className="p-4 bg-slate-50 border-round-xl border-1 border-slate-200 mt-4">
                                <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">
                                    Calculation Breakdown
                                </div>

                                <div className="flex justify-content-between text-sm py-2 border-bottom-1 border-slate-200 text-gray-700">
                                    <span>Gross Transaction:</span>
                                    <span className="font-bold text-gray-900">₹{est.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                                </div>

                                <div className="flex justify-content-between text-sm py-2 border-bottom-1 border-slate-200 text-gray-700">
                                    <span>Base MDR / Gateway Fee:</span>
                                    <span className="font-bold text-gray-900">
                                        {est.fee === 0 ? '₹0.00 (Zero MDR)' : `₹${est.fee.toFixed(2)}`}
                                    </span>
                                </div>

                                <div className="flex justify-content-between text-sm py-2 border-bottom-1 border-slate-200 text-gray-700">
                                    <span>Applicable GST (18%):</span>
                                    <span className="font-bold text-gray-900">₹{est.gst.toFixed(2)}</span>
                                </div>

                                <div className="flex justify-content-between text-sm py-2 border-bottom-1 border-slate-200 text-emerald-800 bg-emerald-50 px-2.5 border-round my-2">
                                    <span className="font-semibold">Retailer Commission Earned:</span>
                                    <span className="font-extrabold text-base">+₹{est.commission.toFixed(2)}</span>
                                </div>

                                <div className="flex justify-content-between text-base pt-2.5 font-bold text-gray-900">
                                    <span>Net Settlement Value:</span>
                                    <span className="text-blue-600 text-lg">₹{est.netSettlement.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                                </div>
                            </div>

                            {/* Settlement Cycle Notice */}
                            <div className="p-3 bg-gray-50 border-round-lg text-sm text-gray-600 flex align-items-center gap-2">
                                <i className="pi pi-shield text-emerald-600 text-base" />
                                <span>RBI Nodal Account 256-bit encrypted settlement</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
