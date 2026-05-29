const EmptyState = ({ title, message, action }) => (
  <div className="surface p-8 text-center">
    <h2 className="text-xl font-black">{title}</h2>
    <p className="mx-auto mt-2 max-w-xl text-sm text-slate-500 dark:text-slate-400">{message}</p>
    {action && <div className="mt-5">{action}</div>}
  </div>
);

export default EmptyState;
