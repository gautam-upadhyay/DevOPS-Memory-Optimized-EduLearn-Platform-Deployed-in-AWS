import { LogIn } from "lucide-react";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { getErrorMessage } from "../api.js";
import ErrorState from "../components/ErrorState.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const user = await login(form);
      const fallback = user.role === "admin" ? "/admin" : "/dashboard";
      navigate(location.state?.from || fallback, { replace: true });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="container-page grid min-h-[calc(100vh-4rem)] items-center py-10">
      <div className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-soft md:grid-cols-[0.9fr_1.1fr]">
        <div
          className="hidden bg-cover bg-center md:block"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80')",
          }}
        />
        <form onSubmit={handleSubmit} className="space-y-5 p-6 sm:p-10">
          <div>
            <h1 className="text-3xl font-black text-zinc-950">Login</h1>
            <p className="mt-2 text-zinc-600">Access your learner or admin dashboard.</p>
          </div>
          {error && <ErrorState message={error} />}
          <label className="space-y-2">
            <span className="label">Email</span>
            <input
              className="field"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </label>
          <label className="space-y-2">
            <span className="label">Password</span>
            <input
              className="field"
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </label>
          <button type="submit" className="btn-primary w-full" disabled={loading}>
            <LogIn size={18} />
            {loading ? "Logging in..." : "Login"}
          </button>
          <p className="text-center text-sm text-zinc-600">
            New here?{" "}
            <Link className="font-bold text-emerald-700 hover:text-emerald-800" to="/signup">
              Create an account
            </Link>
          </p>
        </form>
      </div>
    </section>
  );
};

export default Login;
