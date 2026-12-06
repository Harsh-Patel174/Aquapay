
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const creditCards = [
    { name: 'AU Bank Credit Card', domain: 'aubank.in', initials: 'AU' },
    { name: 'Axis Bank Credit Card', domain: 'axisbank.com', initials: 'AX' },
    { name: 'Bandhan Bank Credit Card', domain: 'bandhanbank.com', initials: 'BA' },
    { name: 'Bank of India Credit Card', domain: 'bankofindia.co.in', initials: 'BOI' },
    { name: 'BoB Credit Card', domain: 'bankofbaroda.in', initials: 'BOB' },
    { name: 'Canara Credit Card', domain: 'canarabank.com', initials: 'CB' },
    { name: 'CSB One Credit Card', domain: 'csb.co.in', initials: 'CSB' },
    { name: 'CUB Credit Card', domain: 'cityunionbank.com', initials: 'CUB' },
    { name: 'DBS Bank Credit Card', domain: 'dbs.com', initials: 'DBS' },
    { name: 'DCB Bank Credit Card', domain: 'dcbbank.com', initials: 'DCB' },
    { name: 'Dhanlaxmi Bank Limited Credit Card', domain: 'dhanbank.com', initials: 'DB' },
    { name: 'Edge CSB Bank RuPay Credit Card', domain: 'csb.co.in', initials: 'CSB' },
    { name: 'ESAF Bank Credit Card', domain: 'esafbank.com', initials: 'ESAF' },
    { name: 'Federal Bank Credit Card', domain: 'federalbank.co.in', initials: 'FB' },
    { name: 'HSBC Credit Card', domain: 'hsbc.co.in', initials: 'HSBC' },
    { name: 'ICICI Credit card', domain: 'icicibank.com', initials: 'ICICI' },
    { name: 'IDBI Bank Credit Card', domain: 'idbibank.in', initials: 'IDBI' },
    { name: 'IDFC FIRST Bank Credit Card', domain: 'idfcfirstbank.com', initials: 'IDFC' },
    { name: 'Indian bank credit card', domain: 'indianbank.in', initials: 'IB' },
    { name: 'IndusInd Credit Card', domain: 'indusind.com', initials: 'IND' },
    { name: 'IOB Credit Card', domain: 'iob.in', initials: 'IOB' },
    { name: 'Jammu and Kashmir Bank Credit Card', domain: 'jkb.bank.in', initials: 'JKB' },
    { name: 'Kotak Mahindra Bank Credit Card', domain: 'kotak.com', initials: 'KMB' },
    { name: 'One - BOBCARD Credit Card', domain: 'bobcard.co.in', initials: 'BOB' },
    { name: 'One - Indian Bank Credit Card', domain: 'indianbank.in', initials: 'IB' },
    { name: 'One - South Indian Bank Credit Card', domain: 'southindianbank.com', initials: 'SIB' },
    { name: 'Punjab National Bank Credit Card', domain: 'pnbindia.in', initials: 'PNB' },
    { name: 'RBL Bank Credit Card', domain: 'rblbank.com', initials: 'RBL' },
    { name: 'Saraswat Co-Operative Bank Ltd Credit Card', domain: 'saraswatbank.com', initials: 'SCB' },
    { name: 'SBI Credit Card', domain: 'sbicard.com', initials: 'SBI' },
    { name: 'SBM Bank India Limited Credit Card', domain: 'sbmbank.co.in', initials: 'SBM' },
    { name: 'SLICE Bank Credit Card', domain: 'sliceit.com', initials: 'SL' },
    { name: 'Suryoday Small Finance Bank Credit Card', domain: 'suryodaybank.com', initials: 'SFB' },
    { name: 'Tamilnad Mercantile Bank Credit Card', domain: 'tmbnet.in', initials: 'TMB' },
    { name: 'Union Bank of India Credit Card', domain: 'unionbankofindia.bank.in', initials: 'UBI' }
];

type CreditCardBank = typeof creditCards[number];

interface BankLogoProps {
    bank: CreditCardBank;
    priority: boolean;
}

const BankLogo = ({ bank, priority }: BankLogoProps) => {
    const [imageLoaded, setImageLoaded] = useState(false);
    const [imageFailed, setImageFailed] = useState(false);

    const logoUrl = `https://www.google.com/s2/favicons?domain=${encodeURIComponent(
        bank.domain
    )}&sz=128`;

    return (
        <div className="bank-logo" aria-label={`${bank.name} logo`}>
            {(!imageLoaded || imageFailed) && (
                <span className="bank-logo-fallback">
                    {bank.initials}
                </span>
            )}

            {!imageFailed && (
                <img
                    src={logoUrl}
                    alt={`${bank.name} logo`}
                    loading={priority ? 'eager' : 'lazy'}
                    decoding="async"
                    onLoad={() => setImageLoaded(true)}
                    onError={() => setImageFailed(true)}
                    className={`bank-logo-image ${
                        imageLoaded ? 'bank-logo-image-loaded' : ''
                    }`}
                />
            )}
        </div>
    );
};

const CreditCards = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    const filteredCards = creditCards.filter((card) =>
        card.name.toLowerCase().includes(searchTerm.trim().toLowerCase())
    );

    const handleBankClick = (bankName: string) => {
        navigate(`/credit-card-payment/${encodeURIComponent(bankName)}`);
    };

    return (
        <>
            <style>{`
                .credit-card-container {
                    padding: 16px 20px;
                }

                .credit-card-header {
                    min-height: 50px;
                }

                .credit-card-search {
                    width: 280px;
                    max-width: 100%;
                    height: 40px;
                    box-sizing: border-box;
                }

                .bank-card {
                    display: flex;
                    align-items: center;
                    gap: 16px;
                    width: 100%;
                    min-height: 94px;
                    padding: 16px 20px;
                    background: #ffffff;
                    border: 1px solid #e5e7eb;
                    border-radius: 9px;
                    color: #303030;
                    text-align: left;
                    cursor: pointer;
                    box-sizing: border-box;
                    transition: border-color 0.2s ease, background 0.2s ease;
                }

                .bank-card:hover {
                    border-color: #3b82f6;
                    background: #f8fbff;
                }

                .bank-logo {
                    position: relative;
                    width: 50px;
                    height: 50px;
                    flex-shrink: 0;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    overflow: hidden;
                    border: 1px solid #edf1f7;
                    border-radius: 9px;
                    background: #ffffff;
                }

                .bank-logo-image {
                    position: absolute;
                    inset: 0;
                    width: 100%;
                    height: 100%;
                    padding: 8px;
                    object-fit: contain;
                    opacity: 0;
                    transition: opacity 0.15s ease;
                }

                .bank-logo-image-loaded {
                    opacity: 1;
                }

                .bank-logo-fallback {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 100%;
                    height: 100%;
                    color: #2563eb;
                    background: #f3f7ff;
                    font-size: 13px;
                    font-weight: 700;
                    letter-spacing: -0.4px;
                }

                .bank-card-name {
                    font-size: 14px;
                    font-weight: 500;
                    line-height: 1.5;
                }

                @media (max-width: 768px) {
                    .credit-card-container {
                        padding: 12px;
                    }

                    .credit-card-header {
                        align-items: flex-start;
                    }

                    .credit-card-search {
                        width: 100%;
                    }

                    .bank-card {
                        min-height: 82px;
                        padding: 12px;
                    }
                }
            `}</style>

            <div className="grid">
                <div className="col-12">
                    <div className="bg-white border-1 border-gray-200 border-round-lg shadow-1 credit-card-container">

                        {/* Page Header */}
                        <div className="flex align-items-center justify-content-between flex-wrap gap-3 credit-card-header">
                            <div className="flex align-items-center gap-3">
                                <i className="pi pi-credit-card text-2xl text-gray-800" />

                                <h2 className="text-base font-semibold text-gray-900 m-0">
                                    Credit Cards
                                </h2>

                                <span className="text-xs text-gray-500 bg-gray-100 border-round-2xl px-3 py-2">
                                    {filteredCards.length} Banks
                                </span>
                            </div>

                            {/* Search Bank */}
                            <div className="flex align-items-center gap-2 border-1 border-gray-200 border-round-lg px-3 credit-card-search">
                                <i className="pi pi-search text-gray-400" />

                                <input
                                    type="text"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    placeholder="Search bank..."
                                    aria-label="Search credit card banks"
                                    className="w-full border-none outline-none bg-transparent text-sm text-gray-700"
                                    style={{ minWidth: 0 }}
                                />

                                {searchTerm && (
                                    <button
                                        type="button"
                                        onClick={() => setSearchTerm('')}
                                        className="flex align-items-center justify-content-center border-none bg-transparent text-gray-400 cursor-pointer p-0"
                                        aria-label="Clear search"
                                    >
                                        <i className="pi pi-times" />
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Credit Card Grid */}
                        {filteredCards.length > 0 ? (
                            <div className="grid mt-3">
                                {filteredCards.map((card, index) => (
                                    <div
                                        className="col-12 sm:col-6 xl:col-3"
                                        key={card.name}
                                    >
                                        <button
                                            type="button"
                                            onClick={() => handleBankClick(card.name)}
                                            className="bank-card"
                                        >
                                            <BankLogo
                                                bank={card}
                                                priority={index < 8}
                                            />

                                            <span className="bank-card-name">
                                                {card.name}
                                            </span>
                                        </button>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div
                                className="flex flex-column align-items-center justify-content-center text-center"
                                style={{ minHeight: '220px', padding: '24px' }}
                            >
                                <i className="pi pi-search text-3xl text-gray-400 mb-3" />

                                <h3 className="text-base font-semibold text-gray-800 m-0">
                                    No banks found
                                </h3>

                                <p className="text-sm text-gray-500 mt-2 mb-3">
                                    No credit card banks match "{searchTerm}".
                                </p>

                                <button
                                    type="button"
                                    onClick={() => setSearchTerm('')}
                                    className="border-none border-round-lg bg-blue-500 text-white px-3 py-2 cursor-pointer text-sm"
                                >
                                    Clear Search
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

export default CreditCards;
