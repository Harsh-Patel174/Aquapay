import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './layout/layout';
import { AuthProvider } from './context/AuthContext';
import css from './App.css';

// Pages
import Dashboard from './pages/(main)/Home/Dashboard';
import CreditCards from './pages/(main)/Services/Creditcard';
import CreditCardPayment from './pages/(main)/Services/CreditCardPayment';
import RupayUpi from './pages/(main)/RupayUpi';
import AddMoney from './pages/(main)/Services/AddMoney';
import EnterAmount from './pages/(main)/Services/EnterAmount';
import Payout from './pages/(main)/Services/Payout';
import TransferReturn from './pages/(main)/Fund/TransferReturn';
import TransferReturnReport from './pages/(main)/Fund/TransferReturnReport';

import MasterDistributorPage from './pages/(main)/users/master-distributor/page';
import DistributorPage from './pages/(main)/users/distributor/page';
import RetailerPage from './pages/(main)/users/retailer/page';

import AllTransactionReport from './pages/(main)/TransactionReport/AllTransactionReport';
import PayoutReport from './pages/(main)/TransactionReport/PayoutReport';
import CreditCardOfflineReport from './pages/(main)/TransactionReport/CreditCardOfflineReport';
import CreditCardPaymentReport from './pages/(main)/TransactionReport/CreditCardPaymentReport';
import CreditCardGatewayReport from './pages/(main)/TransactionReport/CreditCardGatewayReport';
import POSReport from './pages/(main)/TransactionReport/POSReport';
import POSReportRequest from './pages/(main)/TransactionReport/POSReportRequest';
import RupayUpiReport from './pages/(main)/TransactionReport/RupayUpiReport';

import MainLedger from './pages/(main)/AccountStatement/MainLedger';
import SettlementLedger from './pages/(main)/AccountStatement/SettlementLedger';

import MyProfile from './pages/(main)/Profile/MyProfile';
import Charges from './pages/(main)/Profile/Charges';

import HelpCenter from './pages/(main)/Support/HelpCenter';
import ContactSupport from './pages/(main)/Support/ContactSupport';

import AccessDenied from './pages/(full-page)/auth/access/page';
import AuthError from './pages/(full-page)/auth/error/page';
import Login from './pages/(full-page)/auth/login/Login';
import Signup from './pages/(full-page)/auth/signup/signup';
import NotFound from './pages/(full-page)/pages/notfound/page';

export default function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Routes>
                    {/* Full Page Routes */}
                    <Route path="/auth/access" element={<AccessDenied />} />
                    <Route path="/auth/error" element={<AuthError />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />
                    <Route path="/pages/notfound" element={<NotFound />} />

                    {/* Dashboard */}
                    <Route
                        path="/"
                        element={
                            <Layout>
                                <Dashboard />
                            </Layout>
                        }
                    />

                    {/* Credit Cards */}
                    <Route
                        path="/Creditcards"
                        element={
                            <Layout>
                                <CreditCards />
                            </Layout>
                        }
                    />

                    {/* Credit Card Payment */}
                    <Route
                        path="/credit-card-payment/:bankName"
                        element={
                            <Layout>
                                <CreditCardPayment />
                            </Layout>
                        }
                    />

                    {/* RuPay UPI */}
                    <Route
                        path="/RupayUpi"
                        element={
                            <Layout>
                                <RupayUpi />
                            </Layout>
                        }
                    />

                    {/* Users */}
                    <Route
                        path="/users/master-distributor"
                        element={
                            <Layout>
                                <MasterDistributorPage />
                            </Layout>
                        }
                    />

                    <Route
                        path="/users/distributor"
                        element={
                            <Layout>
                                <DistributorPage />
                            </Layout>
                        }
                    />

                    <Route
                        path="/users/retailer"
                        element={
                            <Layout>
                                <RetailerPage />
                            </Layout>
                        }
                    />

                    {/* Add Money */}
                    <Route
                        path="/AddMoney"
                        element={
                            <Layout>
                                <AddMoney />
                            </Layout>
                        }
                    />

                    {/* Enter Amount */}
                    <Route
                        path="/EnterAmount"
                        element={
                            <Layout>
                                <EnterAmount />
                            </Layout>
                        }
                    />

                    <Route
                        path="/Payout"
                        element={
                            <Layout>
                                <Payout />
                            </Layout>
                        }
                    />

                    <Route
                        path="/fund/transfer-return"
                        element={
                            <Layout>
                                <TransferReturn />
                            </Layout>
                        }
                    />

                    <Route
                        path="/fund/transfer-report"
                        element={
                            <Layout>
                                <TransferReturnReport />
                            </Layout>
                        }
                    />

                    <Route
                        path="/fund/transfer-return-report"
                        element={
                            <Layout>
                                <TransferReturnReport reportType="combined" />
                            </Layout>
                        }
                    />

                    <Route
                        path="/fund/return-report"
                        element={
                            <Layout>
                                <TransferReturnReport reportType="return" />
                            </Layout>
                        }
                    />

                    {/* Transaction Reports */}
                    <Route
                        path="/reports/all-transactions"
                        element={
                            <Layout>
                                <AllTransactionReport />
                            </Layout>
                        }
                    />

                    <Route
                        path="/reports/payout"
                        element={
                            <Layout>
                                <PayoutReport />
                            </Layout>
                        }
                    />

                    <Route
                        path="/reports/creditcard-offline"
                        element={
                            <Layout>
                                <CreditCardOfflineReport />
                            </Layout>
                        }
                    />

                    <Route
                        path="/reports/creditcard-payment"
                        element={
                            <Layout>
                                <CreditCardPaymentReport />
                            </Layout>
                        }
                    />

                    <Route
                        path="/reports/creditcard-gateway"
                        element={
                            <Layout>
                                <CreditCardGatewayReport />
                            </Layout>
                        }
                    />

                    <Route
                        path="/reports/pos"
                        element={
                            <Layout>
                                <POSReport />
                            </Layout>
                        }
                    />

                    <Route
                        path="/reports/pos-request"
                        element={
                            <Layout>
                                <POSReportRequest />
                            </Layout>
                        }
                    />

                    <Route
                        path="/reports/rupay-upi"
                        element={
                            <Layout>
                                <RupayUpiReport />
                            </Layout>
                        }
                    />

                    {/* Account Statements */}
                    <Route
                        path="/account/main-ledger"
                        element={
                            <Layout>
                                <MainLedger />
                            </Layout>
                        }
                    />

                    <Route
                        path="/account/settlement-ledger"
                        element={
                            <Layout>
                                <SettlementLedger />
                            </Layout>
                        }
                    />

                    {/* Profile & Charges */}
                    <Route
                        path="/profile"
                        element={
                            <Layout>
                                <MyProfile />
                            </Layout>
                        }
                    />

                    <Route
                        path="/charges"
                        element={
                            <Layout>
                                <Charges />
                            </Layout>
                        }
                    />

                    {/* Support & Help */}
                    <Route
                        path="/support/help"
                        element={
                            <Layout>
                                <HelpCenter />
                            </Layout>
                        }
                    />
                    <Route
                        path="/help-center"
                        element={
                            <Layout>
                                <HelpCenter />
                            </Layout>
                        }
                    />

                    <Route
                        path="/support/contact"
                        element={
                            <Layout>
                                <ContactSupport />
                            </Layout>
                        }
                    />
                    <Route
                        path="/contact-support"
                        element={
                            <Layout>
                                <ContactSupport />
                            </Layout>
                        }
                    />

                    {/* Catch-all */}
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </AuthProvider>
        </BrowserRouter>
    );
}
