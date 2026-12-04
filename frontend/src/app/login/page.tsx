"use client";
import axios from "axios";
import React, { useContext, useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Appcontext } from "../../context/Appcontext";
import { motion } from "framer-motion";
import { Mail, Lock, ArrowRight, Sparkles } from "lucide-react";
import { FaGithub, FaGoogle } from "react-icons/fa6";
import { toast } from "react-toastify";
import PageWrapper from "../../components/PageWrapper";

const Login = () => {
  const { backendUrl, setToken, loadUserProfileData } = useContext(Appcontext);
  const router = useRouter();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const apiBase = (backendUrl || "").replace(/\/$/, "");
      const res = await axios.post(`${apiBase}/api/user/login`, {
        email: formData.email,
        password: formData.password,
      });

      if (res?.data?.success && res.data.token) {
        localStorage.setItem("token", res.data.token);
        setToken(res.data.token);
        if (loadUserProfileData) {
          await loadUserProfileData();
        }
        toast.success("Welcome back!");
        router.push("/");
      } else {
        toast.error(res?.data?.message || "Invalid email or password");
      }
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageWrapper>
      <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4 bg-zinc-50/50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
        <motion.div 
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-sm card-saas !p-6 shadow-sm"
        >
          <div className="text-center mb-5">
            <div className="w-9 h-9 rounded-md bg-emerald-600 dark:bg-emerald-500 text-white font-bold flex items-center justify-center mx-auto mb-3 text-base shadow-xs">
              H
            </div>
            <h2 className="text-lg font-bold text-zinc-900 dark:text-white tracking-tight">Welcome Back</h2>
            <p className="text-zinc-500 dark:text-zinc-400 text-xs mt-0.5">Sign in to your HandsOn volunteer account</p>
          </div>

          <form className="space-y-3.5" onSubmit={handleSubmit}>
            <div className="space-y-1">
              <label className="text-xs font-medium text-zinc-700 dark:text-zinc-300">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={14} />
                <input
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  className="input-saas pl-8 text-xs"
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-center text-xs">
                <label className="font-medium text-zinc-700 dark:text-zinc-300">Password</label>
                <Link href="#" className="text-zinc-500 hover:text-zinc-900 dark:hover:text-white">Forgot?</Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={14} />
                <input
                  name="password"
                  type="password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="input-saas pl-8 text-xs"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-saas btn-primary w-full text-xs"
            >
              {loading ? "Authenticating..." : (
                <>
                  <span>Sign In</span>
                  <ArrowRight size={14} />
                </>
              )}
            </button>
          </form>

          <div className="text-center text-xs pt-4">
            <p className="text-zinc-500 dark:text-zinc-400">
              Don&apos;t have an account?{" "}
              <Link href="/signup" className="text-emerald-600 dark:text-emerald-400 font-semibold hover:underline">
                Create one
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </PageWrapper>
  );
};

export default Login;
