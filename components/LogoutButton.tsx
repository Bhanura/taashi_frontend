"use client";
import { useRouter } from "next/navigation";

export default function LogoutButton() {

    const router = useRouter();

    const handleLogout = () => {
        localStorage.removeItem("taashi_token");
        router.push("/");
    }

    return (
        <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-6 rounded-lg shadow-md transition duration-200"
        >
            Logout
        </button>
    );
}