"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
    const router = useRouter();
    const [form, setForm] = useState({
        nama: "",
        nrp: "",
        email: "",
        password: "",
    });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        const res = await fetch("/api/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
        });

        const data = await res.json();

        if (!res.ok) {
            setError(data.message || "Gagal registrasi");
            setLoading(false);
        } else {
            router.push("/login");
        }
    };

    return (
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-4">
            <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full" />
            <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full" />

            <div className="relative w-full max-w-md rounded-2xl bg-slate-900/80 p-8 backdrop-blur">
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className="mb-2 text-center">
                        <p className="font-mono text-xs tracking-[0.3em] text-cyan-400">
                            UKM CYBER SECURITY ITS
                        </p>
                        <h1 className="mt-2 text-3xl font-bold text-white md:text-4xl">
                            Register As Member
                        </h1>
                    </div>

                    {error && (
                        <p className="rounded-lg bg-red-500/50 px-3 py-2 text-sm text-red-400">
                            {error}
                        </p>
                    )}

                    <label className="font-mono text-sm text-white">
                        Name
                    </label>
                    <input
                        type="text"
                        required
                        value={form.nama}
                        onChange={(e) => setForm({ ...form, nama: e.target.value })}
                        placeholder="Example: Ayanokouji Kiyotaka"
                        className="rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 font-mono text-emerald-300 placeholder-slate-600 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/30"
                    />

                    <label className="font-mono text-sm text-white">NRP</label>
                    <input
                        type="text"
                        required
                        value={form.nrp}
                        onChange={(e) => setForm({ ...form, nrp: e.target.value })}
                        placeholder="Example: 5025261999"
                        className="rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 font-mono text-emerald-300 placeholder-slate-600 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/30"
                    />

                    <label className="font-mono text-sm text-white">Email</label>
                    <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="johndoe123@example.com"
                        className="rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 font-mono text-emerald-300 placeholder-slate-600 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/30"
                    />

                    <label className="font-mono text-sm text-white">Password</label>
                    <input
                        type="password"
                        required
                        value={form.password}
                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                        placeholder="Create the most strong password ever"
                        className="rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 font-mono text-emerald-300 placeholder-slate-600 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/30"
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        className="cursor-pointer mt-2 rounded-lg bg-white px-4 py-2.5 font-mono font-semibold text-slate-950 transition hover:scale-101 active:scale-100 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {loading ? "Proccesing..." : "Register"}
                    </button>

                    <p className="text-center font-mono text-sm text-slate-400">
                        Already have an account?{" "}
                        <a href="/login" className="text-cyan-400 hover:underline">
                            Login here
                        </a>
                    </p>
                </form>
            </div>
        </div>
    )
}