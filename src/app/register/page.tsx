"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import api from "../../../lib/axios";
import { jwtDecode } from "jwt-decode";

export default function RegisterPage() {

    const router = useRouter();

    const [formData, setFormData] = useState({
        first_name: "",
        last_name: "",
        email: "",
        password: "",
        confirm_password: "",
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

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({...formData, [e.target.name]: e.target.value});
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMessage("");

        if (formData.password !== formData.confirm_password) {
            setErrorMessage("Passwords do not match. Please try again.");
            return;
        }

        if (!formData.first_name || !formData.last_name || !formData.email || !formData.password) {
            setErrorMessage("All fields are required. Please fill them out.");
            return;
        }

        if (formData.password.length < 6) {
            setErrorMessage("Password must be at least 6 characters long.");
            return;
        }

        if (!/\S+@\S+\.\S+/.test(formData.email)) {
            setErrorMessage("Please enter a valid email address.");
            return;
        }

        try {
            await api.post("/api/auth/register", formData);

            router.push("/login");
        } catch (error: any) {
            console.error("Registration error:", error);
            if (error.response && error.response.data.detail){
                setErrorMessage(error.response.data.detail);
            } else {
                setErrorMessage("Something went wrong. Please try again.");
            }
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
            <div className="relative z-20 bg-white/60 backdrop-blur-md p-8 rounded-xl shadow-2xl w-full max-w-md border border-white/20">
                {/* Logo and Title Section */}
                <div className="flex flex-row items-center mb-6">
                    <Image 
                        src="/taashi_logo.png" 
                        alt="Taashi Logo" 
                        width={60} 
                        height={60} 
                        className="mb-1 drop-shadow-md"
                    />
                    <h1 className="text-2xl font-bold text-center text-blue-700">
                        Create Your Taashi Account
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

                    {/* First and Last Name Row */}
                    <div className="flex gap-4">
                        <div className="w-1/2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                            <input
                                type="text"
                                name="first_name"
                                placeholder="First Name"
                                value={formData.first_name}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" 
                            />
                        </div>
                        <div className="w-1/2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                            <input
                                type="text"
                                name="last_name"
                                placeholder="Last Name"
                                value={formData.last_name}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" 
                            />
                        </div>
                    </div>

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

                    {/* Confirm Password Box */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
                        <input
                            type="password"
                            name="confirm_password"
                            placeholder="********"
                            value={formData.confirm_password}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                        />
                    </div>

                    {/* Submit Button */}
                    <button 
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition duration-200 mt-4">
                            Create Account
                    </button>
                </form>

                {/* Link back to login page */}
                <p className="text-center text-sm text-gray-600 mt-6">
                    Already have an account? <a href="/login" className="text-blue-600 hover:underline">Log in here</a>.
                </p>
            </div>
        </main>
    );
}