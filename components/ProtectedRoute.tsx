"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { jwtDecode } from "jwt-decode";

export default function ProtectedRoute({ children , allowedRole}: { children: React.ReactNode, allowedRole?: string }) {
    const router = useRouter();
    const [isAuthorized, setIsAuthorized] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem("taashi_token");

        if (!token) {
            router.push("/login");
            return;
        }

        try {
            const decoded : { sub: string; role: string; exp: number } = jwtDecode(token);

            if (decoded.exp * 1000 < Date.now()) {
                localStorage.removeItem("taashi_token");
                router.push("/login");
                return;
            }

            if (allowedRole && decoded.role !== allowedRole) {
                router.push(`/dashboard/${decoded.role}`);
                return;
            }

            setIsAuthorized(true);

        } catch (error) {
            localStorage.removeItem("taashi_token");
            router.push("/login");
        }
    }, [router, allowedRole]);

    if (!isAuthorized) {
        return <div className="min-h-screen bg-gray-50 flex items-center justify-center"> Loading... </div>
    }

    return <>{children}</>;
}
