import { ArrowRight, Clock, Signal, UserRound } from "lucide-react";
import { Link } from "react-router-dom";

const levelColors = {
  Beginner: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Intermediate: "bg-amber-50 text-amber-700 ring-amber-200",
  Advanced: "bg-rose-50 text-rose-700 ring-rose-200",
};

const CourseCard = ({ course, showManage = false, onDelete }) => (
  <article className="group card card-hover overflow-hidden">
    <Link to={`/courses/${course._id}`} className="block">
      <div className="aspect-[16/10] overflow-hidden bg-slate-100">
        <img
          src={course.imageUrl}
          alt={course.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
    </Link>
    <div className="space-y-4 p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-2">
          <span className="inline-block rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-indigo-600">
            {course.category}
          </span>
          <Link to={`/courses/${course._id}`}>
            <h3 className="line-clamp-2 text-lg font-bold text-slate-900 transition-colors group-hover:text-indigo-600">
              {course.title}
            </h3>
          </Link>
        </div>
        <span className="shrink-0 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 px-3 py-1.5 text-sm font-bold text-white shadow-sm">
          ₹{course.price}
        </span>
      </div>

      <p className="line-clamp-2 text-sm leading-6 text-slate-500">
        {course.description}
      </p>

      <div className="grid gap-2 text-xs text-slate-500 sm:grid-cols-3">
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-50 px-2.5 py-1.5">
          <UserRound size={14} className="text-slate-400" />
          {course.instructor}
        </span>
        <span className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 ring-1 ${levelColors[course.level] || "bg-slate-50 text-slate-600 ring-slate-200"}`}>
          <Signal size={14} />
          {course.level}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-50 px-2.5 py-1.5">
          <Clock size={14} className="text-slate-400" />
          {course.duration}
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <Link to={`/courses/${course._id}`} className="btn-secondary !py-2 !px-4 text-xs">
          View Details
          <ArrowRight size={14} />
        </Link>
        {showManage && (
          <div className="flex gap-2">
            <Link to={`/admin/courses/${course._id}/edit`} className="btn-secondary !py-2 !px-4 text-xs">
              Edit
            </Link>
            <button
              type="button"
              onClick={() => onDelete(course._id)}
              className="inline-flex items-center rounded-xl bg-red-500 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:bg-red-600 hover:shadow-md"
            >
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  </article>
);

export default CourseCard;
