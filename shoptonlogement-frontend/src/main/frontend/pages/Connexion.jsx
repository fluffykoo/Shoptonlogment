import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Connexion() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('LOCATAIRE');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:8082/user/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password, role })
            });
            if (response.ok) {
                const data = await response.json();
                localStorage.setItem('token', data.token);
                localStorage.setItem('role', data.role);
                navigate('/tableau-de-bord');
            } else if (response.status === 403 || response.status === 500) {
                setError("Vous n'avez pas le rôle sélectionné.");
            } else {
                setError('Email ou mot de passe incorrect');
            }
        } catch (err) {
            setError('Impossible de contacter le serveur');
        }
    };

    return (
        <div style={{ minHeight: '100vh', display: 'flex' }}>

            {/* Panneau gauche — visuel */}
            <div style={{
                flex: 1,
                background: 'linear-gradient(160deg, #1a2b3c 60%, #c06b3e)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                padding: '3rem',
                position: 'relative',
                overflow: 'hidden',
            }}
                 className="anim-fade-in"
            >
                {/* Cercles décoratifs */}
                <div style={{
                    position: 'absolute', top: '-80px', right: '-80px',
                    width: '320px', height: '320px', borderRadius: '50%',
                    border: '1px solid rgba(255,255,255,0.08)'
                }} />
                <div style={{
                    position: 'absolute', top: '-40px', right: '-40px',
                    width: '200px', height: '200px', borderRadius: '50%',
                    border: '1px solid rgba(255,255,255,0.06)'
                }} />

                <div className="anim-fade-up" style={{ animationDelay: '0.2s' }}>
                    <div style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        letterSpacing: '0.15em',
                        textTransform: 'uppercase',
                        color: 'rgba(255,255,255,0.5)',
                        marginBottom: '1rem'
                    }}>
                        ShoptonLogement
                    </div>
                    <h1 style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '2.8rem',
                        fontWeight: 800,
                        color: '#fff',
                        lineHeight: 1.15,
                        marginBottom: '1rem'
                    }}>
                        Votre prochain<br />
                        <span style={{ color: '#e8956d' }}>chez-vous</span><br />
                        vous attend.
                    </h1>
                    <p style={{
                        color: 'rgba(255,255,255,0.55)',
                        fontSize: '0.95rem',
                        maxWidth: '320px',
                        lineHeight: 1.7
                    }}>
                        Des milliers de logements partout en France,
                        pour locataires et propriétaires.
                    </p>
                </div>
            </div>

            {/* Panneau droit — formulaire */}
            <div style={{
                width: '480px',
                background: 'var(--color-bg)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                padding: '3rem 3.5rem',
            }}>
                <div className="anim-fade-up">
                    {/* Header */}
                    <div style={{ marginBottom: '2.5rem' }}>
                        <h2 style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: '1.75rem',
                            fontWeight: 700,
                            color: 'var(--color-navy)',
                            marginBottom: '0.4rem'
                        }}>
                            Connexion
                        </h2>
                        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                            Pas encore de compte ?{' '}
                            <span
                                onClick={() => navigate('/inscription')}
                                style={{
                                    color: 'var(--color-accent)',
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                    textDecoration: 'underline'
                                }}
                            >
                                S'inscrire
                            </span>
                        </p>
                    </div>

                    {/* Formulaire */}
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="form-label">Email</label>
                            <input
                                type="email"
                                className="form-input"
                                placeholder="votre@email.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <div className="form-group" style={{ marginBottom: '0.5rem' }}>
                            <label className="form-label">Mot de passe</label>
                            <input
                                type="password"
                                className="form-input"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <div style={{
                            textAlign: 'right',
                            marginBottom: '2rem'
                        }}>
                            <span style={{
                                fontSize: '0.8rem',
                                color: 'var(--color-text-muted)',
                                cursor: 'pointer'
                            }}>
                                Mot de passe oublié ?
                            </span>
                        </div>
                        <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                            <label className="form-label">Je me connecte en tant que</label>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                {[
                                    { value: 'LOCATAIRE', label: 'Locataire' },
                                    { value: 'PROPRIETAIRE', label: 'Propriétaire' },
                                    { value: 'ADMINISTRATEUR', label: 'Administrateur' },
                                ].map(r => (
                                    <button
                                        key={r.value}
                                        type="button"
                                        onClick={() => setRole(r.value)}
                                        style={{
                                            flex: 1,
                                            padding: '0.65rem 0.4rem',
                                            borderRadius: 'var(--radius-md)',
                                            border: `2px solid ${role === r.value ? 'var(--color-navy)' : 'var(--color-border)'}`,
                                            background: role === r.value ? 'var(--color-navy)' : 'var(--color-surface)',
                                            color: role === r.value ? '#fff' : 'var(--color-text-muted)',
                                            fontFamily: 'var(--font-body)',
                                            fontWeight: 600,
                                            fontSize: '0.78rem',
                                            cursor: 'pointer',
                                            transition: 'all 0.2s ease',
                                        }}
                                    >
                                        {r.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                        {error && <p style={{ color: 'red', marginBottom: '1rem' }}>{error}</p>}
                        <button type="submit" className="btn btn-primary btn-lg btn-full">
                            Se connecter
                        </button>
                    </form>

                    {/* Séparateur */}
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem',
                        margin: '2rem 0'
                    }}>
                        <div style={{ flex: 1, height: '1px', background: 'var(--color-border)' }} />
                        <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>ou</span>
                        <div style={{ flex: 1, height: '1px', background: 'var(--color-border)' }} />
                    </div>

                    <button
                        type="button"
                        className="btn btn-ghost btn-lg btn-full"
                        onClick={() => navigate('/')}
                    >
                        Continuer sans compte
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Connexion;