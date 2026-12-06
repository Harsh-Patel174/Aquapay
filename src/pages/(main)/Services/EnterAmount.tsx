
import React, { useState } from 'react';

const quickSelectOptions = [
    { label: '+₹500', value: 500 },
    { label: '+₹1,000', value: 1000 },
    { label: '+₹2,000', value: 2000 },
    { label: '+₹5,000', value: 5000 },
    { label: '+₹10,000', value: 10000 }
];

const EnterAmount: React.FC = () => {
    const [amount, setAmount] = useState('1000');
    const [error, setError] = useState('');

    const numericAmount = Number(amount) || 0;
    const processingFee = 0;
    const totalPayable = numericAmount + processingFee;

    const formatAmount = (value: number) =>
        value.toLocaleString('en-IN', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });

    const numberToWords = (value: number): string => {
        if (!Number.isFinite(value) || value < 0 || value > 10000000) {
            return '';
        }

        if (value === 0) return 'Zero Rupees';

        const ones = [
            '', 'One', 'Two', 'Three', 'Four', 'Five',
            'Six', 'Seven', 'Eight', 'Nine', 'Ten',
            'Eleven', 'Twelve', 'Thirteen', 'Fourteen',
            'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen',
            'Nineteen'
        ];

        const tens = [
            '', '', 'Twenty', 'Thirty', 'Forty',
            'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'
        ];

        const convertBelowThousand = (num: number): string => {
            let result = '';

            if (num >= 100) {
                result += ones[Math.floor(num / 100)] + ' Hundred ';
                num %= 100;
            }

            if (num >= 20) {
                result += tens[Math.floor(num / 10)] + ' ';
                num %= 10;
            }

            if (num > 0) {
                result += ones[num] + ' ';
            }

            return result.trim();
        };

        const convertIndianNumber = (num: number): string => {
            if (num === 0) return '';

            if (num >= 10000000) {
                return (
                    convertIndianNumber(Math.floor(num / 10000000)) +
                    ' Crore ' +
                    convertIndianNumber(num % 10000000)
                ).trim();
            }

            if (num >= 100000) {
                return (
                    convertBelowThousand(Math.floor(num / 100000)) +
                    ' Lakh ' +
                    convertIndianNumber(num % 100000)
                ).trim();
            }

            if (num >= 1000) {
                return (
                    convertBelowThousand(Math.floor(num / 1000)) +
                    ' Thousand ' +
                    convertIndianNumber(num % 1000)
                ).trim();
            }

            return convertBelowThousand(num);
        };

        return `${convertIndianNumber(Math.floor(value))} Rupees`;
    };

    const handleAmountChange = (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        const value = event.target.value;

        if (/^\d*\.?\d{0,2}$/.test(value)) {
            setAmount(value);
            setError('');
        }
    };

    const handleQuickSelect = (value: number) => {
        setAmount(String(value));
        setError('');
    };

    const handleProceed = () => {
        if (!amount || numericAmount < 100 || numericAmount > 1000000) {
            setError('Please enter an amount between ₹100 and ₹10,00,000.');
            return;
        }

        setError('');

        // Add your payment API or navigation here.
        console.log('Proceeding with payment:', {
            amount: numericAmount,
            processingFee,
            totalPayable
        });
    };

    return (
        <div className="enter-amount-page">
            <style>{`
                .enter-amount-page {
                    width: 100%;
                    min-height: calc(100vh - 70px);
                    padding: 32px 20px 40px;
                    background: #F7F9FC;
                    box-sizing: border-box;
                    color: #1E293B;
                    overflow-x: hidden;
                }

                .amount-page-title {
                    margin: 0 0 24px;
                    text-align: center;
                    font-size: 30px;
                    line-height: 1.3;
                    font-weight: 700;
                    color: #263448;
                    overflow-wrap: anywhere;
                }

                .amount-card {
                    width: 100%;
                    max-width: 530px;
                    margin: 0 auto;
                    padding: 26px 26px 24px;
                    background: #FFFFFF;
                    border: 1px solid #F1F5F9;
                    border-radius: 16px;
                    box-shadow: 0 10px 30px rgba(15, 23, 42, 0.05);
                    box-sizing: border-box;
                }

                .quick-select-row {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    margin-top: 18px;
                    flex-wrap: wrap;
                }

                .quick-select-label {
                    font-size: 13.5px;
                    font-weight: 600;
                    color: #475569;
                    white-space: nowrap;
                    user-select: none;
                }

                .quick-select-options {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    flex-wrap: wrap;
                }

                .quick-select-btn {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    height: 36px;
                    padding: 0 13px;
                    background: #F1F5F9;
                    border: 1px solid #E2E8F0;
                    border-radius: 9px;
                    color: #1E293B;
                    font-size: 13.5px;
                    font-weight: 600;
                    font-family: inherit;
                    cursor: pointer;
                    transition: all 0.15s cubic-bezier(0.4, 0, 0.2, 1);
                    user-select: none;
                    white-space: nowrap;
                }

                .quick-select-btn:hover {
                    background: #E2E8F0;
                    border-color: #CBD5E1;
                    color: #0F172A;
                }

                .quick-select-btn.active {
                    background: #EFF6FF !important;
                    border-color: #3B82F6 !important;
                    color: #2563EB !important;
                    font-weight: 700 !important;
                }

                .amount-label {
                    display: block;
                    margin-bottom: 10px;
                    font-size: 12px;
                    font-weight: 700;
                    letter-spacing: 0.35px;
                    color: #64748B;
                }

                .amount-input-box {
                    width: 100%;
                    padding: 14px;
                    background: #F9FAFC;
                    border: 1px solid #EDF0F5;
                    border-radius: 15px;
                    box-shadow: inset 0 1px 4px rgba(15, 23, 42, 0.04);
                    box-sizing: border-box;
                }

                .amount-input-row {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    width: 100%;
                    min-width: 0;
                }

                .amount-rupee {
                    flex-shrink: 0;
                    font-size: 28px;
                    font-weight: 500;
                    color: #94A3B8;
                }

                .amount-input {
                    width: 100%;
                    min-width: 0;
                    padding: 0;
                    border: none;
                    outline: none;
                    background: transparent;
                    color: #1E293B;
                    font-size: 28px;
                    font-weight: 700;
                    font-family: inherit;
                }

                .amount-input::placeholder {
                    color: #CBD5E1;
                    font-size: 17px;
                    font-weight: 400;
                }

                .amount-currency {
                    flex-shrink: 0;
                    font-size: 12px;
                    font-weight: 600;
                    color: #94A3B8;
                }

                .amount-helper-row {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    gap: 12px;
                    margin-top: 15px;
                    width: 100%;
                }

                .amount-limit {
                    display: flex;
                    align-items: flex-start;
                    gap: 6px;
                    min-width: 0;
                    font-size: 11px;
                    line-height: 1.5;
                    color: #94A3B8;
                }

                .amount-limit i {
                    flex-shrink: 0;
                    margin-top: 2px;
                }

                .amount-words {
                    max-width: 48%;
                    text-align: right;
                    font-size: 11px;
                    line-height: 1.5;
                    font-style: italic;
                    font-weight: 600;
                    color: #64748B;
                    overflow-wrap: anywhere;
                }

                .amount-summary {
                    display: flex;
                    flex-direction: column;
                    gap: 15px;
                    width: 100%;
                    margin-top: 22px;
                    padding: 18px 14px;
                    background: #F8FAFC;
                    border-radius: 14px;
                    box-sizing: border-box;
                }

                .amount-summary-row {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 10px;
                    font-size: 13px;
                }

                .amount-summary-label {
                    color: #64748B;
                    min-width: 0;
                }

                .amount-summary-value {
                    color: #334155;
                    font-weight: 600;
                    text-align: right;
                    white-space: nowrap;
                }

                .amount-total-label {
                    font-weight: 600;
                    color: #475569;
                }

                .amount-total-value {
                    color: #168BC0;
                    font-size: 19px;
                    font-weight: 700;
                    white-space: nowrap;
                }

                .amount-proceed {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 9px;
                    width: 100%;
                    min-height: 52px;
                    margin-top: 22px;
                    padding: 10px 16px;
                    border: none;
                    border-radius: 12px;
                    background: #078EC4;
                    color: #FFFFFF;
                    font-family: inherit;
                    font-size: 15px;
                    font-weight: 700;
                    cursor: pointer;
                    transition: transform 0.2s, box-shadow 0.2s;
                    box-sizing: border-box;
                }

                .amount-proceed:hover {
                    transform: translateY(-1px);
                    box-shadow: 0 7px 16px rgba(14, 137, 207, 0.28);
                }

                .amount-proceed:active {
                    transform: translateY(0);
                }

                .amount-error {
                    margin: 10px 0 0;
                    color: #DC2626;
                    font-size: 12px;
                    line-height: 1.5;
                }

                /* Tablet */
                @media (max-width: 768px) {
                    .enter-amount-page {
                        padding: 28px 18px 35px;
                    }

                    .amount-page-title {
                        font-size: 27px;
                        margin-bottom: 22px;
                    }

                    .amount-card {
                        max-width: 440px;
                    }
                }

                /* Mobile */
                @media (max-width: 480px) {
                    .enter-amount-page {
                        min-height: calc(100vh - 70px);
                        padding: 24px 14px 30px;
                    }

                    .amount-page-title {
                        font-size: clamp(22px, 6vw, 27px);
                        line-height: 1.3;
                        margin-bottom: 20px;
                        padding: 0 4px;
                    }

                    .amount-card {
                        width: 100%;
                        max-width: 100%;
                        padding: 20px 16px;
                        border-radius: 15px;
                    }

                    .amount-label {
                        font-size: 11px;
                    }

                    .amount-input-box {
                        padding: 13px 11px;
                        border-radius: 13px;
                    }

                    .quick-select-row {
                        flex-direction: column;
                        align-items: flex-start;
                        gap: 8px;
                        margin-top: 14px;
                    }

                    .quick-select-options {
                        width: 100%;
                        gap: 6px;
                    }

                    .quick-select-btn {
                        flex: 1 1 calc(33.333% - 6px);
                        min-width: 75px;
                        height: 34px;
                        padding: 0 8px;
                        font-size: 12px;
                    }

                    .amount-rupee {
                        font-size: 25px;
                    }

                    .amount-input {
                        font-size: 25px;
                    }

                    .amount-input::placeholder {
                        font-size: 15px;
                    }

                    .amount-currency {
                        font-size: 10px;
                    }

                    .amount-helper-row {
                        align-items: flex-start;
                        gap: 8px;
                        margin-top: 12px;
                    }

                    .amount-limit {
                        flex: 1;
                        font-size: 10px;
                    }

                    .amount-words {
                        flex: 0 1 45%;
                        max-width: 45%;
                        font-size: 10px;
                    }

                    .amount-summary {
                        gap: 14px;
                        margin-top: 18px;
                        padding: 16px 12px;
                        border-radius: 12px;
                    }

                    .amount-summary-row {
                        font-size: 11px;
                        gap: 8px;
                    }

                    .amount-summary-label {
                        line-height: 1.4;
                    }

                    .amount-summary-value {
                        font-size: 11px;
                    }

                    .amount-total-label {
                        font-size: 11px;
                    }

                    .amount-total-value {
                        font-size: 16px;
                    }

                    .amount-proceed {
                        min-height: 49px;
                        margin-top: 19px;
                        font-size: 14px;
                        border-radius: 11px;
                    }
                }

                /* Very small mobile screens */
                @media (max-width: 360px) {
                    .enter-amount-page {
                        padding: 20px 10px 25px;
                    }

                    .amount-page-title {
                        font-size: 22px;
                    }

                    .amount-card {
                        padding: 18px 12px;
                    }

                    .amount-input {
                        font-size: 22px;
                    }

                    .amount-rupee {
                        font-size: 22px;
                    }

                    .amount-helper-row {
                        flex-direction: column;
                        align-items: flex-start;
                    }

                    .amount-words {
                        max-width: 100%;
                        width: 100%;
                        text-align: left;
                    }

                    .amount-total-value {
                        font-size: 14px;
                    }
                }
            `}</style>

            {/* Page Heading */}
            <h1 className="amount-page-title">
                Add Money to Wallet
            </h1>

            {/* Amount Card */}
            <div className="amount-card">

                {/* Amount Input */}
                <label htmlFor="wallet-amount" className="amount-label">
                    ENTER AMOUNT
                </label>

                <div className="amount-input-box">
                    <div className="amount-input-row">
                        <span className="amount-rupee">₹</span>

                        <input
                            id="wallet-amount"
                            className="amount-input"
                            type="text"
                            inputMode="decimal"
                            value={amount}
                            onChange={handleAmountChange}
                            aria-label="Enter wallet amount in rupees"
                            placeholder="Enter amount"
                        />

                        <span className="amount-currency">INR</span>
                    </div>

                    {/* Amount Helper */}
                    <div className="amount-helper-row">
                        <span className="amount-limit">
                            <i className="pi pi-info-circle"></i>
                            <span>
                                Min ₹100 - Max ₹10,00,000 per transaction
                            </span>
                        </span>

                        <span className="amount-words">
                            {numericAmount > 0 && numericAmount <= 10000000
                                ? numberToWords(numericAmount)
                                : ''}
                        </span>
                    </div>
                </div>

                {/* Quick Select Row */}
                <div className="quick-select-row">
                    <span className="quick-select-label">Quick Select:</span>
                    <div className="quick-select-options">
                        {quickSelectOptions.map((opt) => {
                            const isSelected = numericAmount === opt.value;
                            return (
                                <button
                                    key={opt.value}
                                    type="button"
                                    className={`quick-select-btn ${isSelected ? 'active' : ''}`}
                                    onClick={() => handleQuickSelect(opt.value)}
                                >
                                    {opt.label}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Payment Summary */}
                <div className="amount-summary">
                    <div className="amount-summary-row">
                        <span className="amount-summary-label">
                            Requested Amount
                        </span>

                        <span className="amount-summary-value">
                            ₹ {formatAmount(numericAmount)}
                        </span>
                    </div>

                    <div className="amount-summary-row">
                        <span className="amount-summary-label">
                            Gateway Processing Fee{' '}
                            <i
                                className="pi pi-info-circle"
                                style={{ fontSize: '10px' }}
                            />
                        </span>

                        <span className="amount-summary-value">
                            ₹ {formatAmount(processingFee)}
                        </span>
                    </div>

                    <div className="amount-summary-row">
                        <span className="amount-total-label">
                            Estimated Total Payable
                        </span>

                        <span className="amount-total-value">
                            ₹ {formatAmount(totalPayable)}
                        </span>
                    </div>
                </div>

                {/* Proceed Button */}
                <button
                    type="button"
                    className="amount-proceed"
                    onClick={handleProceed}
                >
                    Proceed to Pay
                    <i className="pi pi-arrow-right"></i>
                </button>

                {/* Validation Error */}
                {error && (
                    <p role="alert" className="amount-error">
                        {error}
                    </p>
                )}
            </div>
        </div>
    );
};

export default EnterAmount;
