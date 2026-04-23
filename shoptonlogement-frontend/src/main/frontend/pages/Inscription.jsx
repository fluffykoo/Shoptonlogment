import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

/* ============================================================
   PAGE INSCRIPTION
   TODO (auth-service) : remplacer handleSubmit par un appel
   POST /api/auth/register → { nom, email, password, role }
   ============================================================ */

function Inscription() {
    const navigate = useNavigate();
    const [roles, setRoles] = useState(['locataire']);

    const toggleRole = (r) => {
        setRoles(prev =>
            prev.includes(r)
                ? prev.length > 1 ? prev.filter(x => x !== r) : prev  // au moins 1 rôle
                : [...prev, r]
        );
    };
    const [nom, setNom] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');


    const handleSubmit = async(e) => {
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:8082/user/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    nom: nom.split(' ')[0] || nom,
                    prenom: nom.split(' ')[1] || '',
                    email,
                    password,
                    roles: roles.map(r => r.toUpperCase())
                })
            });
            if (response.ok) {
                navigate('/connexion');
            } else {
                setError('Erreur lors de l\'inscription');
            }
        } catch (err) {
            setError('Impossible de contacter le serveur');
        }
    };

    return (
        <div style={{ minHeight: '100vh', display: 'flex' }}>

            {/* Panneau gauche — formulaire */}
            <div style={{
                width: '520px',
                background: 'var(--color-bg)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                padding: '3rem 3.5rem',
            }}>
                <div className="anim-fade-up">

                    {/* Header */}
                    <div style={{ marginBottom: '2.5rem' }}>
                        <div
                            onClick={() => navigate('/')}
                            style={{
                                fontFamily: 'var(--font-display)',
                                fontSize: '0.75rem',
                                fontWeight: 600,
                                letterSpacing: '0.15em',
                                textTransform: 'uppercase',
                                color: 'var(--color-accent)',
                                marginBottom: '1.5rem',
                                cursor: 'pointer',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.4rem'
                            }}
                        >
                            ← Accueil
                        </div>
                        <h2 style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: '1.75rem',
                            fontWeight: 700,
                            color: 'var(--color-navy)',
                            marginBottom: '0.4rem'
                        }}>
                            Créer un compte
                        </h2>
                        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                            Déjà inscrit ?{' '}
                            <span
                                onClick={() => navigate('/connexion')}
                                style={{
                                    color: 'var(--color-accent)',
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                    textDecoration: 'underline'
                                }}
                            >
                                Se connecter
                            </span>
                        </p>
                    </div>

                    {/* Sélecteur de rôle — multi-sélection */}
                    <div style={{ marginBottom: '1.75rem' }}>
                        <p className="form-label" style={{ marginBottom: '0.4rem' }}>
                            Je suis un(e)
                        </p>
                        <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: '0.75rem' }}>
                            Vous pouvez sélectionner plusieurs rôles
                        </p>
                        <div style={{ display: 'flex', gap: '0.75rem' }}>
                            {[
                                { value: 'locataire', label: 'Locataire' },
                                { value: 'proprietaire', label: 'Propriétaire' },
                            ].map((r) => {
                                const actif = roles.includes(r.value);
                                return (
                                    <button
                                        key={r.value}
                                        type="button"
                                        onClick={() => toggleRole(r.value)}
                                        style={{
                                            flex: 1,
                                            padding: '0.85rem',
                                            borderRadius: 'var(--radius-md)',
                                            border: `2px solid ${actif ? 'var(--color-navy)' : 'var(--color-border)'}`,
                                            background: actif ? 'var(--color-navy)' : 'var(--color-surface)',
                                            color: actif ? '#fff' : 'var(--color-text-muted)',
                                            fontFamily: 'var(--font-body)',
                                            fontWeight: 600,
                                            fontSize: '0.875rem',
                                            cursor: 'pointer',
                                            transition: 'all 0.2s ease',
                                        }}
                                    >
                                        {r.label}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Formulaire */}
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="form-label">Nom complet</label>
                            <input
                                type="text"
                                className="form-input"
                                placeholder="Jean Dupont"
                                value={nom}
                                onChange={(e) => setNom(e.target.value)}
                                required
                            />
                        </div>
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
                        <div className="form-group" style={{ marginBottom: '2rem' }}>
                            <label className="form-label">Mot de passe</label>
                            <input
                                type="password"
                                className="form-input"
                                placeholder="8 caractères minimum"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                        {error && <p style={{ color: 'red', marginBottom: '1rem' }}>{error}</p>}
                        <button type="submit" className="btn btn-primary btn-lg btn-full">
                            Créer mon compte
                        </button>

                        <p style={{
                            marginTop: '1.25rem',
                            fontSize: '0.75rem',
                            color: 'var(--color-text-muted)',
                            textAlign: 'center',
                            lineHeight: 1.6
                        }}>
                            En créant un compte, vous acceptez nos{' '}
                            <span style={{ textDecoration: 'underline', cursor: 'pointer' }}>
                                conditions d'utilisation
                            </span>
                        </p>
                    </form>
                </div>
            </div>

            {/* Panneau droit — visuel */}
            <div style={{
                flex: 1,
                background: 'linear-gradient(200deg, #1a2b3c 40%, #c06b3e)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                padding: '3rem',
                position: 'relative',
                overflow: 'hidden',
            }}
                 className="anim-fade-in"
            >
                {/* Cercles décoratifs */}
                <div style={{
                    position: 'absolute', bottom: '-100px', left: '-100px',
                    width: '400px', height: '400px', borderRadius: '50%',
                    border: '1px solid rgba(255,255,255,0.07)'
                }} />
                <div style={{
                    position: 'absolute', bottom: '-50px', left: '-50px',
                    width: '250px', height: '250px', borderRadius: '50%',
                    border: '1px solid rgba(255,255,255,0.05)'
                }} />

                <div className="anim-fade-up" style={{ textAlign: 'center', animationDelay: '0.2s' }}>
                    {/* Chiffres clés */}
                    {[
                        { value: '2 400+', label: 'logements disponibles' },
                        { value: '98%',    label: 'locataires satisfaits' },
                        { value: '< 48h',  label: 'délai de réponse moyen' },
                    ].map((stat, i) => (
                        <div
                            key={i}
                            className="anim-fade-up"
                            style={{
                                animationDelay: `${0.2 + i * 0.1}s`,
                                marginBottom: '2rem',
                            }}
                        >
                            <div style={{
                                fontFamily: 'var(--font-display)',
                                fontSize: '2.8rem',
                                fontWeight: 800,
                                color: '#fff',
                                lineHeight: 1
                            }}>
                                {stat.value}
                            </div>
                            <div style={{
                                fontSize: '0.85rem',
                                color: 'rgba(255,255,255,0.5)',
                                marginTop: '0.3rem'
                            }}>
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Inscription;