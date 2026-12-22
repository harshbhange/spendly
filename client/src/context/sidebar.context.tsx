import { createContext, useContext, useState, type ReactNode } from "react";
import React from 'react'
type SideBarContextProviderType = {
    isOpen: boolean | null
    setIsOpen: React.Dispatch<React.SetStateAction<boolean | null>>
}

const SidebarContext = createContext<SideBarContextProviderType | null>(null)

export function SidebarProvider({ children }: { children: ReactNode }) {
    const [isOpen, setIsOpen] = useState<boolean | null>(null)

    const value: SideBarContextProviderType = {
        isOpen: isOpen,
        setIsOpen: setIsOpen
    }

    return <SidebarContext.Provider value={value}>
        {children}
    </SidebarContext.Provider>
}

export function useSideBar() {
    const context = useContext(SidebarContext)

    if (!context) {
        throw new Error("useSideBar must be used inside SidebarProvider")
    }

    return context
}