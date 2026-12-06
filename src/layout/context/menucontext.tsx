
import React, { useState, createContext, useCallback } from 'react';
import { ChildContainerProps } from '@/types';

interface MenuContextProps {
    activeMenu: string;
    setActiveMenu: React.Dispatch<React.SetStateAction<string>>;
    openMenus: string[];
    toggleMenu: (key: string) => void;
    openMenu: (key: string) => void;
}

export const MenuContext = createContext({} as MenuContextProps);

export const MenuProvider = ({ children }: ChildContainerProps) => {
    const [activeMenu, setActiveMenu] = useState('');
    const [openMenus, setOpenMenus] = useState<string[]>([]);

    const toggleMenu = useCallback((key: string) => {
        setOpenMenus((previous) =>
            previous.includes(key)
                ? previous.filter((menu) => menu !== key)
                : [...previous, key]
        );
    }, []);

    const openMenu = useCallback((key: string) => {
        setOpenMenus((previous) =>
            previous.includes(key) ? previous : [...previous, key]
        );
    }, []);

    const value: MenuContextProps = {
        activeMenu,
        setActiveMenu,
        openMenus,
        toggleMenu,
        openMenu
    };

    return (
        <MenuContext.Provider value={value}>
            {children}
        </MenuContext.Provider>
    );
};
