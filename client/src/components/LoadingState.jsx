const LoadingState = () => (
  <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
    <div className="relative">
      <div className="h-12 w-12 rounded-full border-4 border-indigo-100 border-t-indigo-600 animate-spin" />
      <div className="absolute inset-0 h-12 w-12 rounded-full border-4 border-transparent border-b-violet-400 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }} />
    </div>
    <p className="mt-4 text-sm font-medium text-slate-400">Loading...</p>
  </div>
);

export default LoadingState;
