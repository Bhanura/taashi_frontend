import ProtectedRoute from "../../../../components/ProtectedRoute";
import LogoutButton from "../../../../components/LogoutButton";
import Link from "next/link";
import Image from "next/image";
import { ModalProvider } from "../../../../context/ModalContext";
import FloatingActionButton from "../../../../components/FloatingActionButton";
import UniversalModal from "../../../../components/UniversalModal";

export default function UserLayout({ children }: { children: React.ReactNode }) {
    return (
        <ProtectedRoute allowedRole="user">
            <ModalProvider>
                <div className="flex h-screen bg-gray-50">
                    
                    {/* 1. THE SIDEBAR */}
                    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
                        <div className="p-6 border-b border-gray-200">
                            <Image 
                                src="/taashi_logo.png" 
                                alt="Taashi Logo" 
                                width={60} 
                                height={60} 
                                className="mb-1 drop-shadow-md"
                                />
                            <h1 className="text-2xl font-bold text-blue-600">Taashi</h1>
                            <p className="text-sm text-gray-500">Private Assistant</p>
                        </div>
                        
                        <nav className="flex-1 p-4 space-y-2">
                            {/* We will add active-state styling to these later! */}
                            <Link href="/dashboard/user" className="block px-4 py-2 text-gray-700 bg-blue-50 rounded-lg hover:bg-blue-100 font-medium">
                                Today's Timeline
                            </Link>
                            <Link href="#" className="block px-4 py-2 text-gray-600 rounded-lg hover:bg-gray-100">
                                Projects & Goals
                            </Link>
                            <Link href="#" className="block px-4 py-2 text-gray-600 rounded-lg hover:bg-gray-100">
                                Routines
                            </Link>
                        </nav>

                        <div className="p-4 border-t border-gray-200">
                            <LogoutButton />
                        </div>
                    </aside>

                    {/* 2. THE MAIN CONTENT AREA */}
                    <main className="flex-1 overflow-hidden flex flex-col">
                        {/* Optional Top Header could go here */}
                        <div className="flex-1 overflow-y-auto p-8">
                            {children} {/* Next.js injects the page.tsx here! */}
                        </div>
                    </main>

                    {/* NEW: Drop the global components onto the layout */}
                    <FloatingActionButton />
                    <UniversalModal />

                </div>
            </ModalProvider>
        </ProtectedRoute>
    );
}