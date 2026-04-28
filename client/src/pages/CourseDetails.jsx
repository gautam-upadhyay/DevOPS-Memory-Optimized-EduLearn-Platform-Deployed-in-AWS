import { ArrowLeft, BookOpenCheck, Clock, Signal, UserRound } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api, { getErrorMessage } from "../api.js";
import ErrorState from "../components/ErrorState.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const CourseDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [buying, setBuying] = useState(false);
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const loadCourse = async () => {
      setLoading(true);
      setError("");

      try {
        const { data } = await api.get(`/courses/${id}`);
        setCourse(data);
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };

    loadCourse();
  }, [id]);

  const handleBuy = async () => {
    if (!user) {
      navigate("/login", { state: { from: `/courses/${id}` } });
      return;
    }

    setBuying(true);
    setError("");
    setSuccess("");

    try {
      const { data } = await api.post(`/courses/${id}/buy`);
      setSuccess(data.message);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBuying(false);
    }
  };

  if (loading) {
    return (
      <section className="container-page py-10">
        <div className="h-[520px] animate-pulse rounded-lg bg-white" />
      </section>
    );
  }

  if (error && !course) {
    return (
      <section className="container-page py-10">
        <ErrorState message={error} />
      </section>
    );
  }

  return (
    <section className="container-page py-10">
      <Link to="/courses" className="btn-secondary">
        <ArrowLeft size={16} />
        Back to courses
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-sm">
          <img
            src={course.imageUrl}
            alt={course.title}
            className="h-72 w-full object-cover md:h-[420px]"
          />
          <div className="space-y-5 p-6">
            <span className="rounded-lg bg-emerald-100 px-3 py-1 text-sm font-bold text-emerald-800">
              {course.category}
            </span>
            <h1 className="text-3xl font-black text-zinc-950 md:text-4xl">
              {course.title}
            </h1>
            <p className="leading-7 text-zinc-600">{course.description}</p>
          </div>
        </div>

        <aside className="h-fit rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-bold uppercase text-zinc-500">
            Enrollment
          </p>
          <div className="mt-3 flex items-end justify-between gap-4">
            <div>
              <p className="text-4xl font-black text-zinc-950">₹{course.price}</p>
              <p className="mt-1 text-sm text-zinc-500">Lifetime course access</p>
            </div>
            <BookOpenCheck className="text-emerald-600" size={38} />
          </div>

          <div className="mt-6 grid gap-3 text-sm text-zinc-700">
            <span className="flex items-center gap-2 rounded-lg bg-zinc-50 p-3">
              <UserRound size={18} />
              Instructor: {course.instructor}
            </span>
            <span className="flex items-center gap-2 rounded-lg bg-zinc-50 p-3">
              <Signal size={18} />
              Level: {course.level}
            </span>
            <span className="flex items-center gap-2 rounded-lg bg-zinc-50 p-3">
              <Clock size={18} />
              Duration: {course.duration}
            </span>
          </div>

          {error && <div className="mt-5"><ErrorState message={error} /></div>}
          {success && (
            <div className="mt-5 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-800">
              {success}
            </div>
          )}

          <button
            type="button"
            className="btn-primary mt-6 w-full"
            onClick={handleBuy}
            disabled={buying}
          >
            <BookOpenCheck size={18} />
            {buying ? "Enrolling..." : "Buy and enroll"}
          </button>
        </aside>
      </div>
    </section>
  );
};

export default CourseDetails;
