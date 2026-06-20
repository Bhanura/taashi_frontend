"use client";
import { useEffect } from "react";
import { jwtDecode } from "jwt-decode";
import { useRouter } from "next/navigation";

export default function Home() {

  const router = useRouter();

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

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold text-blue-600">
        Welcome to Taashi
      </h1>
      <p className="text-gray-600">
        Your Private AI Assistant
      </p>

        <button
          onClick={() => router.push("/login")}
          className="mt-6 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg shadow-md transition duration-200"
        >
          Login
        </button>
        <p className="text-center text-sm text-gray-600 mt-2">
          New to Taashi? <a href="/register" className="text-blue-600 hover:underline">Register here</a>.
        </p>
      
    </main>
  );
}