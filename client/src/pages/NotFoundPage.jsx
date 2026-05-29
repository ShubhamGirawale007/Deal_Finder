import { Link } from 'react-router-dom';

const NotFoundPage = () => (
  <section className="page-shell grid min-h-[calc(100vh-4rem)] place-items-center py-10">
    <div className="max-w-lg text-center">
      <p className="text-sm font-bold uppercase text-brand-700 dark:text-brand-100">404</p>
      <h1 className="mt-2 text-4xl font-black">This deal slipped away</h1>
      <p className="mt-3 text-slate-500 dark:text-slate-400">
        The page you are looking for does not exist, or the product listing has expired.
      </p>
      <Link to="/" className="btn-primary mt-6">
        Back to home
      </Link>
    </div>
  </section>
);

export default NotFoundPage;
