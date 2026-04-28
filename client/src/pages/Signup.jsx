import { UserPlus } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getErrorMessage } from "../api.js";
import ErrorState from "../components/ErrorState.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const Signup = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    adminCode: "",
  });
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
      const payload = {
        name: form.name,
        email: form.email,
        password: form.password,
        adminCode: form.adminCode || undefined,
      };
      const user = await register(payload);
      navigate(user.role === "admin" ? "/admin" : "/dashboard", { replace: true });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="container-page grid min-h-[calc(100vh-4rem)] items-center py-10">
      <div className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-soft md:grid-cols-[1.1fr_0.9fr]">
        <form onSubmit={handleSubmit} className="space-y-5 p-6 sm:p-10">
          <div>
            <h1 className="text-3xl font-black text-zinc-950">Create account</h1>
            <p className="mt-2 text-zinc-600">
              Join the marketplace and start building your course library.
            </p>
          </div>
          {error && <ErrorState message={error} />}
          <label className="space-y-2">
            <span className="label">Name</span>
            <input
              className="field"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </label>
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
              minLength="6"
              value={form.password}
              onChange={handleChange}
              required
            />
          </label>
          <label className="space-y-2">
            <span className="label">Admin invite code</span>
            <input
              className="field"
              name="adminCode"
              value={form.adminCode}
              onChange={handleChange}
              placeholder="Optional"
            />
          </label>
          <button type="submit" className="btn-primary w-full" disabled={loading}>
            <UserPlus size={18} />
            {loading ? "Creating..." : "Create account"}
          </button>
          <p className="text-center text-sm text-zinc-600">
            Already have an account?{" "}
            <Link className="font-bold text-emerald-700 hover:text-emerald-800" to="/login">
              Login
            </Link>
          </p>
        </form>
        <div
          className="hidden bg-cover bg-center md:block"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80')",
          }}
        />
      </div>
    </section>
  );
};

export default Signup;
