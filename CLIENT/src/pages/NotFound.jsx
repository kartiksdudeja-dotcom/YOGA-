import { Link } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';

const NotFound = () => {
  return (
    <div style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '2rem' }}>
      <AlertCircle size={64} style={{ color: 'var(--color-primary)', marginBottom: '1rem' }} />
      <h1 style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>404</h1>
      <h2 style={{ marginBottom: '1.5rem', color: 'var(--color-text-light)' }}>Page Not Found</h2>
      <p style={{ marginBottom: '2rem', maxWidth: '400px' }}>
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>
      <Link to="/" className="btn btn-primary">Return to Homepage</Link>
    </div>
  );
};

export default NotFound;
