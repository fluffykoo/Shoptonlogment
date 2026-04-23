import { useNavigate } from 'react-router-dom';

/* ============================================================
   PAGE ACCUEIL
   TODO (listing-service) : remplacer les données statiques
   par un appel GET /api/listings?limit=3 pour les annonces récentes
   ============================================================ */

/* Données statiques retirées : la section "Annonces récentes"
   renvoie maintenant vers la page Apparts qui consomme
   les vrais logements depuis l’API. */

function Accueil() {
    const navigate = useNavigate();

    const handleRecherche = (e) => {
        e.preventDefault();
        // TODO : passer les filtres en query params → navigate('/apparts?ville=...&type=...&budget=...')
        navigate('/apparts');
    };

    return (
        <div style={{ minHeight: '100vh' }}>

            {/* ---- NAVBAR ---- */}
            <nav className="navbar anim-fade-in">
                <span className="navbar-brand">
                    Shopton<span>Logement</span>
                </span>
                <div className="navbar-actions">
                    <button className="btn btn-outline" onClick={() => navigate('/connexion')}>
                        Connexion
                    </button>
                    <button className="btn btn-primary" onClick={() => navigate('/inscription')}>
                        Inscription
                    </button>
                </div>
            </nav>

            {/* ---- HERO ---- */}
            <section style={{
                position: 'relative',
                minHeight: '88vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                padding: '4rem 2rem',
                overflow: 'hidden',
                background: 'linear-gradient(170deg, #1a2b3c 55%, #2d4a63)',
            }}>
                {/* Cercles décoratifs d'arrière-plan */}
                <div style={{
                    position: 'absolute', top: '-120px', right: '-120px',
                    width: '500px', height: '500px', borderRadius: '50%',
                    border: '1px solid rgba(255,255,255,0.05)'
                }} />
                <div style={{
                    position: 'absolute', top: '-60px', right: '-60px',
                    width: '300px', height: '300px', borderRadius: '50%',
                    border: '1px solid rgba(255,255,255,0.04)'
                }} />
                <div style={{
                    position: 'absolute', bottom: '-80px', left: '-80px',
                    width: '350px', height: '350px', borderRadius: '50%',
                    border: '1px solid rgba(192,107,62,0.12)'
                }} />

                {/* Texte hero */}
                <div style={{ textAlign: 'center', maxWidth: '720px', position: 'relative', zIndex: 1 }}>
                    <div
                        className="anim-fade-up"
                        style={{
                            display: 'inline-block',
                            padding: '0.35rem 1rem',
                            background: 'rgba(192,107,62,0.18)',
                            border: '1px solid rgba(192,107,62,0.3)',
                            borderRadius: '20px',
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            letterSpacing: '0.12em',
                            textTransform: 'uppercase',
                            color: '#e8956d',
                            marginBottom: '1.5rem',
                        }}
                    >
                        Location de logement en France
                    </div>

                    <h1
                        className="anim-fade-up delay-1"
                        style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 'clamp(2.4rem, 5vw, 4rem)',
                            fontWeight: 800,
                            color: '#fff',
                            lineHeight: 1.1,
                            letterSpacing: '-0.02em',
                            marginBottom: '1.25rem',
                        }}
                    >
                        Trouvez le logement<br />
                        <span style={{ color: '#e8956d' }}>qui vous ressemble</span>
                    </h1>

                    <p
                        className="anim-fade-up delay-2"
                        style={{
                            color: 'rgba(255,255,255,0.55)',
                            fontSize: '1.05rem',
                            lineHeight: 1.7,
                            marginBottom: '3rem',
                        }}
                    >
                        Des milliers d'appartements, studios et maisons disponibles
                        partout en France pour locataires et propriétaires.
                    </p>

                    {/* Barre de recherche */}
                    <form
                        onSubmit={handleRecherche}
                        className="anim-fade-up delay-3"
                        style={{
                            display: 'flex',
                            gap: '0.75rem',
                            flexWrap: 'wrap',
                            justifyContent: 'center',
                            background: 'rgba(255,255,255,0.06)',
                            backdropFilter: 'blur(12px)',
                            border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: 'var(--radius-xl)',
                            padding: '0.75rem',
                        }}
                    >
                        <input
                            type="text"
                            placeholder="Ville ou adresse"
                            style={{
                                flex: '1',
                                minWidth: '180px',
                                padding: '0.75rem 1.1rem',
                                borderRadius: 'var(--radius-md)',
                                border: 'none',
                                background: 'rgba(255,255,255,0.92)',
                                fontFamily: 'var(--font-body)',
                                fontSize: '0.9rem',
                                color: 'var(--color-text)',
                                outline: 'none',
                            }}
                        />
                        <select
                            style={{
                                padding: '0.75rem 1.1rem',
                                borderRadius: 'var(--radius-md)',
                                border: 'none',
                                background: 'rgba(255,255,255,0.92)',
                                fontFamily: 'var(--font-body)',
                                fontSize: '0.9rem',
                                color: 'var(--color-text)',
                                outline: 'none',
                                cursor: 'pointer',
                            }}
                        >
                            <option value="">Type de logement</option>
                            <option value="appartement">Appartement</option>
                            <option value="maison">Maison</option>
                            <option value="studio">Studio</option>
                        </select>
                        <input
                            type="number"
                            placeholder="Budget max (€)"
                            style={{
                                width: '160px',
                                padding: '0.75rem 1.1rem',
                                borderRadius: 'var(--radius-md)',
                                border: 'none',
                                background: 'rgba(255,255,255,0.92)',
                                fontFamily: 'var(--font-body)',
                                fontSize: '0.9rem',
                                color: 'var(--color-text)',
                                outline: 'none',
                            }}
                        />
                        <button type="submit" className="btn btn-primary btn-lg">
                            Rechercher
                        </button>
                    </form>
                </div>

                {/* Stats rapides retirées (valeurs purement marketing) */}
            </section>

            {/* La section "annonces récentes" renvoie désormais vers /apparts,
                qui affiche les vrais logements du backend. */}

            {/* ---- FOOTER MINIMALISTE ---- */}
            <footer style={{
                borderTop: '1px solid var(--color-border)',
                padding: '2rem 2.5rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                color: 'var(--color-text-muted)',
                fontSize: '0.8rem',
            }}>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600 }}>
                    ShoptonLogement
                </span>
                <span>© 2025 — Tous droits réservés</span>
            </footer>
        </div>
    );
}

export default Accueil;