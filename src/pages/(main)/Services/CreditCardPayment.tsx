
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const CreditCardPayment = () => {
    const { bankName } = useParams();
    const navigate = useNavigate();

    const [mobileNumber, setMobileNumber] = useState('');
    const [lastFourDigits, setLastFourDigits] = useState('');

    const [billFetched, setBillFetched] = useState(false);
    const [panCard, setPanCard] = useState('');
    const [paymentAmount, setPaymentAmount] = useState('41841.05');

    // Demo bill details
    const [billDetails, setBillDetails] = useState({
        customerName: 'Cardholder',
        mobileNumber: '',
        lastFourDigits: '',
        billDate: '2026-09-22',
        dueDate: '2026-10-12',
        totalAmount: '41,841.05'
    });

    const handleClear = () => {
        setMobileNumber('');
        setLastFourDigits('');
        setPanCard('');
        setPaymentAmount('41841.05');
        setBillFetched(false);
    };

    // Fetch Bill
    const handleFetchBill = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!mobileNumber.trim() || !lastFourDigits.trim()) {
            alert('Please fill in all required fields.');
            return;
        }

        if (!/^[6-9]\d{9}$/.test(mobileNumber)) {
            alert('Please enter a valid 10-digit mobile number.');
            return;
        }

        if (!/^\d{4}$/.test(lastFourDigits)) {
            alert('Please enter exactly 4 digits.');
            return;
        }

        // Connect your BBPS Fetch Bill API here.
        console.log({
            creditCard: bankName,
            mobileNumber,
            lastFourDigits
        });

        // Display fetched bill details
        setBillDetails({
            customerName: 'Cardholder',
            mobileNumber: mobileNumber,
            lastFourDigits: lastFourDigits,
            billDate: '2026-09-22',
            dueDate: '2026-10-12',
            totalAmount: '41,841.05'
        });

        setPaymentAmount('41841.05');
        setBillFetched(true);
    };

    // Payment Handler
    const handlePayment = () => {
        if (!panCard.trim()) {
            alert('Please enter your PAN card number.');
            return;
        }

        if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(panCard.toUpperCase())) {
            alert('Please enter a valid PAN card number.');
            return;
        }

        if (!paymentAmount || Number(paymentAmount) <= 0) {
            alert('Please enter a valid payment amount.');
            return;
        }

        // Connect your payment API here.
        console.log({
            bankName,
            panCard: panCard.toUpperCase(),
            paymentAmount
        });

        alert('Payment API integration is pending.');
    };

    const inputStyle: React.CSSProperties = {
        width: '100%',
        height: '38px',
        border: '1px solid #D7E0EC',
        borderRadius: '5px',
        padding: '0 10px',
        fontSize: '12px',
        color: '#263449',
        backgroundColor: '#FFFFFF',
        outline: 'none',
        boxSizing: 'border-box'
    };

    const labelStyle: React.CSSProperties = {
        display: 'block',
        fontSize: '11px',
        fontWeight: 500,
        color: '#52647D',
        marginBottom: '6px'
    };

    const detailLabelStyle: React.CSSProperties = {
        fontSize: '11px',
        color: '#71839C',
        marginBottom: '2px'
    };

    const detailValueStyle: React.CSSProperties = {
        fontSize: '12px',
        fontWeight: 500,
        color: '#263449'
    };

    return (
        <div
            className="credit-payment-page w-full min-h-screen"
            style={{
                backgroundColor: '#F8FAFC',
                padding: '20px',
                boxSizing: 'border-box'
            }}
        >
            {/* Go Back */}
            <div style={{ marginBottom: '12px' }}>
                <button
                    type="button"
                    onClick={() => navigate('/Creditcards')}
                    className="flex align-items-center gap-2 border-none bg-transparent cursor-pointer"
                    style={{
                        color: '#1877F2',
                        fontSize: '13px',
                        padding: '5px 0'
                    }}
                >
                    <i className="pi pi-arrow-left" />
                    Go Back
                </button>
            </div>

            {/* Main Grid */}
            <div className="credit-payment-grid">

                {/* LEFT: CREDIT CARD PAYMENT */}
                <div className="payment-panel">

                    <div className="panel-header">
                        <h2>Credit Card Payment</h2>
                    </div>

                    <form onSubmit={handleFetchBill}>

                        <div className="form-fields">

                            {/* Credit Card */}
                            <div>
                                <label htmlFor="creditCard" style={labelStyle}>
                                    Credit Card <span className="required">*</span>
                                </label>

                                <input
                                    id="creditCard"
                                    type="text"
                                    value={bankName || ''}
                                    readOnly
                                    style={{
                                        ...inputStyle,
                                        cursor: 'not-allowed'
                                    }}
                                />
                            </div>

                            {/* Mobile Number */}
                            <div>
                                <label htmlFor="mobileNumber" style={labelStyle}>
                                    Mobile Number <span className="required">*</span>
                                </label>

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
                                    style={inputStyle}
                                />
                            </div>

                            {/* Last Four Digits */}
                            <div>
                                <label htmlFor="lastFourDigits" style={labelStyle}>
                                    Card Last 4 Digits <span className="required">*</span>
                                </label>

                                <input
                                    id="lastFourDigits"
                                    type="text"
                                    inputMode="numeric"
                                    maxLength={4}
                                    placeholder="XXXX"
                                    value={lastFourDigits}
                                    onChange={(e) =>
                                        setLastFourDigits(
                                            e.target.value.replace(/\D/g, '').slice(0, 4)
                                        )
                                    }
                                    required
                                    style={inputStyle}
                                />
                            </div>

                        </div>

                        {/* Buttons */}
                        <div className="flex gap-2 mt-3">

                            <button
                                type="button"
                                onClick={handleClear}
                                className="border-round-sm cursor-pointer"
                                style={{
                                    height: '36px',
                                    minWidth: '55px',
                                    padding: '0 15px',
                                    backgroundColor: '#FFFFFF',
                                    border: '1px solid #D7E0EC',
                                    color: '#52647D',
                                    fontSize: '11px'
                                }}
                            >
                                Clear
                            </button>

                            <button
                                type="submit"
                                className="border-none border-round-sm cursor-pointer text-white font-semibold"
                                style={{
                                    height: '36px',
                                    padding: '0 18px',
                                    backgroundColor: '#2860E9',
                                    fontSize: '11px'
                                }}
                            >
                                Fetch Bill
                                <i className="pi pi-arrow-right ml-2" />
                            </button>

                        </div>

                    </form>
                </div>

                {/* RIGHT: CREDIT CARD DETAILS */}
                {billFetched && (
                    <div className="payment-panel bill-details-panel">

                        <div className="panel-header">
                            <h2>Credit Card Details</h2>
                        </div>

                        {/* Customer Details */}
                        <div className="details-grid">

                            <div>
                                <div style={detailLabelStyle}>Customer Name</div>
                                <div style={detailValueStyle}>
                                    {billDetails.customerName}
                                </div>
                            </div>

                            <div>
                                <div style={detailLabelStyle}>Mobile Number</div>
                                <div style={detailValueStyle}>
                                    {billDetails.mobileNumber}
                                </div>
                            </div>

                            <div>
                                <div style={detailLabelStyle}>Card Last 4 Digit</div>
                                <div style={detailValueStyle}>
                                    {billDetails.lastFourDigits}
                                </div>
                            </div>

                            <div>
                                <div style={detailLabelStyle}>Bill Date</div>
                                <div style={detailValueStyle}>
                                    {billDetails.billDate}
                                </div>
                            </div>

                            <div>
                                <div style={detailLabelStyle}>Due Date</div>
                                <div
                                    style={{
                                        ...detailValueStyle,
                                        color: '#EF4444'
                                    }}
                                >
                                    {billDetails.dueDate}
                                </div>
                            </div>

                            <div>
                                <div style={detailLabelStyle}>Total Amount</div>
                                <div style={detailValueStyle}>
                                    ₹ {billDetails.totalAmount}
                                </div>
                            </div>

                        </div>

                        {/* PAN Card */}
                        <div className="mt-3">
                            <label htmlFor="panCard" style={labelStyle}>
                                PAN Card <span className="required">*</span>
                            </label>

                            <input
                                id="panCard"
                                type="text"
                                maxLength={10}
                                placeholder="Enter PAN CARD NUMBER"
                                value={panCard}
                                onChange={(e) =>
                                    setPanCard(e.target.value.toUpperCase())
                                }
                                style={inputStyle}
                            />
                        </div>

                        {/* Payment Amount */}
                        <div className="flex align-items-center gap-2 mt-3">

                            <input
                                type="number"
                                min="1"
                                step="0.01"
                                value={paymentAmount}
                                onChange={(e) => setPaymentAmount(e.target.value)}
                                style={{
                                    ...inputStyle,
                                    flex: 1,
                                    minWidth: 0
                                }}
                                aria-label="Payment amount"
                            />

                            <button
                                type="button"
                                onClick={handlePayment}
                                className="border-none border-round-sm cursor-pointer text-white font-semibold"
                                style={{
                                    height: '38px',
                                    minWidth: '65px',
                                    backgroundColor: '#2860E9',
                                    fontSize: '11px'
                                }}
                            >
                                Pay
                            </button>

                        </div>

                        {/* Transaction Limit */}
                        <p
                            className="m-0 mt-4"
                            style={{
                                fontSize: '10px',
                                color: '#F43F5E'
                            }}
                        >
                            [ Transaction Limit ] | All Banks: Max ₹49,999
                        </p>

                    </div>
                )}

            </div>

            {/* Responsive CSS */}
            <style>{`
                .credit-payment-grid {
                    display: grid;
                    grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.2fr);
                    gap: 16px;
                    align-items: start;
                }

                .payment-panel {
                    min-width: 0;
                    background: #FFFFFF;
                    border: 1px solid #E2E8F0;
                    border-radius: 4px;
                    padding: 14px;
                    box-sizing: border-box;
                }

                .panel-header {
                    padding-bottom: 10px;
                    margin-bottom: 14px;
                    border-bottom: 1px solid #EDF1F5;
                }

                .panel-header h2 {
                    margin: 0;
                    font-size: 12px;
                    font-weight: 500;
                    color: #263449;
                }

                .form-fields {
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                }

                .details-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    column-gap: 20px;
                    row-gap: 10px;
                }

                .required {
                    color: #EF4444;
                }

                @media (max-width: 768px) {
                    .credit-payment-page {
                        padding: 12px !important;
                    }

                    .credit-payment-grid {
                        grid-template-columns: minmax(0, 1fr);
                        gap: 14px;
                    }

                    .payment-panel {
                        padding: 14px;
                    }

                    .details-grid {
                        column-gap: 12px;
                    }
                }

                @media (max-width: 380px) {
                    .details-grid {
                        grid-template-columns: 1fr 1fr;
                        column-gap: 8px;
                    }
                }
            `}</style>

        </div>
    );
};

export default CreditCardPayment;
