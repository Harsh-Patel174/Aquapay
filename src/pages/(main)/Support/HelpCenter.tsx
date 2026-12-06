import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface FAQ {
    id: string;
    category: 'upi' | 'settlement' | 'creditcard' | 'pos' | 'kyc';
    question: string;
    answer: string;
    popular?: boolean;
}

const FAQ_LIST: FAQ[] = [
    {
        id: 'faq-1',
        category: 'settlement',
        question: 'How do instant nodal IMPS settlements work on AquaPay?',
        answer: 'All customer payments collected through RuPay UPI, POS, or Credit Card Bill Payment are settled into your registered RBI-regulated nodal settlement bank account. IMPS payouts trigger automatically or upon manual payout request within 2-5 seconds, providing an immediate 12-digit UTR bank reference.',
        popular: true
    },
    {
        id: 'faq-2',
        category: 'creditcard',
        question: 'What happens if a customer’s Credit Card bill payment is pending?',
        answer: 'Bharat BillPay (BBPS) updates bill payments in real time for 95% of partnered banks. In rare cases where the issuing bank switch is under maintenance, it may take up to 2 hours. If not settled within 2 hours, the funds are automatically reversed to your AquaPay wallet with zero deduction.',
        popular: true
    },
    {
        id: 'faq-3',
        category: 'upi',
        question: 'Are there any MDR or hidden transaction charges on RuPay UPI?',
        answer: 'No. In full compliance with NPCI and Government of India directives, RuPay UPI QR collections (P2M) have 0.00% MDR. Retailers retain 100% of the customer transaction value with zero convenience fees.',
        popular: true
    },
    {
        id: 'faq-4',
        category: 'pos',
        question: 'My POS / Soundbox device is not announcing payments. What should I do?',
        answer: 'Check that the device has an active 4G SIM connection indicated by a steady green LED. Try restarting the terminal by pressing and holding the power button for 5 seconds. If the issue persists, request a free replacement under "POS Report Request" or contact our hardware dispatch team.',
        popular: false
    },
    {
        id: 'faq-5',
        category: 'kyc',
        question: 'How do I update my registered settlement bank account or IFSC?',
        answer: 'To protect your merchant funds against unauthorized diversion, bank account changes require re-KYC. Navigate to "My Profile" > "Settlement Bank Account", upload a canceled cheque or recent bank statement with your business name, and verify via Penny-Drop authentication.',
        popular: true
    },
    {
        id: 'faq-6',
        category: 'settlement',
        question: 'What are the daily wallet payout limits for Retailers?',
        answer: 'Standard KYC-verified retailers have an instant IMPS payout limit of ₹2,00,000 per transaction and ₹10,00,000 per day. For higher transaction limits, your Master Distributor can submit an enhanced limit approval request.',
        popular: false
    },
    {
        id: 'faq-7',
        category: 'creditcard',
        question: 'How is Retailer commission paid for BBPS Credit Card bill payments?',
        answer: 'Commissions are credited instantly to your Main Wallet as soon as the BBPS transaction status confirms SUCCESS. You earn up to 0.25% or flat ₹4.00 per bill depending on the payment value slab.',
        popular: false
    },
    {
        id: 'faq-8',
        category: 'upi',
        question: 'Can customers pay via RuPay Credit Cards on my AquaPay QR code?',
        answer: 'Yes! All AquaPay dynamic and static merchant QR codes are enabled for RuPay Credit Card on UPI payments up to ₹2,00,000 with 0% MDR, and standard interchange above ₹2,000.',
        popular: false
    }
];

export default function HelpCenter() {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<'all' | 'upi' | 'settlement' | 'creditcard' | 'pos' | 'kyc'>('all');
    const [expandedFaq, setExpandedFaq] = useState<string | null>('faq-1');

    const toggleFaq = (id: string) => {
        setExpandedFaq(prev => (prev === id ? null : id));
    };

    const filteredFaqs = FAQ_LIST.filter(faq => {
        const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
        const matchesSearch =
            faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
            faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="p-4 md:p-6" style={{ backgroundColor: '#F8FAFC', minHeight: '100vh' }}>
            {/* HERO / SEARCH BANNER */}
            <div
                className="border-round-2xl p-5 md:p-7 text-white mb-5 relative overflow-hidden shadow-none"
                style={{
                    background: 'linear-gradient(135deg, #0F172A 0%, #1E3A8A 50%, #2563EB 100%)'
                }}
            >
                <div className="relative z-1 max-w-3xl">
                    <div className="inline-flex align-items-center gap-2 px-3.5 py-1.5 bg-white/10 border-round-full text-sm font-semibold mb-3 backdrop-blur-sm">
                        <i className="pi pi-shield text-emerald-400 text-sm" />
                        <span>AquaPay Merchant Knowledgebase & Support</span>
                    </div>

                    <h1 className="text-3xl md:text-5xl font-extrabold m-0 mb-3 leading-tight">
                        How can we help you today?
                    </h1>
                    <p className="text-base md:text-lg text-blue-100 m-0 mb-5 opacity-90 leading-relaxed">
                        Search guides, payout resolution workflows, commission slabs, and troubleshooting FAQs.
                    </p>

                    {/* Search Input Box */}
                    <div className="relative max-w-2xl">
                        <i
                            className="pi pi-search absolute left-4 top-50 text-gray-400 text-xl"
                            style={{ transform: 'translateY(-50%)' }}
                        />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Type a question, topic or keyword (e.g. payout delay, UPI MDR, POS error)..."
                            className="w-full pl-7 pr-4 py-3.5 border-round-xl border-none text-base text-gray-800 shadow-2 focus:outline-none"
                            style={{ backgroundColor: '#FFFFFF' }}
                        />
                        {searchQuery && (
                            <button
                                type="button"
                                onClick={() => setSearchQuery('')}
                                className="absolute right-3.5 top-50 border-none bg-transparent text-gray-400 hover:text-gray-600 cursor-pointer text-base"
                                style={{ transform: 'translateY(-50%)' }}
                            >
                                <i className="pi pi-times-circle" />
                            </button>
                        )}
                    </div>
                </div>

                {/* Decorative background shape */}
                <div
                    className="absolute right-0 bottom-0 pointer-events-none opacity-10"
                    style={{ transform: 'translate(15%, 15%)' }}
                >
                    <i className="pi pi-question-circle" style={{ fontSize: '20rem' }} />
                </div>
            </div>

            {/* QUICK TOPIC TILES */}
            <div className="grid mb-5">
                {[
                    {
                        category: 'settlement',
                        title: 'Payouts & Settlements',
                        desc: 'IMPS/NEFT cycles, live UTR tracing, nodal bank credits',
                        icon: 'pi-send',
                        color: 'text-purple-600',
                        bg: 'bg-purple-50'
                    },
                    {
                        category: 'creditcard',
                        title: 'Credit Card BBPS',
                        desc: 'Bill payment clearance, reverse refunds, retailer slabs',
                        icon: 'pi-credit-card',
                        color: 'text-blue-600',
                        bg: 'bg-blue-50'
                    },
                    {
                        category: 'upi',
                        title: 'RuPay UPI & QR',
                        desc: 'Zero MDR mandate, soundbox alerts, customer dispute resolution',
                        icon: 'pi-qrcode',
                        color: 'text-emerald-600',
                        bg: 'bg-emerald-50'
                    },
                    {
                        category: 'pos',
                        title: 'POS Hardware & SIM',
                        desc: 'Paper rolls, battery replacement, network sync issues',
                        icon: 'pi-tablet',
                        color: 'text-amber-600',
                        bg: 'bg-amber-50'
                    }
                ].map((item) => (
                    <div key={item.category} className="col-12 sm:col-6 lg:col-3">
                        <div
                            onClick={() => setSelectedCategory(item.category as any)}
                            className={`p-4 border-round-xl border-1 bg-white cursor-pointer transition-all hover:shadow-1 ${
                                selectedCategory === item.category
                                    ? 'border-blue-500 ring-2 ring-blue-100'
                                    : 'border-gray-200'
                            }`}
                        >
                            <div className={`w-3.5rem h-3.5rem border-round-lg ${item.bg} ${item.color} flex align-items-center justify-content-center text-2xl mb-3`}>
                                <i className={`pi ${item.icon}`} />
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 m-0 mb-1.5">{item.title}</h3>
                            <p className="text-sm text-gray-500 m-0 leading-normal">{item.desc}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* MAIN FAQ ACCORDION SECTION */}
            <div className="grid">
                <div className="col-12 lg:col-8">
                    <div className="bg-white border-round-xl border-1 border-gray-200 p-4 md:p-5 shadow-none mb-4">
                        <div className="flex flex-column sm:flex-row sm:align-items-center justify-content-between gap-3 mb-4 pb-3 border-bottom-1 border-gray-100">
                            <div>
                                <h2 className="text-xl font-bold text-gray-900 m-0">Frequently Asked Questions</h2>
                                <p className="text-sm text-gray-500 m-0 mt-1">
                                    Instant answers verified by AquaPay technical support
                                </p>
                            </div>

                            {/* Category Filter Pills */}
                            <div className="flex flex-wrap gap-1.5">
                                {[
                                    { id: 'all', label: 'All' },
                                    { id: 'settlement', label: 'Settlements' },
                                    { id: 'creditcard', label: 'Credit Card' },
                                    { id: 'upi', label: 'UPI' },
                                    { id: 'pos', label: 'POS' },
                                    { id: 'kyc', label: 'KYC & Bank' }
                                ].map((tab) => (
                                    <button
                                        key={tab.id}
                                        type="button"
                                        onClick={() => setSelectedCategory(tab.id as any)}
                                        className={`px-3 py-1.5 text-sm border-round-md font-semibold cursor-pointer transition-colors border-none ${
                                            selectedCategory === tab.id
                                                ? 'bg-blue-600 text-white'
                                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        }`}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Accordion Item List */}
                        <div className="space-y-3">
                            {filteredFaqs.length > 0 ? (
                                filteredFaqs.map((faq) => {
                                    const isExpanded = expandedFaq === faq.id;
                                    return (
                                        <div
                                            key={faq.id}
                                            className={`border-1 border-round-lg transition-all ${
                                                isExpanded
                                                    ? 'border-blue-400 bg-blue-50/20 shadow-none'
                                                    : 'border-gray-200 bg-white hover:border-gray-300'
                                            }`}
                                        >
                                            <button
                                                type="button"
                                                onClick={() => toggleFaq(faq.id)}
                                                className="w-full p-4 text-left bg-transparent border-none flex align-items-center justify-content-between gap-3 cursor-pointer"
                                            >
                                                <div className="flex align-items-center gap-2.5">
                                                    {faq.popular && (
                                                        <span className="bg-amber-100 text-amber-800 text-xs px-2.5 py-0.5 border-round font-bold uppercase">
                                                            Popular
                                                        </span>
                                                    )}
                                                    <span className="text-base font-bold text-gray-900 leading-snug">
                                                        {faq.question}
                                                    </span>
                                                </div>
                                                <i
                                                    className={`pi ${
                                                        isExpanded ? 'pi-chevron-up text-blue-600' : 'pi-chevron-down text-gray-400'
                                                    } text-sm transition-transform`}
                                                />
                                            </button>

                                            {isExpanded && (
                                                <div className="px-4 pb-4 text-sm text-gray-700 leading-relaxed border-top-1 border-blue-100/60 pt-3">
                                                    {faq.answer}
                                                </div>
                                            )}
                                        </div>
                                    );
                                })
                            ) : (
                                <div className="py-8 text-center text-gray-400">
                                    <i className="pi pi-search text-3xl mb-2" />
                                    <div className="text-base font-semibold">No help articles found</div>
                                    <div className="text-sm text-gray-500 mt-1">
                                        Try adjusting your search terms or contact our support team directly.
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* SIDEBAR: CONTACT CHANNELS & EMERGENCY HELPLINE */}
                <div className="col-12 lg:col-4">
                    <div className="bg-white border-round-xl border-1 border-gray-200 p-4 md:p-5 shadow-none mb-4">
                        <div className="flex align-items-center gap-2.5 mb-3">
                            <div className="w-2.5rem h-2.5rem bg-blue-50 text-blue-600 border-round-lg flex align-items-center justify-content-center text-lg">
                                <i className="pi pi-headphones" />
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 m-0">Need Human Help?</h3>
                        </div>
                        <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                            Our technical support and merchant dispute resolution teams are available 24x7 to assist you.
                        </p>

                        <div className="space-y-3.5">
                            <div className="p-3.5 bg-slate-50 border-round-lg border-1 border-slate-200 flex align-items-center justify-content-between">
                                <div>
                                    <div className="text-sm font-bold text-gray-900">Toll-Free Helpline</div>
                                    <div className="text-base text-blue-600 font-mono font-bold mt-1">1800-889-AQUA (2782)</div>
                                    <div className="text-xs text-gray-500 mt-0.5">Mon - Sat, 8:00 AM - 10:00 PM</div>
                                </div>
                                <a
                                    href="tel:18008892782"
                                    className="w-2.5rem h-2.5rem bg-blue-600 text-white border-round-circle flex align-items-center justify-content-center text-sm no-underline hover:bg-blue-700"
                                >
                                    <i className="pi pi-phone" />
                                </a>
                            </div>

                            <div className="p-3.5 bg-slate-50 border-round-lg border-1 border-slate-200 flex align-items-center justify-content-between">
                                <div>
                                    <div className="text-sm font-bold text-gray-900">Email Desk</div>
                                    <div className="text-sm text-blue-600 font-bold mt-1">support@aquapay.in</div>
                                    <div className="text-xs text-gray-500 mt-0.5">Average response: &lt; 2 hours</div>
                                </div>
                                <a
                                    href="mailto:support@aquapay.in"
                                    className="w-2.5rem h-2.5rem bg-gray-700 text-white border-round-circle flex align-items-center justify-content-center text-sm no-underline hover:bg-gray-800"
                                >
                                    <i className="pi pi-envelope" />
                                </a>
                            </div>

                            <button
                                type="button"
                                onClick={() => navigate('/support/contact')}
                                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm border-none border-round-lg cursor-pointer transition-colors flex align-items-center justify-content-center gap-2 mt-4"
                            >
                                <i className="pi pi-ticket text-sm" />
                                Raise a Support Ticket
                            </button>
                        </div>
                    </div>

                    {/* ESCALATION MATRIX CARD */}
                    <div className="bg-gradient-to-br from-slate-900 to-slate-800 border-round-xl p-4 md:p-5 text-white shadow-none">
                        <div className="flex align-items-center gap-2 mb-2">
                            <i className="pi pi-verified text-emerald-400 text-lg" />
                            <h4 className="text-base font-bold m-0">RBI Ombudsman & Redressal</h4>
                        </div>
                        <p className="text-sm text-slate-300 mb-4 leading-relaxed">
                            For unresolved merchant disputes beyond 30 days, you can escalate directly to the RBI Banking Ombudsman under the Integrated Ombudsman Scheme.
                        </p>
                        <button
                            type="button"
                            onClick={() => navigate('/support/contact#grievance')}
                            className="text-sm font-semibold text-blue-300 hover:text-blue-200 underline bg-transparent border-none p-0 cursor-pointer flex align-items-center gap-1.5"
                        >
                            View Escalation Matrix <i className="pi pi-arrow-right text-xs" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
