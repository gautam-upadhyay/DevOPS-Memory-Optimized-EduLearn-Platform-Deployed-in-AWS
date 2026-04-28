import { Plus, RefreshCw, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { getErrorMessage } from "../api.js";
import CourseCard from "../components/CourseCard.jsx";
import EmptyState from "../components/EmptyState.jsx";
import ErrorState from "../components/ErrorState.jsx";
import LoadingState from "../components/LoadingState.jsx";

const AdminDashboard = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadCourses = async () => {
    setLoading(true);
    setError("");

    try {
      const { data } = await api.get("/courses");
      setCourses(data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCourses();
  }, []);

  const handleDelete = async (courseId) => {
    const confirmed = window.confirm("Delete this course?");
    if (!confirmed) return;

    try {
      await api.delete(`/courses/${courseId}`);
      setCourses((current) => current.filter((course) => course._id !== courseId));
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  return (
    <section className="container-page py-10">
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <div className="inline-flex items-center gap-2 rounded-lg bg-emerald-100 px-3 py-1 text-sm font-bold text-emerald-800">
            <ShieldCheck size={16} />
            Admin workspace
          </div>
          <h1 className="mt-3 text-3xl font-black text-zinc-950">Course management</h1>
          <p className="mt-2 max-w-2xl text-zinc-600">
            Add, edit, and remove marketplace courses from one operational view.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn-secondary" onClick={loadCourses}>
            <RefreshCw size={16} />
            Refresh
          </button>
          <Link to="/admin/courses/new" className="btn-primary">
            <Plus size={16} />
            Add course
          </Link>
        </div>
      </div>

      {error && <ErrorState message={error} />}
      {loading && <LoadingState />}
      {!loading && !error && courses.length === 0 && (
        <EmptyState title="No courses yet" message="Create the first course to open the marketplace." />
      )}
      {!loading && !error && courses.length > 0 && (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {courses.map((course) => (
            <CourseCard
              key={course._id}
              course={course}
              showManage
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default AdminDashboard;
