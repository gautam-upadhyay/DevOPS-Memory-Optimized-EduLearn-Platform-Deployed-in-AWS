import { BookOpenCheck, Clock, UserRound } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { getErrorMessage } from "../api.js";
import EmptyState from "../components/EmptyState.jsx";
import ErrorState from "../components/ErrorState.jsx";
import LoadingState from "../components/LoadingState.jsx";

const Dashboard = () => {
  const [courses, setCourses] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDashboard = async () => {
      setLoading(true);

      try {
        const { data } = await api.get("/users/dashboard");
        setUser(data.user);
        setCourses(data.purchasedCourses);
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  return (
    <section className="container-page py-10">
      <div className="mb-8 rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-bold uppercase text-emerald-700">
          Learner dashboard
        </p>
        <h1 className="mt-2 text-3xl font-black text-zinc-950">
          {user ? `Welcome back, ${user.name}` : "Your courses"}
        </h1>
        <p className="mt-2 max-w-2xl text-zinc-600">
          Continue with the courses you have purchased and keep your learning organized.
        </p>
      </div>

      {error && <ErrorState message={error} />}
      {loading && <LoadingState />}
      {!loading && !error && courses.length === 0 && (
        <EmptyState
          title="No purchased courses"
          message="Browse the marketplace and enroll in a course to see it here."
        />
      )}
      {!loading && !error && courses.length > 0 && (
        <div className="grid gap-4">
          {courses.map((course) => (
            <Link
              key={course._id}
              to={`/courses/${course._id}`}
              className="grid gap-4 rounded-lg border border-zinc-200 bg-white p-4 shadow-sm transition hover:border-emerald-300 hover:shadow-soft md:grid-cols-[180px_1fr_auto]"
            >
              <img
                src={course.imageUrl}
                alt={course.title}
                className="h-36 w-full rounded-lg object-cover md:h-full"
              />
              <div>
                <span className="rounded-lg bg-emerald-100 px-3 py-1 text-xs font-bold uppercase text-emerald-800">
                  {course.category}
                </span>
                <h2 className="mt-3 text-xl font-bold text-zinc-950">{course.title}</h2>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-zinc-600">
                  {course.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-3 text-sm text-zinc-600">
                  <span className="inline-flex items-center gap-1.5">
                    <UserRound size={16} />
                    {course.instructor}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock size={16} />
                    {course.duration}
                  </span>
                </div>
              </div>
              <div className="flex items-center text-emerald-700">
                <BookOpenCheck size={28} />
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
};

export default Dashboard;
