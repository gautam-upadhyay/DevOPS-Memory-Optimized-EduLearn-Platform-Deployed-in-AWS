import { ArrowRight, BookOpen, Search, ShieldCheck, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api.js";
import CourseCard from "../components/CourseCard.jsx";

const heroImage =
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80";

const Home = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [featuredCourses, setFeaturedCourses] = useState([]);

  useEffect(() => {
    const loadFeaturedCourses = async () => {
      try {
        const { data } = await api.get("/courses");
        setFeaturedCourses(data.slice(0, 3));
      } catch {
        setFeaturedCourses([]);
      }
    };

    loadFeaturedCourses();
  }, []);

  const handleSearch = (event) => {
    event.preventDefault();
    navigate(search ? `/courses?search=${encodeURIComponent(search)}` : "/courses");
  };

  return (
    <>
      <section className="relative overflow-hidden bg-zinc-950 text-white">
        <img
          src={heroImage}
          alt="Students learning together"
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-zinc-950/55" />
        <div className="container-page relative grid min-h-[560px] items-center py-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-lg bg-white/12 px-3 py-1 text-sm font-semibold ring-1 ring-white/20">
              <Sparkles size={16} />
              Practical courses for modern teams
            </div>
            <h1 className="mt-5 text-4xl font-black leading-tight md:text-6xl">
              EduLearn Course Marketplace
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-100">
              Discover, buy, and manage skill-building courses across design,
              cloud, data, engineering, and business.
            </p>
            <form
              onSubmit={handleSearch}
              className="mt-8 flex max-w-2xl flex-col gap-3 rounded-lg bg-white p-2 shadow-soft sm:flex-row"
            >
              <label className="sr-only" htmlFor="home-search">
                Search courses
              </label>
              <input
                id="home-search"
                className="min-h-12 flex-1 rounded-lg border-0 px-4 text-zinc-950 outline-none"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search courses by title or category"
              />
              <button type="submit" className="btn-primary min-h-12">
                <Search size={18} />
                Search
              </button>
            </form>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/courses" className="btn-primary">
                Browse courses
                <ArrowRight size={18} />
              </Link>
              <Link to="/signup" className="btn-secondary">
                Create account
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-12">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ["Curated catalog", "Focused lessons across practical career tracks.", BookOpen],
            ["Secure enrollment", "Purchased courses stay connected to each learner profile.", ShieldCheck],
            ["Admin workspace", "Course operations stay clear for marketplace owners.", Sparkles],
          ].map(([title, copy, Icon]) => (
            <div key={title} className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                <Icon size={22} />
              </div>
              <h2 className="mt-4 text-lg font-bold text-zinc-950">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-zinc-600">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page pb-14">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-bold uppercase text-emerald-700">
              Marketplace
            </p>
            <h2 className="mt-2 text-3xl font-black text-zinc-950">Latest courses</h2>
          </div>
          <Link to="/courses" className="btn-secondary">
            View all
            <ArrowRight size={16} />
          </Link>
        </div>

        {featuredCourses.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {featuredCourses.map((course) => (
              <CourseCard key={course._id} course={course} />
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-zinc-200 bg-white p-8 text-center shadow-sm">
            <h3 className="text-xl font-bold text-zinc-950">Courses will appear here</h3>
            <p className="mt-2 text-zinc-600">
              Admins can add the first course from the admin dashboard.
            </p>
          </div>
        )}
      </section>
    </>
  );
};

export default Home;
