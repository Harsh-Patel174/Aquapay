import React, { useRef, useState } from 'react';
import qrcode from './../../../public/themes/lara-light-blue/assets/qrCode.png';

const UPI_ID = 'aqua9510qr@fbl';
const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = ['image/png', 'image/jpeg', 'application/pdf'];

const STEPS = [
    'Scan the QR code with any UPI app',
    'Pay the amount you want to add',
    'Enter the payment details here and upload the slip'
];

/* ---------- helpers ---------- */

const formatMobile = (digits: string) =>
    digits.length > 5 ? `${digits.slice(0, 5)} ${digits.slice(5)}` : digits;

const formatSize = (bytes: number) =>
    bytes < 1024 * 1024
        ? `${Math.max(1, Math.round(bytes / 1024))} KB`
        : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;

const styles = `
.rw-card {
    background: #fff;
    border: 1px solid #e5e7eb;
    border-radius: 16px;
    box-shadow: 0 1px 3px rgba(15, 23, 42, .04);
}
.rw-field {
    display: flex;
    align-items: center;
    gap: 10px;
    height: 48px;
    padding: 0 14px;
    background: #fff;
    border: 1px solid #e5e7eb;
    border-radius: 10px;
    box-sizing: border-box;
    transition: border-color .15s ease, box-shadow .15s ease;
}
.rw-field:hover { border-color: #cbd5e1; }
.rw-field:focus-within {
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, .15);
}
.rw-field--error,
.rw-field--error:hover { border-color: #ef4444; }
.rw-field--error:focus-within { box-shadow: 0 0 0 3px rgba(239, 68, 68, .15); }
.rw-field input {
    flex: 1;
    min-width: 0;
    border: none;
    outline: none;
    background: transparent;
    font-family: inherit;
    font-size: 15px;
    color: #111827;
}
.rw-field input::placeholder { color: #9ca3af; }
.rw-prefix {
    padding-right: 10px;
    border-right: 1px solid #e5e7eb;
    font-size: 14px;
    font-weight: 500;
    color: #6b7280;
}
.rw-drop {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 6px;
    width: 100%;
    min-height: 124px;
    padding: 16px;
    background: #fbfcfe;
    border: 1.5px dashed #cbd5e1;
    border-radius: 12px;
    cursor: pointer;
    font-family: inherit;
    transition: border-color .15s ease, background-color .15s ease;
}
.rw-drop:hover,
.rw-drop--active { border-color: #3b82f6; background: #f5f9ff; }
.rw-drop--error { border-color: #ef4444; }
.rw-drop:focus-visible,
.rw-btn:focus-visible,
.rw-ghost:focus-visible {
    outline: 3px solid rgba(59, 130, 246, .45);
    outline-offset: 2px;
}
.rw-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    width: 100%;
    min-height: 50px;
    border: none;
    border-radius: 12px;
    background: #2563eb;
    color: #fff;
    font-family: inherit;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    transition: background-color .15s ease;
}
.rw-btn:hover { background: #1d4ed8; }
.rw-ghost {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    padding: 8px 12px;
    background: #fff;
    border: 1px solid #e5e7eb;
    border-radius: 8px;
    font-family: inherit;
    font-size: 13px;
    font-weight: 500;
    color: #2563eb;
    cursor: pointer;
    transition: border-color .15s ease, background-color .15s ease;
}
.rw-ghost:hover { border-color: #93c5fd; background: #f5f9ff; }
.rw-ghost--done { color: #15803d; border-color: #bbf7d0; background: #f0fdf4; }
.rw-qr {
    position: relative;
    width: 280px;
    max-width: 100%;
    aspect-ratio: 1 / 1;
    padding: 18px;
    box-sizing: border-box;
}
.rw-qr::before, .rw-qr::after,
.rw-qr > i::before, .rw-qr > i::after {
    content: '';
    position: absolute;
    width: 26px;
    height: 26px;
    border: 3px solid #2563eb;
}
.rw-qr::before { top: 0; left: 0; border-right: 0; border-bottom: 0; border-top-left-radius: 10px; }
.rw-qr::after { top: 0; right: 0; border-left: 0; border-bottom: 0; border-top-right-radius: 10px; }
.rw-qr > i::before { bottom: 0; left: 0; border-right: 0; border-top: 0; border-bottom-left-radius: 10px; }
.rw-qr > i::after { bottom: 0; right: 0; border-left: 0; border-top: 0; border-bottom-right-radius: 10px; }
@media (min-width: 992px) {
    .rw-sticky { position: sticky; top: 16px; }
}
@media (prefers-reduced-motion: reduce) {
    .rw-field, .rw-drop, .rw-btn, .rw-ghost { transition: none; }
}
`;

/* ---------- small field wrapper ---------- */

interface FieldProps {
    id: string;
    label: string;
    error?: string;
    hint?: string;
    children: React.ReactNode;
}

const Field = ({ id, label, error, hint, children }: FieldProps) => (
    <div>
        <label
            htmlFor={id}
            className="block text-sm font-medium text-gray-800 mb-2"
        >
            {label}
        </label>
        {children}
        {error ? (
            <p
                id={`${id}-msg`}
                role="alert"
                className="flex align-items-center gap-1 text-sm mt-2 mb-0"
                style={{ color: '#dc2626' }}
            >
                <i className="pi pi-exclamation-circle text-xs" />
                {error}
            </p>
        ) : hint ? (
            <p id={`${id}-msg`} className="text-sm text-gray-500 mt-2 mb-0">
                {hint}
            </p>
        ) : null}
    </div>
);

/* ---------- component ---------- */

const RupayUPILoadWallet = () => {
    const [mobile, setMobile] = useState('');
    const [accountName, setAccountName] = useState('');
    const [amount, setAmount] = useState('');
    const [transactionId, setTransactionId] = useState('');
    const [paymentSlip, setPaymentSlip] = useState<File | null>(null);
    const [fileError, setFileError] = useState('');
    const [attempted, setAttempted] = useState(false);
    const [dragging, setDragging] = useState(false);
    const [copied, setCopied] = useState(false);

    const fileInputRef = useRef<HTMLInputElement>(null);

    const errors = {
        mobile: /^\d{10}$/.test(mobile) ? '' : 'Enter a 10-digit mobile number.',
        accountName: accountName.trim() ? '' : 'Enter the account name.',
        amount:
            Number(amount) > 0 ? '' : 'Enter an amount greater than ₹0.',
        transactionId: /^[A-Za-z0-9]{12,22}$/.test(transactionId.trim())
            ? ''
            : 'Enter the 12-digit UPI reference or UTR.',
        slip: paymentSlip ? '' : 'Upload your payment slip or screenshot.'
    };

    const show = (key: keyof typeof errors) =>
        attempted ? errors[key] : '';

    const handleFile = (file: File | null) => {
        if (!file) return;

        if (!ALLOWED_TYPES.includes(file.type)) {
            setFileError('Upload a PNG, JPG or PDF file.');
            return;
        }
        if (file.size > MAX_FILE_SIZE) {
            setFileError('File must be 5 MB or smaller.');
            return;
        }

        setFileError('');
        setPaymentSlip(file);
    };

    const removeFile = () => {
        setPaymentSlip(null);
        setFileError('');
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const copyUpiId = async () => {
        try {
            await navigator.clipboard.writeText(UPI_ID);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            /* clipboard unavailable – ignore */
        }
    };

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setAttempted(true);

        if (Object.values(errors).some(Boolean)) return;

        // TODO: connect backend to submit the request
        alert('Form UI is ready. Connect your backend to submit the request.');
    };

    const slipMessage = fileError || show('slip');

    return (
        <div
            className="grid"
            style={{
                backgroundColor: '#F7F9FC',
                minHeight: '100vh',
                padding: '8px'
            }}
        >
            <style>{styles}</style>

            {/* ---------- Pay with UPI ---------- */}
            <div className="col-12 lg:col-5">
                <div className="rw-card rw-sticky p-4">
                    <h2 className="text-lg font-semibold text-gray-900 mt-0 mb-1">
                        Pay with UPI
                    </h2>
                    <p className="text-sm text-gray-500 mt-0 mb-4">
                        Pay first, then submit your details.
                    </p>

                    <div className="flex justify-content-center mb-4">
                        <div className="rw-qr">
                            <i aria-hidden="true" />
                            <img
                                src={qrcode}
                                alt="Merchant UPI QR code"
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'contain'
                                }}
                            />
                        </div>
                    </div>

                    {/* VPA */}
                    <div
                        className="flex align-items-center justify-content-between gap-3 border-round-lg p-3"
                        style={{
                            backgroundColor: '#F8FAFC',
                            border: '1px solid #eef2f7'
                        }}
                    >
                        <div style={{ minWidth: 0 }}>
                            <p className="text-xs text-gray-500 m-0 mb-1">
                                Federal Bank merchant VPA
                            </p>
                            <p
                                className="text-base font-semibold text-gray-900 m-0"
                                style={{ overflowWrap: 'anywhere' }}
                            >
                                {UPI_ID}
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={copyUpiId}
                            className={`rw-ghost${copied ? ' rw-ghost--done' : ''}`}
                            aria-live="polite"
                        >
                            <i className={`pi ${copied ? 'pi-check' : 'pi-copy'}`} />
                            {copied ? 'Copied' : 'Copy UPI ID'}
                        </button>
                    </div>

                    {/* Steps – a real sequence, so numbered */}
                    <ol
                        className="m-0 mt-4 p-0"
                        style={{ listStyle: 'none' }}
                    >
                        {STEPS.map((step, i) => (
                            <li
                                key={step}
                                className="flex align-items-start gap-3"
                                style={{ marginTop: i === 0 ? 0 : '12px' }}
                            >
                                <span
                                    className="flex align-items-center justify-content-center flex-shrink-0 text-xs font-semibold"
                                    style={{
                                        width: '24px',
                                        height: '24px',
                                        borderRadius: '50%',
                                        backgroundColor: '#EFF6FF',
                                        color: '#2563EB'
                                    }}
                                >
                                    {i + 1}
                                </span>
                                <span className="text-sm text-gray-700 line-height-3">
                                    {step}
                                </span>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>

            {/* ---------- Request form ---------- */}
            <div className="col-12 lg:col-7">
                <div className="rw-card p-3 md:p-4">
                    <h2 className="text-lg font-semibold text-gray-900 mt-0 mb-1">
                        Rupay UPI load wallet request
                    </h2>
                    <p className="text-sm text-gray-500 mt-0 mb-4">
                        Fill this in after your payment is complete.
                    </p>

                    <form
                        onSubmit={handleSubmit}
                        noValidate
                        className="flex flex-column gap-4"
                    >
                        <div className="grid">
                            <div className="col-12 md:col-6">
                                <Field
                                    id="mobile"
                                    label="Registered mobile number"
                                    error={show('mobile')}
                                >
                                    <div
                                        className={`rw-field${show('mobile') ? ' rw-field--error' : ''}`}
                                    >
                                        <span className="rw-prefix">+91</span>
                                        <input
                                            id="mobile"
                                            type="tel"
                                            inputMode="numeric"
                                            autoComplete="tel-national"
                                            value={formatMobile(mobile)}
                                            onChange={(e) =>
                                                setMobile(
                                                    e.target.value
                                                        .replace(/\D/g, '')
                                                        .slice(0, 10)
                                                )
                                            }
                                            placeholder="98765 43210"
                                            aria-invalid={!!show('mobile')}
                                            aria-describedby="mobile-msg"
                                        />
                                    </div>
                                </Field>
                            </div>

                            <div className="col-12 md:col-6">
                                <Field
                                    id="amount"
                                    label="Amount"
                                    error={show('amount')}
                                >
                                    <div
                                        className={`rw-field${show('amount') ? ' rw-field--error' : ''}`}
                                    >
                                        <span className="rw-prefix">₹</span>
                                        <input
                                            id="amount"
                                            type="number"
                                            inputMode="decimal"
                                            min="1"
                                            step="0.01"
                                            value={amount}
                                            onChange={(e) =>
                                                setAmount(e.target.value)
                                            }
                                            placeholder="0.00"
                                            aria-invalid={!!show('amount')}
                                            aria-describedby="amount-msg"
                                        />
                                    </div>
                                </Field>
                            </div>
                        </div>

                        <Field
                            id="accountName"
                            label="Full name / account name"
                            error={show('accountName')}
                        >
                            <div
                                className={`rw-field${show('accountName') ? ' rw-field--error' : ''}`}
                            >
                                <i className="pi pi-user text-gray-400 text-sm" />
                                <input
                                    id="accountName"
                                    type="text"
                                    autoComplete="name"
                                    value={accountName}
                                    onChange={(e) =>
                                        setAccountName(e.target.value)
                                    }
                                    placeholder="Payer or merchant legal name"
                                    aria-invalid={!!show('accountName')}
                                    aria-describedby="accountName-msg"
                                />
                            </div>
                        </Field>

                        <Field
                            id="transactionId"
                            label="Transaction ID / 12-digit UPI ref / UTR"
                            error={show('transactionId')}
                            hint="You'll find this in your UPI app right after the payment."
                        >
                            <div
                                className={`rw-field${show('transactionId') ? ' rw-field--error' : ''}`}
                            >
                                <i className="pi pi-hashtag text-gray-400 text-sm" />
                                <input
                                    id="transactionId"
                                    type="text"
                                    value={transactionId}
                                    onChange={(e) =>
                                        setTransactionId(e.target.value)
                                    }
                                    placeholder="402928374612"
                                    aria-invalid={!!show('transactionId')}
                                    aria-describedby="transactionId-msg"
                                />
                            </div>
                        </Field>

                        {/* Payment slip */}
                        <div>
                            <span className="block text-sm font-medium text-gray-800 mb-2">
                                Payment slip or screenshot
                            </span>

                            <input
                                ref={fileInputRef}
                                type="file"
                                accept=".png,.jpg,.jpeg,.pdf"
                                className="hidden"
                                tabIndex={-1}
                                onChange={(e) =>
                                    handleFile(e.target.files?.[0] ?? null)
                                }
                            />

                            {paymentSlip ? (
                                <div
                                    className="flex align-items-center gap-3 p-3"
                                    style={{
                                        backgroundColor: '#F0FDF4',
                                        border: '1px solid #BBF7D0',
                                        borderRadius: '12px'
                                    }}
                                >
                                    <div
                                        className="flex align-items-center justify-content-center flex-shrink-0"
                                        style={{
                                            width: '40px',
                                            height: '40px',
                                            borderRadius: '10px',
                                            backgroundColor: '#fff',
                                            color: '#15803d'
                                        }}
                                    >
                                        <i
                                            className={`pi ${paymentSlip.type === 'application/pdf' ? 'pi-file-pdf' : 'pi-image'} text-xl`}
                                        />
                                    </div>

                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        <p
                                            className="text-sm font-medium text-gray-900 m-0"
                                            style={{
                                                overflow: 'hidden',
                                                textOverflow: 'ellipsis',
                                                whiteSpace: 'nowrap'
                                            }}
                                        >
                                            {paymentSlip.name}
                                        </p>
                                        <p className="text-xs text-gray-500 m-0 mt-1">
                                            {formatSize(paymentSlip.size)}
                                        </p>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={removeFile}
                                        className="rw-ghost"
                                        style={{ color: '#dc2626' }}
                                    >
                                        <i className="pi pi-trash" />
                                        Remove
                                    </button>
                                </div>
                            ) : (
                                <button
                                    type="button"
                                    onClick={() => fileInputRef.current?.click()}
                                    onDragOver={(e) => {
                                        e.preventDefault();
                                        setDragging(true);
                                    }}
                                    onDragLeave={() => setDragging(false)}
                                    onDrop={(e) => {
                                        e.preventDefault();
                                        setDragging(false);
                                        handleFile(
                                            e.dataTransfer.files?.[0] ?? null
                                        );
                                    }}
                                    className={`rw-drop${dragging ? ' rw-drop--active' : ''}${slipMessage ? ' rw-drop--error' : ''}`}
                                >
                                    <i className="pi pi-cloud-upload text-3xl text-gray-400" />
                                    <span
                                        className="text-sm font-medium"
                                        style={{ color: '#2563EB' }}
                                    >
                                        Choose a file or drag it here
                                    </span>
                                    <span className="text-xs text-gray-500">
                                        PNG, JPG or PDF, up to 5 MB
                                    </span>
                                </button>
                            )}

                            {slipMessage && (
                                <p
                                    role="alert"
                                    className="flex align-items-center gap-1 text-sm mt-2 mb-0"
                                    style={{ color: '#dc2626' }}
                                >
                                    <i className="pi pi-exclamation-circle text-xs" />
                                    {slipMessage}
                                </p>
                            )}
                        </div>

                        <button type="submit" className="rw-btn">
                            Submit load wallet request
                            <i className="pi pi-arrow-right text-sm" />
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default RupayUPILoadWallet;