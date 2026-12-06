import React, { useState } from 'react';
import { useAuth } from '../../../context/AuthContext';

export default function MyProfile() {
    const { user } = useAuth();

    const userName = (user as any)?.name || 'Harsh Patel';
    const userRole = (user as any)?.role
        ? String((user as any).role).charAt(0).toUpperCase() + String((user as any).role).slice(1)
        : 'Retailer';
    const userEmail = (user as any)?.email || 'harsh.patel@aquapay.in';
    const userMobile = (user as any)?.mobile || '+91 98765 43210';

    const [activeTab, setActiveTab] = useState<'info' | 'kyc' | 'bank' | 'security'>('info');

    // Profile form state
    const [formData, setFormData] = useState({
        fullName: userName,
        email: userEmail,
        mobile: userMobile,
        businessName: 'Patel Telecom & Digital Services',
        entityType: 'Sole Proprietorship',
        merchantUid: 'AQ-78401',
        address: 'Shop No. 4, Ground Floor, Shivalik Plaza, CG Road',
        city: 'Ahmedabad',
        state: 'Gujarat',
        pincode: '380009',
        distributorName: 'Apex Finserve Regional Hub',
        distributorId: 'PID-009214'
    });

    // Password form state
    const [passwordData, setPasswordData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    const [isSaving, setIsSaving] = useState(false);
    const [saveMessage, setSaveMessage] = useState<string | null>(null);

    const handleSaveInfo = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSaving(true);
        setSaveMessage(null);

        setTimeout(() => {
            setIsSaving(false);
            setSaveMessage('Profile information updated successfully!');
            setTimeout(() => setSaveMessage(null), 4000);
        }, 600);
    };

    const handleSavePassword = (e: React.FormEvent) => {
        e.preventDefault();
        if (passwordData.newPassword !== passwordData.confirmPassword) {
            setSaveMessage('New password and confirm password do not match.');
            return;
        }
        setIsSaving(true);
        setSaveMessage(null);

        setTimeout(() => {
            setIsSaving(false);
            setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
            setSaveMessage('Password changed successfully!');
            setTimeout(() => setSaveMessage(null), 4000);
        }, 600);
    };

    return (
        <div className="profile-page-container">
            <style>{`
                .profile-page-container {
                    padding: 4px;
                    max-width: 1280px;
                    margin: 0 auto;
                }

                .profile-header-card {
                    background: #FFFFFF;
                    border: 1px solid #E2E8F0;
                    border-radius: 16px;
                    padding: 24px;
                    margin-bottom: 20px;
                    box-shadow: 0 1px 3px rgba(15, 23, 42, 0.03);
                    display: flex;
                    flex-wrap: wrap;
                    align-items: center;
                    justify-content: space-between;
                    gap: 20px;
                }

                .profile-avatar-large {
                    width: 72px;
                    height: 72px;
                    border-radius: 50%;
                    background: linear-gradient(135deg, #2563EB, #1D4ED8);
                    color: #FFFFFF;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 26px;
                    font-weight: 700;
                    box-shadow: 0 4px 12px rgba(37, 99, 235, 0.25);
                    flex-shrink: 0;
                }

                .profile-meta-chips {
                    display: flex;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 8px;
                    margin-top: 6px;
                }

                .badge-pill {
                    display: inline-flex;
                    align-items: center;
                    gap: 5px;
                    padding: 4px 10px;
                    border-radius: 12px;
                    font-size: 11.5px;
                    font-weight: 600;
                }

                .badge-verified {
                    background: #ECFDF5;
                    color: #059669;
                    border: 1px solid #A7F3D0;
                }

                .badge-role {
                    background: #EFF6FF;
                    color: #2563EB;
                    border: 1px solid #BFDBFE;
                }

                .badge-uid {
                    background: #F8FAFC;
                    color: #475569;
                    border: 1px solid #E2E8F0;
                }

                .profile-stats-bar {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 12px;
                    width: 100%;
                    margin-top: 14px;
                    padding-top: 16px;
                    border-top: 1px solid #F1F5F9;
                }

                .stat-box {
                    display: flex;
                    flex-direction: column;
                    gap: 2px;
                }

                .stat-box .stat-label {
                    font-size: 11px;
                    font-weight: 600;
                    color: #64748B;
                    text-transform: uppercase;
                    letter-spacing: 0.04em;
                }

                .stat-box .stat-val {
                    font-size: 13.5px;
                    font-weight: 600;
                    color: #0F172A;
                }

                /* Tab navigation */
                .profile-tabs {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    border-bottom: 1px solid #E2E8F0;
                    margin-bottom: 20px;
                    overflow-x: auto;
                    -webkit-overflow-scrolling: touch;
                }

                .profile-tab-btn {
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    padding: 12px 18px;
                    border: none;
                    background: transparent;
                    color: #64748B;
                    font-size: 13.5px;
                    font-weight: 600;
                    cursor: pointer;
                    border-bottom: 2px solid transparent;
                    transition: all 0.15s ease;
                    white-space: nowrap;
                }

                .profile-tab-btn:hover {
                    color: #2563EB;
                }

                .profile-tab-btn.active {
                    color: #2563EB;
                    border-bottom-color: #2563EB;
                }

                /* Content Panels */
                .profile-card {
                    background: #FFFFFF;
                    border: 1px solid #E2E8F0;
                    border-radius: 16px;
                    padding: 24px;
                    box-shadow: 0 1px 3px rgba(15, 23, 42, 0.03);
                    margin-bottom: 24px;
                }

                .profile-card-header {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding-bottom: 16px;
                    margin-bottom: 20px;
                    border-bottom: 1px solid #F1F5F9;
                }

                .profile-card-header h2 {
                    font-size: 16px;
                    font-weight: 700;
                    color: #0F172A;
                    margin: 0;
                }

                .profile-card-header p {
                    font-size: 12px;
                    color: #64748B;
                    margin: 4px 0 0;
                }

                .form-grid-2 {
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 16px;
                }

                @media (max-width: 640px) {
                    .form-grid-2 {
                        grid-template-columns: 1fr;
                    }
                }

                .form-group {
                    display: flex;
                    flex-direction: column;
                    gap: 6px;
                }

                .form-group label {
                    font-size: 12px;
                    font-weight: 600;
                    color: #334155;
                }

                .form-input {
                    height: 42px;
                    padding: 0 14px;
                    border: 1px solid #CBD5E1;
                    border-radius: 9px;
                    background: #FFFFFF;
                    font-size: 13.5px;
                    color: #0F172A;
                    outline: none;
                    transition: all 0.15s ease;
                }

                .form-input:focus {
                    border-color: #3B82F6;
                    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
                }

                .form-input:disabled {
                    background: #F8FAFC;
                    color: #64748B;
                    cursor: not-allowed;
                }

                .btn-primary {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    height: 42px;
                    padding: 0 20px;
                    background: #2563EB;
                    color: #FFFFFF;
                    border: none;
                    border-radius: 9px;
                    font-size: 13.5px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: background 0.15s ease;
                }

                .btn-primary:hover {
                    background: #1D4ED8;
                }

                .alert-toast {
                    padding: 12px 16px;
                    border-radius: 10px;
                    font-size: 13px;
                    font-weight: 500;
                    margin-bottom: 16px;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    background: #ECFDF5;
                    border: 1px solid #A7F3D0;
                    color: #065F46;
                }

                /* KYC Cards */
                .kyc-doc-card {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 16px;
                    border: 1px solid #E2E8F0;
                    border-radius: 12px;
                    background: #F8FAFC;
                    margin-bottom: 12px;
                }

                .kyc-doc-info {
                    display: flex;
                    align-items: center;
                    gap: 14px;
                }

                .kyc-doc-icon {
                    width: 44px;
                    height: 44px;
                    border-radius: 10px;
                    background: #EFF6FF;
                    color: #2563EB;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 20px;
                    flex-shrink: 0;
                }

                /* Bank Card */
                .bank-card-visual {
                    background: linear-gradient(135deg, #0F172A, #1E293B);
                    color: #FFFFFF;
                    border-radius: 16px;
                    padding: 24px;
                    max-width: 460px;
                    box-shadow: 0 8px 24px rgba(15, 23, 42, 0.15);
                    position: relative;
                    overflow: hidden;
                    margin-bottom: 20px;
                }

                .bank-card-visual::after {
                    content: '';
                    position: absolute;
                    top: -40px;
                    right: -40px;
                    width: 140px;
                    height: 140px;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.05);
                }
            `}</style>

            {/* Profile Header */}
            <div className="profile-header-card">
                <div className="flex align-items-center gap-3">
                    <div className="profile-avatar-large">
                        HP
                    </div>

                    <div>
                        <div className="flex align-items-center flex-wrap gap-2">
                            <h1 className="text-xl font-bold text-gray-900 m-0">{formData.fullName}</h1>
                            <span className="badge-pill badge-verified">
                                <i className="pi pi-verified text-xs" />
                                KYC Verified
                            </span>
                        </div>

                        <div className="profile-meta-chips">
                            <span className="badge-pill badge-role">
                                <i className="pi pi-user text-xs" />
                                {userRole}
                            </span>
                            <span className="badge-pill badge-uid">
                                UID: {formData.merchantUid}
                            </span>
                            <span className="text-xs text-gray-500">
                                {formData.businessName}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="flex align-items-center gap-2">
                    <button
                        type="button"
                        className="btn-primary"
                        onClick={() => setActiveTab('info')}
                    >
                        <i className="pi pi-pencil" />
                        Edit Profile
                    </button>
                </div>

                {/* Quick Info Bar */}
                <div className="profile-stats-bar">
                    <div className="stat-box">
                        <span className="stat-label">Parent Distributor</span>
                        <span className="stat-val">{formData.distributorName} ({formData.distributorId})</span>
                    </div>

                    <div className="stat-box">
                        <span className="stat-label">Mobile Number</span>
                        <span className="stat-val">{formData.mobile}</span>
                    </div>

                    <div className="stat-box">
                        <span className="stat-label">Settlement Mode</span>
                        <span className="stat-val">Direct IMPS T+0</span>
                    </div>

                    <div className="stat-box">
                        <span className="stat-label">Account Created</span>
                        <span className="stat-val">12 October 2024</span>
                    </div>
                </div>
            </div>

            {/* Tab Bar */}
            <div className="profile-tabs">
                <button
                    type="button"
                    className={`profile-tab-btn ${activeTab === 'info' ? 'active' : ''}`}
                    onClick={() => setActiveTab('info')}
                >
                    <i className="pi pi-user" />
                    Personal & Business Info
                </button>

                <button
                    type="button"
                    className={`profile-tab-btn ${activeTab === 'kyc' ? 'active' : ''}`}
                    onClick={() => setActiveTab('kyc')}
                >
                    <i className="pi pi-shield" />
                    KYC & Compliance
                </button>

                <button
                    type="button"
                    className={`profile-tab-btn ${activeTab === 'bank' ? 'active' : ''}`}
                    onClick={() => setActiveTab('bank')}
                >
                    <i className="pi pi-building-columns" />
                    Settlement Bank Account
                </button>

                <button
                    type="button"
                    className={`profile-tab-btn ${activeTab === 'security' ? 'active' : ''}`}
                    onClick={() => setActiveTab('security')}
                >
                    <i className="pi pi-lock" />
                    Security & Password
                </button>
            </div>

            {/* Status Alert Toast */}
            {saveMessage && (
                <div className="alert-toast">
                    <i className="pi pi-check-circle text-lg" />
                    <span>{saveMessage}</span>
                </div>
            )}

            {/* Tab 1: Personal & Business Info */}
            {activeTab === 'info' && (
                <div className="profile-card">
                    <div className="profile-card-header">
                        <div>
                            <h2>Business & Outlet Information</h2>
                            <p>Update your business location, communication email, and official shop details.</p>
                        </div>
                    </div>

                    <form onSubmit={handleSaveInfo}>
                        <div className="form-grid-2 mb-4">
                            <div className="form-group">
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    value={formData.fullName}
                                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Business / Outlet Name</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    value={formData.businessName}
                                    onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Mobile Number (Primary Login)</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    value={formData.mobile}
                                    disabled
                                    title="Mobile number is verified with Aadhaar. Contact Support to change."
                                />
                            </div>

                            <div className="form-group">
                                <label>Email Address</label>
                                <input
                                    type="email"
                                    className="form-input"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Entity Type</label>
                                <select
                                    className="form-input"
                                    value={formData.entityType}
                                    onChange={(e) => setFormData({ ...formData, entityType: e.target.value })}
                                >
                                    <option value="Sole Proprietorship">Sole Proprietorship</option>
                                    <option value="Partnership Firm">Partnership Firm</option>
                                    <option value="Private Limited Company">Private Limited Company</option>
                                    <option value="Individual Retailer">Individual Retailer</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Merchant UID</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    value={formData.merchantUid}
                                    disabled
                                />
                            </div>

                            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                                <label>Outlet Address</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    value={formData.address}
                                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>City</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    value={formData.city}
                                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>State</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    value={formData.state}
                                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>PIN Code</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    value={formData.pincode}
                                    onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Associated Regional Distributor</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    value={`${formData.distributorName} (${formData.distributorId})`}
                                    disabled
                                />
                            </div>
                        </div>

                        <div className="flex justify-content-end">
                            <button type="submit" className="btn-primary" disabled={isSaving}>
                                <i className="pi pi-check" />
                                {isSaving ? 'Saving...' : 'Save Profile Changes'}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Tab 2: KYC & Compliance */}
            {activeTab === 'kyc' && (
                <div className="profile-card">
                    <div className="profile-card-header">
                        <div>
                            <h2>KYC & Regulatory Compliance</h2>
                            <p>Verified government identification documents linked to your merchant wallet account.</p>
                        </div>
                        <span className="badge-pill badge-verified">
                            <i className="pi pi-verified" />
                            Status: Fully Compliant
                        </span>
                    </div>

                    <div className="kyc-doc-card">
                        <div className="kyc-doc-info">
                            <div className="kyc-doc-icon">
                                <i className="pi pi-id-card" />
                            </div>
                            <div>
                                <h3 className="text-sm font-bold text-gray-900 m-0">Permanent Account Number (PAN)</h3>
                                <p className="text-xs text-gray-500 m-0 mt-1">Number: ABCDE••••F • Verified via NSDL Database</p>
                            </div>
                        </div>
                        <span className="badge-pill badge-verified">
                            <i className="pi pi-check" />
                            Verified
                        </span>
                    </div>

                    <div className="kyc-doc-card">
                        <div className="kyc-doc-info">
                            <div className="kyc-doc-icon">
                                <i className="pi pi-user-plus" />
                            </div>
                            <div>
                                <h3 className="text-sm font-bold text-gray-900 m-0">Aadhaar Card (UIDAI)</h3>
                                <p className="text-xs text-gray-500 m-0 mt-1">Number: •••• •••• 1289 • OTP Verified biometric linkage</p>
                            </div>
                        </div>
                        <span className="badge-pill badge-verified">
                            <i className="pi pi-check" />
                            Verified
                        </span>
                    </div>

                    <div className="kyc-doc-card">
                        <div className="kyc-doc-info">
                            <div className="kyc-doc-icon">
                                <i className="pi pi-receipt" />
                            </div>
                            <div>
                                <h3 className="text-sm font-bold text-gray-900 m-0">Goods and Services Tax (GSTIN)</h3>
                                <p className="text-xs text-gray-500 m-0 mt-1">GSTIN: 24ABCDE1234F1Z5 • Active Regular Taxpayer</p>
                            </div>
                        </div>
                        <span className="badge-pill badge-verified">
                            <i className="pi pi-check" />
                            Verified
                        </span>
                    </div>

                    <div className="kyc-doc-card">
                        <div className="kyc-doc-info">
                            <div className="kyc-doc-icon">
                                <i className="pi pi-file" />
                            </div>
                            <div>
                                <h3 className="text-sm font-bold text-gray-900 m-0">Shop Establishment & Registration Certificate</h3>
                                <p className="text-xs text-gray-500 m-0 mt-1">Certificate ID: REG-2024-99104 • Valid until 2029</p>
                            </div>
                        </div>
                        <span className="badge-pill badge-verified">
                            <i className="pi pi-check" />
                            Approved
                        </span>
                    </div>
                </div>
            )}

            {/* Tab 3: Settlement Bank Account */}
            {activeTab === 'bank' && (
                <div className="profile-card">
                    <div className="profile-card-header">
                        <div>
                            <h2>Settlement Bank Account</h2>
                            <p>Daily automated payouts and merchant settlement funds are disbursed to this verified bank account.</p>
                        </div>
                    </div>

                    <div className="bank-card-visual">
                        <div className="flex justify-content-between align-items-start mb-4">
                            <div>
                                <span className="text-xs text-gray-400 uppercase tracking-wider">Primary Settlement Bank</span>
                                <h3 className="text-lg font-bold text-white m-0 mt-1">HDFC Bank Limited</h3>
                            </div>
                            <span className="badge-pill" style={{ background: '#10B981', color: '#FFFFFF' }}>
                                Active
                            </span>
                        </div>

                        <div className="my-4">
                            <span className="text-xs text-gray-400">Account Number</span>
                            <div className="text-xl font-bold tracking-widest text-white mt-1">
                                •••• •••• •••• 4091
                            </div>
                        </div>

                        <div className="flex justify-content-between align-items-center pt-2 border-top-1 border-gray-700">
                            <div>
                                <span className="text-xs text-gray-400">Account Holder</span>
                                <div className="text-sm font-semibold text-white">{formData.fullName}</div>
                            </div>

                            <div>
                                <span className="text-xs text-gray-400">IFSC Code</span>
                                <div className="text-sm font-semibold text-white">HDFC0001248</div>
                            </div>

                            <div>
                                <span className="text-xs text-gray-400">Account Type</span>
                                <div className="text-sm font-semibold text-white">Current</div>
                            </div>
                        </div>
                    </div>

                    <div className="p-3 bg-blue-50 border-1 border-blue-200 border-round-xl text-blue-900 text-xs flex align-items-center gap-2">
                        <i className="pi pi-info-circle text-base text-blue-600" />
                        <span>
                            To change or update your settlement bank account, please submit a cancelled cheque along with your distributor authorization form to Support.
                        </span>
                    </div>
                </div>
            )}

            {/* Tab 4: Security & Password */}
            {activeTab === 'security' && (
                <div className="profile-card">
                    <div className="profile-card-header">
                        <div>
                            <h2>Security & Account Password</h2>
                            <p>Ensure your account remains safe by updating your password and reviewing security settings.</p>
                        </div>
                    </div>

                    <form onSubmit={handleSavePassword} style={{ maxWidth: '480px' }}>
                        <div className="form-group mb-3">
                            <label>Current Password</label>
                            <input
                                type="password"
                                className="form-input"
                                value={passwordData.currentPassword}
                                onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                                placeholder="Enter current password"
                                required
                            />
                        </div>

                        <div className="form-group mb-3">
                            <label>New Password</label>
                            <input
                                type="password"
                                className="form-input"
                                value={passwordData.newPassword}
                                onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                                placeholder="Enter new password (min. 8 characters)"
                                required
                            />
                        </div>

                        <div className="form-group mb-4">
                            <label>Confirm New Password</label>
                            <input
                                type="password"
                                className="form-input"
                                value={passwordData.confirmPassword}
                                onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                                placeholder="Re-enter new password"
                                required
                            />
                        </div>

                        <button type="submit" className="btn-primary" disabled={isSaving}>
                            <i className="pi pi-lock" />
                            {isSaving ? 'Updating...' : 'Update Password'}
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
}
