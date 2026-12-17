import { useEffect, useRef, useState } from 'react';
import { useAppData } from '../../../core/context/AppDataContext.jsx';

export default function ProfileView({ onNavigate }) {
  const { profile, profileLoading, profileSaving, profileError, saveProfile } = useAppData();

  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [statusMessage, setStatusMessage] = useState(null); // { text, type: 'error' | 'success' }

  const redirectTimerRef = useRef(null);

  // Sync form fields from AppDataContext profile (resets cleanly on logout/user switch)
  useEffect(() => {
    if (profile) {
      setName(profile.name || '');
      setAge(profile.age !== null && profile.age !== undefined ? String(profile.age) : '');
      setGender(profile.gender || '');
      setHeight(
        profile.height !== null && profile.height !== undefined ? String(profile.height) : ''
      );
      setWeight(
        profile.weight !== null && profile.weight !== undefined ? String(profile.weight) : ''
      );
    } else {
      setName('');
      setAge('');
      setGender('');
      setHeight('');
      setWeight('');
    }
    setStatusMessage(null);
  }, [profile]);

  useEffect(() => {
    if (profileError) {
      setStatusMessage({ text: profileError, type: 'error' });
    }
  }, [profileError]);

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  const parsedAge = parseInt(age, 10);
  const showUnder12Notice = !isNaN(parsedAge) && parsedAge > 0 && parsedAge < 12;

  async function handleSubmit(event) {
    event.preventDefault();
    if (profileSaving) return;

    setStatusMessage(null);
    const result = await saveProfile({ name, age, gender, height, weight });

    if (!result?.success) {
      setStatusMessage({
        text: result?.error || 'Failed to save profile. Please try again.',
        type: 'error',
      });
      return;
    }

    const successText =
      result.mode === 'cloud'
        ? 'Profile saved successfully!'
        : 'Profile saved locally (Guest Mode).';
    setStatusMessage({ text: successText, type: 'success' });

    if (redirectTimerRef.current) {
      clearTimeout(redirectTimerRef.current);
    }
    redirectTimerRef.current = setTimeout(() => {
      onNavigate('home-screen');
    }, 600);
  }

  const statusColor =
    statusMessage?.type === 'error'
      ? 'var(--error, #C45F59)'
      : statusMessage?.type === 'success'
        ? 'var(--success, #39856D)'
        : 'var(--secondary-text, #738581)';

  return (
    <div id="profile-setup" className="view active">
      <header className="app-header">
        <button
          type="button"
          className="icon-button back-btn"
          onClick={() => onNavigate('home-screen')}
          aria-label="Back to Dashboard"
        >
          ←
        </button>
        <h1 className="header-title">My Profile</h1>
        <div className="header-placeholder" />
      </header>

      <main className="container">
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            marginBottom: 'var(--spacing-lg)',
          }}
        >
          <div
            style={{
              width: '80px',
              height: '80px',
              backgroundColor: 'var(--border-color)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '2.5rem',
              marginBottom: 'var(--spacing-sm)',
            }}
          >
            👤
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', textAlign: 'center' }}>
            Manage your personal details to personalize your experience.
          </p>
        </div>

        <form id="profile-form" onSubmit={handleSubmit}>
          <div className="section-card">
            <h3 className="section-title" style={{ marginBottom: 'var(--spacing-md)' }}>
              Personal Information
            </h3>

            {profileLoading && (
              <p
                style={{
                  color: 'var(--secondary-text)',
                  fontSize: '0.88rem',
                  marginBottom: '12px',
                }}
              >
                Loading profile...
              </p>
            )}

            <div className="input-group">
              <label htmlFor="profile-name">
                Full Name <span style={{ color: 'var(--error, #C45F59)' }}>*</span>
              </label>
              <input
                type="text"
                id="profile-name"
                className="input-field"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="input-group">
              <label htmlFor="profile-age">
                Age <span style={{ color: 'var(--error, #C45F59)' }}>*</span>
              </label>
              <input
                type="number"
                id="profile-age"
                className="input-field"
                placeholder="Years"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                required
                min={1}
              />
            </div>

            <div className="input-group">
              <label htmlFor="profile-gender">
                Gender <span style={{ color: 'var(--error, #C45F59)' }}>*</span>
              </label>
              <select
                id="profile-gender"
                className="input-field"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                required
              >
                <option value="" disabled>
                  Select
                </option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="prefer_not_to_say">Prefer not to say</option>
              </select>
            </div>

            <div
              id="under-12-notice"
              className="coming-soon-notice"
              style={{
                display: showUnder12Notice ? 'block' : 'none',
                marginBottom: 'var(--spacing-md)',
                textAlign: 'left',
                backgroundColor: 'var(--secondary-bg, #EAF2EF)',
                border: '1px solid var(--border, #DCE8E4)',
              }}
            >
              <p
                style={{
                  color: 'var(--primary-text, #1F2937)',
                  fontWeight: 600,
                  marginBottom: '4px',
                }}
              >
                ⚠️ Parent/Guardian Supervision Recommended
              </p>
              <p style={{ color: 'var(--secondary-text, #738581)', fontSize: '0.85rem' }}>
                Since you are under 12, please use this app with a parent or guardian. This app is
                for informational purposes and is not a substitute for professional medical advice
                or a registered dietitian.
              </p>
            </div>

            <h3
              className="section-title"
              style={{ marginTop: 'var(--spacing-lg)', marginBottom: 'var(--spacing-md)' }}
            >
              Body Information
            </h3>

            <div className="input-group">
              <label htmlFor="profile-height">
                Height (cm) <span style={{ color: 'var(--error, #C45F59)' }}>*</span>
              </label>
              <input
                type="number"
                id="profile-height"
                className="input-field"
                placeholder="e.g., 170"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                required
                min={1}
              />
            </div>

            <div className="input-group">
              <label htmlFor="profile-weight">
                Current Weight (kg) <span style={{ color: 'var(--error, #C45F59)' }}>*</span>
              </label>
              <input
                type="number"
                id="profile-weight"
                className="input-field"
                placeholder="e.g., 65"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                required
                min={1}
              />
            </div>

            <p
              id="profile-status-msg"
              style={{
                display: statusMessage ? 'block' : 'none',
                color: statusColor,
                marginTop: '16px',
                fontWeight: 500,
                fontSize: '0.9rem',
                textAlign: 'center',
              }}
            >
              {statusMessage?.text || ''}
            </p>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--spacing-md)',
                marginTop: 'var(--spacing-lg)',
              }}
            >
              <button
                type="button"
                className="secondary-btn"
                style={{ width: '100%' }}
                onClick={() => onNavigate('home-screen')}
              >
                Back
              </button>
              <button
                type="submit"
                className="primary-btn"
                style={{ width: '100%', marginTop: 0 }}
                disabled={profileSaving}
              >
                {profileSaving ? 'Saving...' : 'Save Profile'}
              </button>
            </div>
          </div>
        </form>
      </main>
    </div>
  );
}
