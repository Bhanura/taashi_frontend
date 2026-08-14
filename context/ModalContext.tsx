"use client";

import { createContext, useContext, useState, ReactNode } from "react";

// Define what types of modals we can open
export type ModalType = "Task" | "Project" | "Routine" | null;

interface ModalContextType {
    isOpen: boolean;
    modalType: ModalType;
    defaultStartTime: string | null;
    defaultEndTime: string | null;
    openModal: (type: ModalType, start?: string, end?: string) => void;
    closeModal: () => void;
}

// Create the context
const ModalContext = createContext<ModalContextType | undefined>(undefined);

// Create the Provider that will wrap our application
export function ModalProvider({ children }: { children: ReactNode }) {
    const [isOpen, setIsOpen] = useState(false);
    const [modalType, setModalType] = useState<ModalType>(null);
    const [defaultStartTime, setDefaultStartTime] = useState<string | null>(null);
    const [defaultEndTime, setDefaultEndTime] = useState<string | null>(null);

    const openModal = (type: ModalType, start?: string, end?: string) => {
        setModalType(type);
        setDefaultStartTime(start || null);
        setDefaultEndTime(end || null);
        setIsOpen(true);
    };

    const closeModal = () => {
        setIsOpen(false);
        setModalType(null);
        setDefaultStartTime(null);
        setDefaultEndTime(null);
    };

    return (
        <ModalContext.Provider value={{ isOpen, modalType, defaultStartTime, defaultEndTime, openModal, closeModal }}>
            {children}
        </ModalContext.Provider>
    );
}

// A custom hook so our components can easily talk to the brain
export function useModal() {
    const context = useContext(ModalContext);
    if (!context) throw new Error("useModal must be used within a ModalProvider");
    return context;
}