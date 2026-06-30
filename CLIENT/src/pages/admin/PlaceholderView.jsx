import { AlertCircle } from 'lucide-react';

const PlaceholderView = ({ title }) => {
  return (
    <div className="animate-fade-in" style={{ 
      backgroundColor: 'white', 
      padding: '3rem', 
      borderRadius: 'var(--radius-lg)', 
      border: '1px solid var(--color-border)',
      textAlign: 'center',
      minHeight: '400px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <AlertCircle size={48} style={{ color: 'var(--color-primary-light)', marginBottom: '1rem' }} />
      <h2 style={{ marginBottom: '0.5rem' }}>{title} Management</h2>
      <p style={{ color: 'var(--color-text-light)', maxWidth: '400px' }}>
        The {title} module is currently being connected to the backend CRM. This interface will be available shortly.
      </p>
    </div>
  );
};

export default PlaceholderView;
