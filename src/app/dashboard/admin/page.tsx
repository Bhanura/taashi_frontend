"use client";

import LogoutButton from "../../../../components/LogoutButton";

export default function AdminDashboard() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-100 to-blue-300">
            <h1 className="text-4xl font-bold text-gray-800">Welcome to Admin Dashboard!</h1>
            <div className="absolute top-4 right-4">
                <LogoutButton />
            </div>
        </div>
    );
}