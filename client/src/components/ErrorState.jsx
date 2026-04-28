import { AlertCircle } from "lucide-react";

const ErrorState = ({ message = "Something went wrong" }) => (
  <div className="flex items-start gap-3 rounded-2xl border border-red-100 bg-gradient-to-r from-red-50 to-rose-50 p-4 animate-fade-in">
    <AlertCircle size={20} className="mt-0.5 shrink-0 text-red-500" />
    <p className="text-sm font-medium text-red-700">{message}</p>
  </div>
);

export default ErrorState;
