
import React, { useState } from 'react';

const Payout = () => {
    const [mobileNumber, setMobileNumber] = useState('');
    const [amount, setAmount] = useState('');

    const isValidMobile = /^[6-9]\d{9}$/.test(mobileNumber);

    const handleClear = () => {
        setMobileNumber('');
        setAmount('');
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!isValidMobile) {
            alert('Please enter a valid 10-digit mobile number.');
            return;
        }

        if (!amount || Number(amount) <= 0) {
            alert('Please enter a valid transfer amount.');
            return;
        }

        console.log({
            mobileNumber,
            amount: Number(amount)
        });

        alert('Payout API integration is pending.');
    };

    return (
        <div
            className="w-full min-h-screen"
            style={{
                backgroundColor: '#F8FAFC',
                padding: '20px',
                boxSizing: 'border-box'
            }}
        >
            {/* Page Heading */}
            <h2
                className="m-0 mb-4 font-semibold"
                style={{
                    fontSize: '20px',
                    color: '#172B45',
                    letterSpacing: '-0.3px'
                }}
            >
                Direct Merchant Payout
            </h2>

            {/* Payout Card */}
            <div
                className="w-full"
                style={{
                    maxWidth: '702px',
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E2E8F0',
                    borderRadius: '13px',
                    padding: '28px',
                    boxSizing: 'border-box'
                }}
            >
                {/* Card Header */}
                <div
                    className="flex align-items-center gap-3"
                    style={{
                        paddingBottom: '17px',
                        borderBottom: '1px solid #F1F4F8'
                    }}
                >
                    <div
                        className="flex align-items-center justify-content-center border-round-xl"
                        style={{
                            width: '36px',
                            height: '36px',
                            backgroundColor: '#EFF6FF',
                            color: '#2563EB',
                            flexShrink: 0
                        }}
                    >
                        <i
                            className="pi pi-clone"
                            style={{ fontSize: '16px' }}
                        />
                    </div>

                    <h3
                        className="m-0 font-medium"
                        style={{
                            fontSize: '14px',
                            color: '#172B45'
                        }}
                    >
                        Initiate Instant Payout
                    </h3>
                </div>

                <form onSubmit={handleSubmit}>

                    {/* Mobile Number */}
                    <div className="mt-4">
                        <label
                            htmlFor="mobileNumber"
                            className="block mb-2"
                            style={{
                                fontSize: '12px',
                                color: '#52647D',
                                fontWeight: 500
                            }}
                        >
                            Mobile Number <span style={{ color: '#EF4444' }}>*</span>
                        </label>

                        <div
                            className="flex align-items-center w-full overflow-hidden"
                            style={{
                                height: '42px',
                                border: '1px solid #D7E0EC',
                                borderRadius: '10px',
                                backgroundColor: '#FFFFFF'
                            }}
                        >
                            <input
                                id="mobileNumber"
                                type="tel"
                                inputMode="numeric"
                                maxLength={10}
                                placeholder="Enter mobile number"
                                value={mobileNumber}
                                onChange={(e) =>
                                    setMobileNumber(
                                        e.target.value.replace(/\D/g, '').slice(0, 10)
                                    )
                                }
                                required
                                className="flex-1 w-full border-none outline-none"
                                style={{
                                    height: '100%',
                                    padding: '0 12px',
                                    fontSize: '13px',
                                    color: '#263449',
                                    minWidth: 0
                                }}
                            />

                            <div
                                className="flex align-items-center justify-content-center px-3"
                                style={{
                                    color: isValidMobile ? '#10B981' : '#94A3B8'
                                }}
                            >
                                {isValidMobile && (
                                    <i
                                        className="pi pi-check"
                                        style={{ fontSize: '13px' }}
                                    />
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Transfer Amount */}
                    <div className="mt-4">
                        <label
                            htmlFor="amount"
                            className="block mb-2"
                            style={{
                                fontSize: '12px',
                                color: '#52647D',
                                fontWeight: 500
                            }}
                        >
                            Transfer Amount <span style={{ color: '#EF4444' }}>*</span>
                        </label>

                        <div
                            className="flex align-items-center w-full overflow-hidden"
                            style={{
                                height: '44px',
                                border: '1px solid #D7E0EC',
                                borderRadius: '10px',
                                backgroundColor: '#FFFFFF',
                                padding: '0 12px'
                            }}
                        >
                            <span
                                style={{
                                    fontSize: '14px',
                                    color: '#64748B',
                                    marginRight: '10px'
                                }}
                            >
                                ₹
                            </span>

                            <input
                                id="amount"
                                type="number"
                                min="1"
                                step="0.01"
                                placeholder="Enter amount"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                required
                                className="flex-1 w-full border-none outline-none"
                                style={{
                                    height: '100%',
                                    fontSize: '14px',
                                    fontWeight: 600,
                                    color: '#263449',
                                    minWidth: 0
                                }}
                            />
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div
                        className="flex gap-3 mt-4 pt-3"
                        style={{
                            borderTop: '1px solid #F1F4F8'
                        }}
                    >
                        <button
                            type="button"
                            onClick={handleClear}
                            className="flex-1 flex align-items-center justify-content-center border-round-lg cursor-pointer font-medium"
                            style={{
                                height: '38px',
                                backgroundColor: '#FFFFFF',
                                border: '1px solid #D7E0EC',
                                color: '#263449',
                                fontSize: '13px'
                            }}
                        >
                            Clear Form
                        </button>

                        <button
                            type="submit"
                            className="flex-1 flex align-items-center justify-content-center gap-2 border-round-lg cursor-pointer font-semibold text-white"
                            style={{
                                height: '38px',
                                backgroundColor: '#2860E9',
                                border: '1px solid #2860E9',
                                fontSize: '13px',
                                boxShadow: '0 2px 4px rgba(37,99,235,0.15)'
                            }}
                        >
                            Submit Payout
                            <i
                                className="pi pi-arrow-right"
                                style={{ fontSize: '12px' }}
                            />
                        </button>
                    </div>

                </form>
            </div>

            {/* Responsive Styling */}
            <style>{`
                @media (max-width: 576px) {
                    .payout-page {
                        padding: 12px;
                    }
                }

                @media (max-width: 480px) {
                    .payout-page {
                        padding: 12px !important;
                    }
                }

                @media (max-width: 360px) {
                    .payout-page button {
                        font-size: 11px !important;
                    }
                }
            `}</style>
        </div>
    );
};

export default Payout;
