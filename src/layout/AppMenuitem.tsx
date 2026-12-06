'use client';
import React, { useContext, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Ripple } from 'primereact/ripple';
import { classNames } from 'primereact/utils';
import { CSSTransition } from 'react-transition-group';
import { MenuContext } from './context/menucontext';
import { AppMenuItemProps } from '@/types';

const AppMenuitem = (props: AppMenuItemProps) => {
    const location = useLocation();
    const pathname = location.pathname;

    const {
        activeMenu,
        setActiveMenu,
        openMenus,
        toggleMenu,
        openMenu
    } = useContext(MenuContext);

    const item = props.item;

    const key = props.parentKey
        ? `${props.parentKey}-${props.index}`
        : String(props.index);

    const isActiveRoute = Boolean(item?.to && pathname === item.to);

    const isInActiveBranch =
        activeMenu === key || activeMenu.startsWith(`${key}-`);

    const defaultOpen = Boolean(
        props.root && item?.class?.includes('menu-open')
    );

    const expanded = openMenus.includes(key);

    // Open dropdowns containing the currently active route.
    useEffect(() => {
        if (isInActiveBranch) {
            openMenu(key);
        }
    }, [isInActiveBranch, key, openMenu]);

    // Open the parent dropdowns when the route changes.
    useEffect(() => {
        if (item?.to && pathname === item.to) {
            setActiveMenu(key);

            const keyParts = key.split('-');

            keyParts.forEach((_, index) => {
                const parentKey = keyParts.slice(0, index + 1).join('-');
                openMenu(parentKey);
            });
        }
    }, [pathname, item?.to, key, setActiveMenu, openMenu]);

    // Apply default-open state.
    useEffect(() => {
        if (defaultOpen) {
            openMenu(key);
        }
    }, [defaultOpen, key, openMenu]);

    const itemClick = (
        event: React.MouseEvent<HTMLAnchorElement>
    ) => {
        if (item?.disabled) {
            event.preventDefault();
            return;
        }

        if (item?.command) {
            item.command({
                originalEvent: event,
                item: item
            });
        }

        if (item?.items) {
            event.preventDefault();
            toggleMenu(key);
            return;
        }

        setActiveMenu(key);
    };

    const subMenu =
        item?.items && item?.visible !== false ? (
            <CSSTransition
                timeout={{ enter: 300, exit: 200 }}
                classNames="layout-submenu"
                in={expanded}
                unmountOnExit
            >
                <ul>
                    {item.items.map((child, index) => (
                        <AppMenuitem
                            item={child}
                            index={index}
                            className={child.badgeClass}
                            parentKey={key}
                            key={child.label}
                        />
                    ))}
                </ul>
            </CSSTransition>
        ) : null;

    return (
        <li
            className={classNames({
                'layout-root-menuitem': props.root,
                'active-menuitem': expanded
            })}
        >
            {/* Root-level dropdown */}
            {props.root &&
                item?.items &&
                item?.visible !== false && (
                    <a
                        href="#"
                        onClick={itemClick}
                        className={classNames(
                            item.class,
                            'layout-menuitem-root-link',
                            'p-ripple'
                        )}
                        target={item.target}
                        tabIndex={0}
                    >
                        <i
                            className={classNames(
                                'layout-menuitem-icon',
                                item.icon
                            )}
                        />

                        <span className="layout-menuitem-text">
                            {item.label}
                        </span>

                        <i
                            className={classNames(
                                'pi pi-fw pi-angle-down layout-submenu-toggler',
                                {
                                    'rotate-180': expanded
                                }
                            )}
                        />

                        <Ripple />
                    </a>
                )}

            {/* Nested dropdown */}
            {item &&
                !props.root &&
                (!item?.to || item?.items) &&
                item?.visible !== false && (
                    <a
                        href="#"
                        onClick={itemClick}
                        className={classNames(item.class, 'p-ripple')}
                        target={item.target}
                        tabIndex={0}
                    >
                        <i
                            className={classNames(
                                'layout-menuitem-icon',
                                item.icon
                            )}
                        />

                        <span className="layout-menuitem-text">
                            {item.label}
                        </span>

                        {item.items && (
                            <i
                                className={classNames(
                                    'pi pi-fw pi-angle-down layout-submenu-toggler',
                                    {
                                        'rotate-180': expanded
                                    }
                                )}
                            />
                        )}

                        <Ripple />
                    </a>
                )}

            {/* Normal navigation link */}
            {item?.to &&
                !item?.items &&
                item?.visible !== false && (
                    <Link
                        to={item.to}
                        replace={item.replaceUrl}
                        target={item.target}
                        onClick={itemClick}
                        className={classNames(
                            item.class,
                            'p-ripple',
                            {
                                'active-route': isActiveRoute
                            }
                        )}
                        tabIndex={0}
                    >
                        <i
                            className={classNames(
                                'layout-menuitem-icon',
                                item.icon
                            )}
                        />

                        <span className="layout-menuitem-text">
                            {item.label}
                        </span>

                        <Ripple />
                    </Link>
                )}

            {subMenu}
        </li>
    );
};

export default AppMenuitem;
