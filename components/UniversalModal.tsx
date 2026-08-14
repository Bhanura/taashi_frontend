"use client";

import { useModal } from "../context/ModalContext";

export default function UniversalModal() {
    const { isOpen, modalType, closeModal, defaultStartTime, defaultEndTime } = useModal();

    if (!isOpen) return null;

    return (
        <div className="fixed insert-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden transform transition-all">

                {/* Header & Tabs */}
                <div className="bg-gray-50 border-b border-gray-200 px-6 py-4 flex justify-between items-center">
                    <h2 className="text-lg font-bold text-gray-800">
                        Create New {modalType}
                    </h2>
                    <button onClick={closeModal} className="text-gray-400 hover:text-red-500 transition-colors">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>
                </div>

                {/* Form Area (We will build the actual inputs here next!) */}
                <div className="p-6">
                    <p className="text-sm text-gray-500 mb-4">
                        This is where the form for the <strong>{modalType}</strong> will go.
                    </p>
                    
                    {/* Showing that the auto-fill values successfully arrived from the timeline! */}
                    {defaultStartTime && (
                        <div className="bg-blue-50 p-3 rounded text-xs text-blue-800 font-mono mb-4">
                            Auto-fill Start: {defaultStartTime} <br/>
                            Auto-fill End: {defaultEndTime}
                        </div>
                    )}

                    <div className="flex justify-end mt-6">
                        <button onClick={closeModal} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg mr-2">Cancel</button>
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Save {modalType}</button>
                    </div>
                </div>

            </div>
        </div>
    );
}