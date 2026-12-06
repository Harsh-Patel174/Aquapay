import React, { useState } from 'react';

export default function ContactSupport() {
    const [formData, setFormData] = useState({
        name: 'Harsh Patel',
        email: 'harsh.patel@aquapay.in',
        phone: '+91 98765 43210',
        merchantId: 'AQ-78401',
        category: 'transaction_issue',
        priority: 'Medium',
        transactionId: '',
        subject: '',
        description: ''
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [ticketSubmitted, setTicketSubmitted] = useState<string | null>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        setTimeout(() => {
            const generatedTicket = `TKT-${Math.floor(100000 + Math.random() * 900000)}`;
            setIsSubmitting(false);
            setTicketSubmitted(generatedTicket);
            setFormData(prev => ({
                ...prev,
                transactionId: '',
                subject: '',
                description: ''
            }));
        }, 1200);
    };

    return (
        <div className="p-4 md:p-6" style={{ backgroundColor: '#F8FAFC', minHeight: '100vh' }}>
            {/* PAGE HEADER */}
            <div className="mb-5">
                <div className="flex align-items-center gap-2 mb-2">
                    <span className="text-base font-semibold text-blue-600 uppercase tracking-wider">
                        Customer & Merchant Care
                    </span>
                    <span className="bg-emerald-50 text-emerald-700 text-sm px-2.5 py-0.5 border-round font-semibold">
                        24x7 Active
                    </span>
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 m-0">
                    Contact Support & Dispute Resolution
                </h1>
                <p className="text-base text-gray-600 mt-2 mb-0">
                    Reach our technical desk, report transaction failures, dispute chargebacks, or request hardware support.
                </p>
            </div>

            {/* THREE CONTACT CARDS */}
            <div className="grid mb-5">
                <div className="col-12 md:col-4">
                    <div className="bg-white border-round-xl border-1 border-gray-200 p-4 md:p-5 shadow-none flex flex-column justify-content-between h-full">
                        <div>
                            <div className="w-3.5rem h-3.5rem border-round-lg bg-blue-50 text-blue-600 flex align-items-center justify-content-center text-2xl mb-3">
                                <i className="pi pi-phone" />
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 m-0 mb-1.5">Toll-Free Phone Support</h3>
                            <p className="text-sm text-gray-500 mb-3 leading-normal">
                                Talk directly to an AquaPay merchant support specialist for urgent transaction or settlement queries.
                            </p>
                            <div className="text-lg font-bold text-blue-600 font-mono">1800-889-AQUA (2782)</div>
                            <div className="text-xs text-gray-400 mt-1">Available Mon - Sat (8 AM - 10 PM IST)</div>
                        </div>
                        <div className="mt-4 pt-3 border-top-1 border-gray-100">
                            <a
                                href="tel:18008892782"
                                className="w-full py-2.5 bg-blue-50 hover:bg-blue-100 text-blue-700 text-sm font-bold border-round-lg text-center block no-underline transition-colors"
                            >
                                Call Helpline Now
                            </a>
                        </div>
                    </div>
                </div>

                <div className="col-12 md:col-4">
                    <div className="bg-white border-round-xl border-1 border-gray-200 p-4 md:p-5 shadow-none flex flex-column justify-content-between h-full">
                        <div>
                            <div className="w-3.5rem h-3.5rem border-round-lg bg-emerald-50 text-emerald-600 flex align-items-center justify-content-center text-2xl mb-3">
                                <i className="pi pi-envelope" />
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 m-0 mb-1.5">Email Support Desk</h3>
                            <p className="text-sm text-gray-500 mb-3 leading-normal">
                                Send transaction statements, audit reports, or formal merchant queries directly to our ticket dispatch.
                            </p>
                            <div className="text-lg font-bold text-emerald-600">support@aquapay.in</div>
                            <div className="text-xs text-gray-400 mt-1">Priority 2-hour response for Retailers</div>
                        </div>
                        <div className="mt-4 pt-3 border-top-1 border-gray-100">
                            <a
                                href="mailto:support@aquapay.in?subject=Retailer%20Support%20Request%20-%20AQ-78401"
                                className="w-full py-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-sm font-bold border-round-lg text-center block no-underline transition-colors"
                            >
                                Compose Email
                            </a>
                        </div>
                    </div>
                </div>

                <div className="col-12 md:col-4">
                    <div className="bg-white border-round-xl border-1 border-gray-200 p-4 md:p-5 shadow-none flex flex-column justify-content-between h-full">
                        <div>
                            <div className="w-3.5rem h-3.5rem border-round-lg bg-green-50 text-green-600 flex align-items-center justify-content-center text-2xl mb-3">
                                <i className="pi pi-whatsapp" />
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 m-0 mb-1.5">WhatsApp Quick Assist</h3>
                            <p className="text-sm text-gray-500 mb-3 leading-normal">
                                Quick automated UTR lookup, balance confirmation, and bot-to-agent handover on WhatsApp.
                            </p>
                            <div className="text-lg font-bold text-green-700 font-mono">+91 98765 43210</div>
                            <div className="text-xs text-gray-400 mt-1">Instant bot status check 24x7</div>
                        </div>
                        <div className="mt-4 pt-3 border-top-1 border-gray-100">
                            <a
                                href="https://wa.me/919876543210"
                                target="_blank"
                                rel="noreferrer"
                                className="w-full py-2.5 bg-green-50 hover:bg-green-100 text-green-700 text-sm font-bold border-round-lg text-center block no-underline transition-colors"
                            >
                                Open WhatsApp Chat
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* MAIN CONTENT: RAISE TICKET FORM + ESCALATION MATRIX */}
            <div className="grid">
                {/* TICKET FORM */}
                <div className="col-12 lg:col-8">
                    <div className="bg-white border-round-xl border-1 border-gray-200 p-4 md:p-5 shadow-none">
                        <div className="mb-4">
                            <h2 className="text-xl font-bold text-gray-900 m-0">Raise an Official Support Ticket</h2>
                            <p className="text-sm text-gray-500 m-0 mt-1">
                                Submissions are assigned an instant tracking ticket and routed to our dedicated fintech desk.
                            </p>
                        </div>

                        {ticketSubmitted && (
                            <div className="mb-4 p-4 bg-emerald-50 border-round-xl border-1 border-emerald-200 flex align-items-start gap-3">
                                <i className="pi pi-check-circle text-emerald-600 text-2xl mt-0.5" />
                                <div>
                                    <h4 className="text-base font-bold text-emerald-900 m-0">
                                        Ticket Created Successfully! (#{ticketSubmitted})
                                    </h4>
                                    <p className="text-sm text-emerald-700 m-0 mt-1">
                                        Our support engineers have received your inquiry. An acknowledgment SMS has been sent to your registered mobile number (+91 98765 43210).
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => setTicketSubmitted(null)}
                                        className="mt-2 text-sm font-bold text-emerald-800 underline bg-transparent border-none p-0 cursor-pointer"
                                    >
                                        Submit another ticket
                                    </button>
                                </div>
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>
                            <div className="grid">
                                <div className="col-12 sm:col-6">
                                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                                        Merchant Name
                                    </label>
                                    <input
                                        type="text"
                                        disabled
                                        value={formData.name}
                                        className="w-full p-3 border-1 border-gray-200 border-round-lg text-sm bg-gray-50 text-gray-700 font-medium cursor-not-allowed"
                                    />
                                </div>

                                <div className="col-12 sm:col-6">
                                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                                        Merchant ID (UID)
                                    </label>
                                    <input
                                        type="text"
                                        disabled
                                        value={formData.merchantId}
                                        className="w-full p-3 border-1 border-gray-200 border-round-lg text-sm bg-gray-50 text-gray-700 font-mono font-medium cursor-not-allowed"
                                    />
                                </div>

                                <div className="col-12 sm:col-6">
                                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                                        Issue Category *
                                    </label>
                                    <select
                                        required
                                        value={formData.category}
                                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                        className="w-full p-3 border-1 border-gray-200 border-round-lg text-sm bg-white text-gray-800 font-medium focus:outline-none focus:border-blue-500"
                                    >
                                        <option value="transaction_issue">Transaction Failure / Pending Status</option>
                                        <option value="payout_delay">IMPS / NEFT Settlement Delay</option>
                                        <option value="creditcard_bbps">Credit Card Bill Payment Dispute</option>
                                        <option value="pos_device">POS Machine / Soundbox Malfunction</option>
                                        <option value="kyc_bank">Bank Account / KYC Change Request</option>
                                        <option value="billing_mdr">Charges, MDR or Commission Discrepancy</option>
                                        <option value="other">General Technical Support</option>
                                    </select>
                                </div>

                                <div className="col-12 sm:col-6">
                                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                                        Priority Urgency *
                                    </label>
                                    <select
                                        value={formData.priority}
                                        onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                                        className="w-full p-3 border-1 border-gray-200 border-round-lg text-sm bg-white text-gray-800 font-medium focus:outline-none focus:border-blue-500"
                                    >
                                        <option value="Low">Low - General Inquiry</option>
                                        <option value="Medium">Medium - Regular Resolution (&lt; 24 hrs)</option>
                                        <option value="High">High - Customer Facing Dispute (&lt; 4 hrs)</option>
                                        <option value="Urgent">Urgent - Funds Held / Critical Failure</option>
                                    </select>
                                </div>

                                <div className="col-12">
                                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                                        Transaction Reference / Order ID / UTR (Optional)
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.transactionId}
                                        onChange={(e) => setFormData({ ...formData, transactionId: e.target.value })}
                                        placeholder="e.g. TXN-94021481 or Bank UTR 429381029103"
                                        className="w-full p-3 border-1 border-gray-200 border-round-lg text-sm font-mono text-gray-900 focus:outline-none focus:border-blue-500"
                                    />
                                </div>

                                <div className="col-12">
                                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                                        Subject *
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.subject}
                                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                        placeholder="Brief summary of your issue..."
                                        className="w-full p-3 border-1 border-gray-200 border-round-lg text-sm text-gray-900 focus:outline-none focus:border-blue-500"
                                    />
                                </div>

                                <div className="col-12">
                                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                                        Detailed Description *
                                    </label>
                                    <textarea
                                        required
                                        rows={4}
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                        placeholder="Provide complete details including amount, customer mobile number, error message, or exact steps taken..."
                                        className="w-full p-3 border-1 border-gray-200 border-round-lg text-sm text-gray-900 focus:outline-none focus:border-blue-500 leading-normal"
                                    />
                                </div>

                                <div className="col-12">
                                    <div className="border-1 border-dashed border-gray-300 border-round-lg p-4 text-center bg-gray-50/50 hover:bg-gray-50 cursor-pointer">
                                        <i className="pi pi-paperclip text-gray-400 text-xl mb-1.5" />
                                        <div className="text-sm text-gray-700 font-semibold">
                                            Attach screenshot or customer receipt (PNG, JPG, PDF up to 5MB)
                                        </div>
                                        <div className="text-xs text-gray-500 mt-1">Optional verification file</div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex align-items-center justify-content-end gap-3 mt-4 pt-3 border-top-1 border-gray-100">
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm border-none border-round-lg cursor-pointer transition-colors flex align-items-center gap-2 shadow-none disabled:opacity-60"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <i className="pi pi-spin pi-spinner text-sm" />
                                            Submitting Ticket...
                                        </>
                                    ) : (
                                        <>
                                            <i className="pi pi-send text-sm" />
                                            Submit Support Ticket
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                {/* ESCALATION MATRIX & GRIEVANCE OFFICER */}
                <div className="col-12 lg:col-4" id="grievance">
                    <div className="bg-white border-round-xl border-1 border-gray-200 p-4 md:p-5 shadow-none mb-4">
                        <div className="flex align-items-center gap-2 mb-3">
                            <i className="pi pi-shield text-blue-600 text-xl" />
                            <h3 className="text-lg font-bold text-gray-900 m-0">Grievance Escalation Matrix</h3>
                        </div>
                        <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                            Under the RBI Payment and Settlement Systems Act, AquaPay adheres to a strict 3-tier escalation framework:
                        </p>

                        <div className="space-y-3.5">
                            <div className="p-3.5 border-round-lg bg-gray-50 border-1 border-gray-200">
                                <div className="flex align-items-center justify-content-between mb-1.5">
                                    <span className="text-sm font-bold text-gray-900">Level 1: Frontline Support</span>
                                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 border-round font-semibold">TAT: 24 Hours</span>
                                </div>
                                <div className="text-sm text-gray-700 font-medium">Helpline: 1800-889-AQUA</div>
                                <div className="text-sm text-gray-700 font-medium">Email: support@aquapay.in</div>
                            </div>

                            <div className="p-3.5 border-round-lg bg-gray-50 border-1 border-gray-200">
                                <div className="flex align-items-center justify-content-between mb-1.5">
                                    <span className="text-sm font-bold text-gray-900">Level 2: Nodal Grievance Officer</span>
                                    <span className="text-xs bg-amber-100 text-amber-800 px-2 py-0.5 border-round font-semibold">TAT: 48 Hours</span>
                                </div>
                                <div className="text-sm text-gray-900 font-bold">Mr. Rajesh Sharma</div>
                                <div className="text-sm text-gray-700 font-medium">Email: grievance@aquapay.in</div>
                                <div className="text-xs text-gray-500 mt-1">AquaPay Towers, Financial District, BKC, Mumbai</div>
                            </div>

                            <div className="p-3.5 border-round-lg bg-gray-50 border-1 border-gray-200">
                                <div className="flex align-items-center justify-content-between mb-1.5">
                                    <span className="text-sm font-bold text-gray-900">Level 3: Principal Nodal Officer</span>
                                    <span className="text-xs bg-purple-100 text-purple-800 px-2 py-0.5 border-round font-semibold">TAT: 7 Days</span>
                                </div>
                                <div className="text-sm text-gray-900 font-bold">Ms. Ananya Sengupta</div>
                                <div className="text-sm text-gray-700 font-medium">Email: nodalofficer@aquapay.in</div>
                            </div>
                        </div>
                    </div>

                    {/* OPERATING HOURS CARD */}
                    <div className="bg-slate-900 border-round-xl p-4 md:p-5 text-white">
                        <div className="flex align-items-center gap-2 mb-2">
                            <i className="pi pi-clock text-amber-400 text-lg" />
                            <h4 className="text-base font-bold m-0">Support Desk Hours</h4>
                        </div>
                        <div className="text-sm text-slate-300 space-y-2 mt-3">
                            <div className="flex justify-content-between">
                                <span>Voice Helpline:</span>
                                <span className="font-semibold text-white">8:00 AM - 10:00 PM</span>
                            </div>
                            <div className="flex justify-content-between">
                                <span>WhatsApp & Chat:</span>
                                <span className="font-semibold text-emerald-400">24x7 Active</span>
                            </div>
                            <div className="flex justify-content-between">
                                <span>Bank Nodal Settlements:</span>
                                <span className="font-semibold text-white">24x7x365 IMPS</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
