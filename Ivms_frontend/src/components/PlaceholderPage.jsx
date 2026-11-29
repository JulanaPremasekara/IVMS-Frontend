import React from 'react';

const PlaceholderPage = ({ title, icon, description }) => {
  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>{icon} {title}</h1>
        <p style={styles.subtitle}>{description}</p>
      </div>

      <div style={styles.content}>
        <div style={styles.placeholder}>
          <div style={styles.icon}>{icon}</div>
          <h2 style={styles.placeholderTitle}>{title}</h2>
          <p style={styles.placeholderText}>Coming Soon</p>
          <p style={styles.placeholderSubtext}>This section is under development</p>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    flex: 1,
    padding: '0',
    overflowY: 'auto',
    backgroundColor: 'transparent',
  },
  header: {
    marginBottom: '30px',
  },
  title: {
    fontSize: '32px',
    fontWeight: 'bold',
    color: '#0f172a',
    margin: '0 0 8px 0',
  },
  subtitle: {
    color: '#64748b',
    fontSize: '14px',
    margin: '0',
  },
  content: {
    backgroundColor: 'white',
    borderRadius: '14px',
    padding: '60px 20px',
    border: '1px solid #e2e8f0',
    boxShadow: '0 1px 3px rgba(15,23,42,0.06)',
    textAlign: 'center',
  },
  placeholder: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: '64px',
    marginBottom: '20px',
  },
  placeholderTitle: {
    fontSize: '24px',
    fontWeight: '600',
    color: '#1e293b',
    margin: '0 0 10px 0',
  },
  placeholderText: {
    fontSize: '16px',
    color: '#475569',
    fontWeight: '500',
    margin: '0',
  },
  placeholderSubtext: {
    fontSize: '13px',
    color: '#64748b',
    margin: '8px 0 0 0',
  },
};

export default PlaceholderPage;
