import { Link } from 'react-router-dom';
import Button from '../components/common/Button.jsx';

export default function NotFoundPage() {
  return (
    <section className="flex min-h-screen items-center bg-section">
      <div className="container-luxury text-center">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold">404</p>
        <h1 className="mt-3 font-heading text-4xl font-extrabold">Page not found</h1>
        <p className="mx-auto mt-4 max-w-md text-slate-600">
          The page you are looking for is not available in the Somnera frontend.
        </p>
        <Link to="/" className="mt-8 inline-flex">
          <Button variant="gold">Back to Home</Button>
        </Link>
      </div>
    </section>
  );
}
