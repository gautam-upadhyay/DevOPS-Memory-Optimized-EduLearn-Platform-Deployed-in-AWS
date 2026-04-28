import { PackageSearch } from "lucide-react";

const EmptyState = ({ title = "Nothing here yet", message = "" }) => (
  <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 py-16 text-center animate-fade-in">
    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-100 to-violet-100 text-indigo-500 animate-float">
      <PackageSearch size={28} />
    </div>
    <h3 className="mt-5 text-lg font-bold text-slate-900">{title}</h3>
    {message && <p className="mt-2 max-w-sm text-sm text-slate-500">{message}</p>}
  </div>
);

export default EmptyState;
