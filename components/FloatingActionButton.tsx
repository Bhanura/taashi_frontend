"use client";

import { useState } from "react";
import { useModal } from "../context/ModalContext";

export default function FloatingActionButton() {
    const [isExpanded, setIsExpanded] = useState(false);
    const { openModal } = useModal();

    const handleAction = (type: "Task" | "project" | "Routine") => {
        openModal(type);
        setIsExpanded(false);
    };

    return (
        <div className="fixed bottom-4 right-8 z-40 flex flex-col items-center">
            {/* The Expanding Menu Options */}
            <div className={`flex flex-col gap-3 mb-4 tansition-all duration-300 origin-bottom ${
                isExpanded ? "scale-100 opacity-100" : "scale-0 opacity-0 pointer-events-none"
            }`}>
                <button onClick={() => handleAction("project")} className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-full shadow-lg hover:bg-purple-700 transition-colors">
                    <span className="text-sm font-semibold">New Project</span>
                </button>
                <button onClick={() => handleAction("Routine")} className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-full shadow-lg hover:bg-purple-700 transition-colors">
                    <span className="text-sm font-semibold">New Routine</span>
                </button>
                <button onClick={() => handleAction("Task")} className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-full shadow-lg hover:bg-purple-700 transition-colors">
                    <span className="text-sm font-semibold">New Task</span>
                </button>
            </div>

            {/* The Main Trigger Button */}
            <button onClick={() => setIsExpanded(!isExpanded)} className={`w-14 h-14 rounded-full shadow-xl flex items-center justify-center text-white transition-all duration-300 ${
                isExpanded ? "bg-gray-800 rotate-45" : "bg-blue-600 hover:bg-blue-700 hover:scale-105"
            }`}
            >
                {/* Simple Plus Icon */}
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                </svg>
            </button>
        </div>
    );
}