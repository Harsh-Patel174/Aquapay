
import React from 'react';
import { useNavigate } from 'react-router-dom';

const settlementStructures = [
    {
        name: 'Diamond 3',
        subtitle: '',
        rates: [
            { name: 'RUPAY', fee: '1.62%' },
            { name: 'MASTERCARD', fee: '1.62%' },
            { name: 'UPI', fee: '1.62%' },
            { name: 'VISA', fee: '1.62%' },
            { name: 'CORPORATE', fee: '2.30%' }
        ]
    },
    {
        name: 'Silver 5',
        subtitle: '(T+1 Settlement)',
        rates: [
            { name: 'UPI', fee: '1.60%' },
            { name: 'VISA', fee: '1.60%' },
            { name: 'RUPAY', fee: '1.60%' },
            { name: 'MASTERCARD', fee: '1.60%' }
        ]
    }
];

const PaymentChannel = () => {
    const navigate = useNavigate();

    const handleSelect = (structure: typeof settlementStructures[number]) => {
        navigate('/EnterAmount', {
            state: {
                settlementStructure: structure.name,
                rates: structure.rates
            }
        });
    };

    return (
        <>
            <style>{`
                .payment-channel {
                    width: 100%;
                    box-sizing: border-box;
                    padding: 28px 24px;
                    background: #F7F9FC;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                }

                .payment-channel-container {
                    width: 100%;
                    max-width: 960px;
                    margin: 0 auto;
                }

                .payment-heading {
                    text-align: center;
                    margin-bottom: 30px;
                }

                .payment-heading h1 {
                    margin: 0;
                    color: #111827;
                    font-size: 21px;
                    font-weight: 600;
                }

                .payment-heading p {
                    margin: 8px 0 0;
                    color: #64748b;
                    font-size: 13px;
                }

                .settlement-cards {
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 20px;
                    width: 100%;
                    align-items: stretch;
                }

                .settlement-card {
                    min-width: 0;
                    box-sizing: border-box;
                    display: flex;
                    flex-direction: column;
                    padding: 24px 28px;
                    background: #ffffff;
                    border: 1px solid #E1E7EF;
                    border-radius: 16px;
                    box-shadow: 0 2px 6px rgba(15, 23, 42, 0.035);
                }

                .settlement-card-header {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    min-height: 48px;
                    padding-bottom: 16px;
                    border-bottom: 1px solid #EDF0F4;
                    text-align: center;
                }

                .settlement-card-header h2 {
                    margin: 0;
                    color: #111827;
                    font-size: 18px;
                    font-weight: 600;
                }

                .settlement-subtitle {
                    margin-left: 4px;
                    color: #64748b;
                    font-size: 13px;
                    font-weight: 400;
                }

                .settlement-rates {
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                    padding-top: 18px;
                }

                .settlement-rate {
                    width: 100%;
                    height: 44px;
                    flex-shrink: 0;
                    box-sizing: border-box;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 0 14px;
                    background: #F6F6F6;
                    border-radius: 8px;
                }

                .settlement-rate-name {
                    color: #111827;
                    font-size: 14px;
                    font-weight: 500;
                }

                .settlement-rate-fee {
                    color: #2674ED;
                    font-size: 16px;
                    font-weight: 600;
                }

                .payment-select-button {
                    width: 100%;
                    height: 44px;
                    flex-shrink: 0;
                    margin-top: 12px;
                    border: none;
                    border-radius: 8px;
                    background: #2076EB;
                    color: #ffffff;
                    font-size: 14px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: background 0.2s ease;
                }

                .payment-select-button:hover {
                    background: #155FC4;
                }

                .settlement-footer {
                    margin: 14px 0 0;
                    color: #94A3B8;
                    font-size: 11px;
                    text-align: center;
                }

                @media (max-width: 650px) {
                    .payment-channel {
                        padding: 24px 16px;
                    }

                    .settlement-cards {
                        grid-template-columns: 1fr;
                        gap: 16px;
                    }

                    .settlement-card {
                        padding: 22px 20px;
                    }
                }

                @media (max-width: 400px) {
                    .payment-heading h1 {
                        font-size: 18px;
                    }

                    .payment-heading p {
                        font-size: 12px;
                    }

                    .settlement-card-header h2 {
                        font-size: 16px;
                    }
                }
            `}</style>

            <div className="payment-channel">
                <div className="payment-channel-container">

                    <div className="payment-heading">
                        <h1>Select Settlement Structure</h1>
                        <p>
                            Review applicable payment instrument MDR rates for your merchant account
                        </p>
                    </div>

                    <div className="settlement-cards">
                        {settlementStructures.map((structure) => (
                            <div className="settlement-card" key={structure.name}>

                                <div className="settlement-card-header">
                                    <h2>
                                        {structure.name}
                                        {structure.subtitle && (
                                            <span className="settlement-subtitle">
                                                {structure.subtitle}
                                            </span>
                                        )}
                                    </h2>
                                </div>

                                <div className="settlement-rates">
                                    {structure.rates.map((rate) => (
                                        <div className="settlement-rate" key={rate.name}>
                                            <span className="settlement-rate-name">
                                                {rate.name}
                                            </span>
                                            <span className="settlement-rate-fee">
                                                {rate.fee}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                <button
                                    type="button"
                                    className="payment-select-button"
                                    onClick={() => handleSelect(structure)}
                                >
                                    Select
                                </button>

                            </div>
                        ))}
                    </div>

                    <p className="settlement-footer">
                        Taxes and standard statutory surcharges apply on settlement cycles.
                    </p>

                </div>
            </div>
        </>
    );
};

export default PaymentChannel;
