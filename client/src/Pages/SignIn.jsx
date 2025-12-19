import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function SignIn() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.message || "Login failed");

      if (data?.token) localStorage.setItem("token", data.token);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md bg-neutral-900 border border-neutral-700 rounded-2xl shadow-2xl p-6 sm:p-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-white text-center mb-4 sm:mb-6">
          Welcome Back
        </h1>
        <p className="text-white/70 text-center mb-6 sm:mb-8 text-sm sm:text-base">
          Sign in to continue creating viral content 🚀
        </p>

        {error && (
          <div className="mb-4 bg-red-600 text-white text-sm sm:text-base p-2 rounded-md text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-white text-sm mb-1">
              Email or Username
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 rounded-lg bg-neutral-800 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-teal-400"
              placeholder="you@example.com"
              required
            />
          </div>

          <div>
            <label className="block text-white text-sm mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 rounded-lg bg-neutral-800 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-teal-400"
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg bg-teal-400 text-black font-semibold hover:bg-teal-300 transition-all disabled:opacity-60 text-sm sm:text-base"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="text-center text-white/70 mt-6 text-sm sm:text-base">
          Don’t have an account?{" "}
          <Link to="/" className="underline text-teal-400 font-medium">
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
}
