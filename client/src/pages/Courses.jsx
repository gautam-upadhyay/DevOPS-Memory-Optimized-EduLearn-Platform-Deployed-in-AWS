import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api, { getErrorMessage } from "../api.js";
import CourseCard from "../components/CourseCard.jsx";
import EmptyState from "../components/EmptyState.jsx";
import ErrorState from "../components/ErrorState.jsx";
import LoadingState from "../components/LoadingState.jsx";

const Courses = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSearch = searchParams.get("search") || "";
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState(initialSearch);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadCourses = async () => {
      setLoading(true);
      setError("");

      try {
        const { data } = await api.get("/courses", {
          params: { search: searchParams.get("search") || undefined },
        });
        setCourses(data);
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };

    loadCourses();
  }, [searchParams]);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSearchParams(search ? { search } : {});
  };

  return (
    <section className="container-page py-10">
      <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl font-black text-zinc-950">Explore courses</h1>
          <p className="mt-2 max-w-2xl text-zinc-600">
            Search by title, category, or instructor to find the right next step.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="flex w-full gap-2 md:max-w-md">
          <label className="sr-only" htmlFor="course-search">
            Search courses
          </label>
          <input
            id="course-search"
            className="field"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search design, cloud, data..."
          />
          <button type="submit" className="btn-primary">
            <Search size={18} />
            Search
          </button>
        </form>
      </div>

      {error && <ErrorState message={error} />}
      {loading && <LoadingState />}
      {!loading && !error && courses.length === 0 && (
        <EmptyState title="No courses found" message="Try another keyword or check back after new courses are added." />
      )}
      {!loading && !error && courses.length > 0 && (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {courses.map((course) => (
            <CourseCard key={course._id} course={course} />
          ))}
        </div>
      )}
    </section>
  );
};

export default Courses;

