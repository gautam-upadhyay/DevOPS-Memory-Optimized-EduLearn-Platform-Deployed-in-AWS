import { Save } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api, { getErrorMessage } from "../api.js";
import ErrorState from "../components/ErrorState.jsx";

const emptyForm = {
  title: "",
  description: "",
  category: "",
  instructor: "",
  price: "",
  level: "Beginner",
  duration: "",
  imageUrl: "",
};

const fallbackImage =
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80";

const CourseForm = ({ mode }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(mode === "edit");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (mode !== "edit") return;

    const loadCourse = async () => {
      setLoading(true);

      try {
        const { data } = await api.get(`/courses/${id}`);
        setForm({
          title: data.title,
          description: data.description,
          category: data.category,
          instructor: data.instructor,
          price: data.price,
          level: data.level,
          duration: data.duration,
          imageUrl: data.imageUrl,
        });
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };

    loadCourse();
  }, [id, mode]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");

    const payload = {
      ...form,
      price: Number(form.price),
      imageUrl: form.imageUrl || fallbackImage,
    };

    try {
      if (mode === "edit") {
        await api.put(`/courses/${id}`, payload);
      } else {
        await api.post("/courses", payload);
      }

      navigate("/admin");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="container-page py-10">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-black text-zinc-950">
          {mode === "edit" ? "Edit course" : "Add new course"}
        </h1>
        <p className="mt-2 text-zinc-600">
          Keep course information clear, searchable, and ready for learners.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5 rounded-lg border border-zinc-200 bg-white p-6 shadow-sm"
        >
          {error && <ErrorState message={error} />}
          {loading ? (
            <div className="h-72 animate-pulse rounded-lg bg-zinc-100" />
          ) : (
            <>
              <div className="grid gap-5 md:grid-cols-2">
                <label className="space-y-2">
                  <span className="label">Title</span>
                  <input
                    className="field"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    required
                  />
                </label>
                <label className="space-y-2">
                  <span className="label">Category</span>
                  <input
                    className="field"
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    required
                  />
                </label>
                <label className="space-y-2">
                  <span className="label">Instructor</span>
                  <input
                    className="field"
                    name="instructor"
                    value={form.instructor}
                    onChange={handleChange}
                    required
                  />
                </label>
                <label className="space-y-2">
                  <span className="label">Price (₹)</span>
                  <input
                    className="field"
                    name="price"
                    type="number"
                    min="0"
                    value={form.price}
                    onChange={handleChange}
                    required
                  />
                </label>
                <label className="space-y-2">
                  <span className="label">Level</span>
                  <select
                    className="field"
                    name="level"
                    value={form.level}
                    onChange={handleChange}
                  >
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>
                </label>
                <label className="space-y-2">
                  <span className="label">Duration</span>
                  <input
                    className="field"
                    name="duration"
                    placeholder="8 hours"
                    value={form.duration}
                    onChange={handleChange}
                    required
                  />
                </label>
              </div>

              <label className="space-y-2">
                <span className="label">Image URL</span>
                <input
                  className="field"
                  name="imageUrl"
                  value={form.imageUrl}
                  onChange={handleChange}
                  placeholder={fallbackImage}
                />
              </label>

              <label className="space-y-2">
                <span className="label">Description</span>
                <textarea
                  className="field min-h-36 resize-y"
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  required
                />
              </label>

              <button type="submit" className="btn-primary w-full" disabled={saving}>
                <Save size={18} />
                {saving ? "Saving..." : "Save course"}
              </button>
            </>
          )}
        </form>
      </div>
    </section>
  );
};

export default CourseForm;

