
import React from 'react';
import AppMenuitem from './AppMenuitem';
import { MenuProvider } from './context/menucontext';
import { AppMenuItem } from '@/types';
import { useAuth } from '../context/AuthContext';

const AppMenu = () => {
    const { user } = useAuth();

    const userRole = (user?.role || '').toLowerCase().replace(/_/g, ' ').trim();

    // User Management Items
    const managementItems: AppMenuItem[] = [];

    if (userRole === 'admin') {
        managementItems.push(
            {
                label: 'Master Distributor',
                icon: 'pi pi-fw pi-user-plus',
                to: '/users/master-distributor'
            },
            {
                label: 'Distributor',
                icon: 'pi pi-fw pi-users',
                to: '/users/distributor'
            },
            {
                label: 'Retailer',
                icon: 'pi pi-fw pi-user',
                to: '/users/retailer'
            }
        );
    } else if (userRole === 'master distributor') {
        managementItems.push(
            {
                label: 'Distributor',
                icon: 'pi pi-fw pi-users',
                to: '/users/distributor'
            },
            {
                label: 'Retailer',
                icon: 'pi pi-fw pi-user',
                to: '/users/retailer'
            }
        );
    } else if (userRole === 'distributor') {
        managementItems.push({
            label: 'Retailer',
            icon: 'pi pi-fw pi-user',
            to: '/users/retailer'
        });
    }

    // Sidebar Menu
    const model: AppMenuItem[] = [
        {
            label: 'Home',
            icon: 'pi pi-fw pi-home',
            items: [
                {
                    label: 'Dashboard',
                    icon: 'pi pi-fw pi-home',
                    class: 'muted-menu-item',
                    to: '/'
                }
            ]
        },
        {
            label: 'Fund',
            icon: 'pi pi-fw pi-dollar',
            items: [
                {
                    label: 'Transfer/Return',
                    icon: 'pi pi-fw pi-arrow-right-arrow-left',
                    class: 'muted-menu-item',
                    to: '/fund/transfer-return'
                },
                {
                    label: 'Transfer Report',
                    icon: 'pi pi-fw pi-file',
                    class: 'muted-menu-item',
                    to: '/fund/transfer-report'
                },
                {
                    label: 'Return Report',
                    icon: 'pi pi-fw pi-file',
                    class: 'muted-menu-item',
                    to: '/fund/return-report'
                },
                {
                    label: 'Transfer Return Report',
                    icon: 'pi pi-fw pi-file',
                    class: 'muted-menu-item',
                    to: '/fund/transfer-return-report'
                }
            ]
        },
        {
            label: 'Services',
            icon: 'pi pi-fw pi-sitemap',
            items: [
                {
                    label: 'Add Money',
                    icon: 'pi pi-wallet',
                    class: 'muted-menu-item',
                    to: '/AddMoney'
                },
                {
                    label: 'Credit Card Bill',
                    icon: 'pi pi-credit-card',
                    class: 'muted-menu-item',
                    to: '/Creditcards'
                },                
                {
                    label: 'Payout',
                    icon: 'pi pi-send',
                    class: 'muted-menu-item',
                    to: '/Payout'
                },
                {
                    label: 'RuPay UPI',
                    icon: 'pi pi-qrcode',
                    class: 'muted-menu-item',
                    to: '/RupayUpi'
                }
            ]
        },
        {
            label: 'Transaction Report',
            icon: 'pi pi-fw pi-file',
            items: [
                {
                    label: 'All Transaction Report',
                    icon: 'pi pi-wallet',
                    class: 'muted-menu-item',
                    to: '/reports/all-transactions'
                },
                {
                    label: 'Payout Report',
                    icon: 'pi pi-chart-pie',
                    class: 'muted-menu-item',
                    to: '/reports/payout'
                },
                {
                    label: 'Creditcard Offline Report',
                    icon: 'pi pi-file',
                    class: 'muted-menu-item',
                    to: '/reports/creditcard-offline'
                },
                {
                    label: 'Creditcard Payment Report',
                    icon: 'pi pi-credit-card',
                    class: 'muted-menu-item',
                    to: '/reports/creditcard-payment'
                },
                {
                    label: 'Creditcard Gateway Report',
                    icon: 'pi pi-globe',
                    class: 'muted-menu-item',
                    to: '/reports/creditcard-gateway'
                },
                {
                    label: 'POS Report',
                    icon: 'pi pi-tablet',
                    class: 'muted-menu-item',
                    to: '/reports/pos'
                },
                {
                    label: 'POS Report Request',
                    icon: 'pi pi-ticket',
                    class: 'muted-menu-item',
                    to: '/reports/pos-request'
                },
                {
                    label: 'Rupay UPI Report',
                    icon: 'pi pi-qrcode',
                    class: 'muted-menu-item',
                    to: '/reports/rupay-upi'
                }
            ]
        },
        {
            label: 'Account Statement',
            icon: 'pi pi-fw pi-building',
            items: [
                {
                    label: 'Main Ledger',
                    icon: 'pi pi-book',
                    class: 'muted-menu-item',
                    to: '/account/main-ledger'
                },
                {
                    label: 'Settlement Ledger',
                    icon: 'pi pi-sync',
                    class: 'muted-menu-item',
                    to: '/account/settlement-ledger'
                }
            ]
        }
    ];

    // Role-Based Management
    if (managementItems.length > 0) {
        model.push({
            label: 'User Management',
            icon: 'pi pi-fw pi-users',
            items: managementItems
        });
    }

    return (
        <MenuProvider>

            <nav className="app-sidebar-navigation">
                <ul className="layout-menu">
                    {model.map((item, i) => {
                        return !item?.seperator ? (
                            <AppMenuitem
                                item={item}
                                root={true}
                                index={i}
                                key={item.label}
                            />
                        ) : (
                            <li
                                className="menu-separator"
                                key={i}
                            />
                        );
                    })}
                </ul>
            </nav>
        </MenuProvider>
    );
};

export default AppMenu;
