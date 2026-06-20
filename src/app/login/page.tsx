"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import api from "../../../lib/axios";
import { jwtDecode } from "jwt-decode";

export default function LoginPage() {

    const router = useRouter();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    })

    useEffect(() => {
        const token = localStorage.getItem("taashi_token");

        if (token) {
            try {
                const decoded: { sub: string; role: string; exp: number } = jwtDecode(token);

                if (decoded.exp * 1000 > Date.now()) {
                    if (decoded.role === "admin") {
                        router.push("/dashboard/admin");
                    } else {
                        router.push("/dashboard/user");
                    }
                } else {
                    localStorage.removeItem("taashi_token");
                }
            } catch (error) {
                localStorage.removeItem("taashi_token");
            }
        }
    }, [router]); 


    const [errorMessage, setErrorMessage] = useState("");
    const [loading, setIsLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({...formData, [e.target.name]: e.target.value});
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMessage("");
        setIsLoading(true);

        if (formData.password.length < 6) {
            setErrorMessage("Password must be at least 6 characters long.");
            return;
        }

        if (!/\S+@\S+\.\S+/.test(formData.email)) {
            setErrorMessage("Please enter a valid email address.");
            return;
        }

        try {
            const params = new URLSearchParams();
            params.append("username", formData.email)
            params.append("password", formData.password)

            const response = await api.post("/api/auth/login", params, {
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded"
                }
            });

            const token = response.data.access_token;
            localStorage.setItem("taashi_token", token);

            interface DecodedToken {
                sub: string;
                role: string;
                exp: number;
            }

            const decoded: DecodedToken = jwtDecode(token);

            if (decoded.role === "admin") {
                router.push("/dashboard/admin");
            } else {
                router.push("/dashboard/user");
            }

        } catch (error: any) {
            console.error("Login error:", error);
            if (error.response && error.response.data.detail){
                setErrorMessage(error.response.data.detail);
            } else {
                setErrorMessage("Something went wrong. Please try again.");
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <main className="relative min-h-screen flex items-center justify-center p-4">
            {/* The Background Image Layer */}
            <div className="absolute inset-0 z-0 bg-cover bg-center"
                style={{ backgroundImage: "url('/taashi_background.jpg')" }}></div>

            {/* The Overlay Layer: Adds darkness (bg-black/50) and a blur effect */}
            <div className="absolute inset-0 z-10 bg-black/50 backdrop-blur-sm"></div>

            {/* Main White Card Container */}
            <div className="relative z-20 bg-white/60 backdrop-blur-md p-8 rounded-xl shadow-2xl w-full max-w-md border border-white/20 items-center">
                {/* Logo and Title Section */}
                <div className="flex flex-row mb-6">
                    <Image 
                        src="/taashi_logo.png" 
                        alt="Taashi Logo" 
                        width={60} 
                        height={60} 
                        className="mb-1 drop-shadow-md"
                    />
                    <h1 className="text-2xl font-bold text-blue-700 whitespace-nowrap">
                        Log In to Your Taashi Account
                    </h1>
                </div>
                
                {/* If there's an error, show it in a red box */}
                {errorMessage && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4 text-sm text-center">
                        {errorMessage}
                    </div>
                )}

                {/* The Form */}
                <form onSubmit={handleSubmit} className="space-y-4">

                    {/* Email Box */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input
                            type="email"
                            name="email"
                            placeholder="assistnt@taashi.com"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />
                    </div>

                    {/* Password Box */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                        <input
                            type="password"
                            name="password"
                            placeholder="********"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />
                        <p className="text-xs text-gray-500 mt-1">Must be at least 6 characters.</p>
                    </div>

                    {/* Submit Button */}
                    <button 
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition duration-200 mt-4">
                            Log In
                    </button>
                </form>

                {/* Link back to Register page */}
                <p className="text-center text-sm text-gray-600 mt-6">
                    New to Taashi? <a href="/register" className="text-blue-600 hover:underline">Register here</a>.
                </p>
            </div>
        </main>
    );
}