import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const GRADIENTS = [
    'linear-gradient(135deg, #1a2b3c, #2d4a63)',
    'linear-gradient(135deg, #2d4a63, #1a3a2a)',
    'linear-gradient(135deg, #3a1a2b, #1a2b3c)',
    'linear-gradient(135deg, #1a2b3c, #3a2d1a)',
    'linear-gradient(135deg, #1a3a3a, #1a2b3c)',
    'linear-gradient(135deg, #2b1a3c, #1a2b3c)',
];

function Apparts() {
    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    const [logements, setLogements] = useState([]);
    const [ville,    setVille]    = useState('');
    const [type,     setType]     = useState('');
    const [prixMax,  setPrixMax]  = useState('');
    const [chargement, setChargement] = useState(true);
    const [erreurChargement, setErreurChargement] = useState('');
    const [logementSelectionne, setLogementSelectionne] = useState(null);
    const [messageReservation, setMessageReservation] = useState('');
    const [dateDebut, setDateDebut] = useState('');
    const [dateFin, setDateFin] = useState('');

    const chargerLogements = async () => {
        setChargement(true);
        setErreurChargement('');

        try {
            const params = new URLSearchParams();
            if (ville.trim()) params.append('ville', ville.trim());
            if (type) params.append('type', type);
            if (prixMax) params.append('budgetMax', prixMax);

            const endpoint = params.toString()
                ? `http://localhost:8082/logement/logements/search?${params.toString()}`
                : 'http://localhost:8082/logement/logements';

            const response = await fetch(endpoint);

            if (!response.ok) {
                throw new Error('Erreur API');
            }

            const data = await response.json();
            setLogements(data);
        } catch (error) {
            setErreurChargement('Impossible de charger les logements');
            setLogements([]);
        } finally {
            setChargement(false);
        }
    };

    useEffect(() => {
        chargerLogements();
    }, []);

    return (
        <div style={{ minHeight: '100vh' }}>

            {/* ---- NAVBAR ---- */}
            <nav className="navbar anim-fade-in">
                <span className="navbar-brand" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
                    Shopton<span>Logement</span>
                </span>
                <div className="navbar-actions">
                    {token ? (
                        <>
                            <button className="btn btn-outline" onClick={() => navigate('/tableau-de-bord')}>
                                Mon espace
                            </button>
                            <button className="btn btn-primary" onClick={() => {
                                localStorage.removeItem('token');
                                localStorage.removeItem('role');
                                navigate('/');
                            }}>
                                Déconnexion
                            </button>
                        </>
                    ) : (
                        <>
                            <button className="btn btn-outline" onClick={() => navigate('/connexion')}>
                                Connexion
                            </button>
                            <button className="btn btn-primary" onClick={() => navigate('/inscription')}>
                                Inscription
                            </button>
                        </>
                    )}
                </div>
            </nav>

            {/* ---- HEADER PAGE ---- */}
            <div style={{
                background: 'linear-gradient(170deg, #1a2b3c 60%, #2d4a63)',
                padding: '3rem 2.5rem 2.5rem',
            }}>
                <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
                    <p className="anim-fade-up" style={{
                        fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.12em',
                        textTransform: 'uppercase', color: '#e8956d', marginBottom: '0.5rem',
                    }}>
                        Nos logements
                    </p>
                    <h1 className="anim-fade-up delay-1" style={{
                        fontFamily: 'var(--font-display)', fontSize: '2.2rem',
                        fontWeight: 800, color: '#fff', marginBottom: '2rem',
                    }}>
                        Trouvez votre logement
                    </h1>

                    {/* ---- FILTRES ---- */}
                    <div className="anim-fade-up delay-2" style={{
                        display: 'flex', gap: '0.75rem', flexWrap: 'wrap',
                        background: 'rgba(255,255,255,0.06)', backdropFilter: 'blur(12px)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: 'var(--radius-xl)', padding: '0.75rem',
                    }}>
                        <input
                            type="text" placeholder="Ville ou adresse" value={ville}
                            onChange={(e) => setVille(e.target.value)}
                            style={{
                                flex: 1, minWidth: '160px', padding: '0.7rem 1rem',
                                borderRadius: 'var(--radius-md)', border: 'none',
                                background: 'rgba(255,255,255,0.92)',
                                fontFamily: 'var(--font-body)', fontSize: '0.875rem',
                                outline: 'none', color: 'var(--color-text)',
                            }}
                        />
                        <select value={type} onChange={(e) => setType(e.target.value)} style={{
                            padding: '0.7rem 1rem', borderRadius: 'var(--radius-md)',
                            border: 'none', background: 'rgba(255,255,255,0.92)',
                            fontFamily: 'var(--font-body)', fontSize: '0.875rem',
                            outline: 'none', color: 'var(--color-text)', cursor: 'pointer',
                        }}>
                            <option value="">Tous les types</option>
                            <option value="Appartement">Appartement</option>
                            <option value="Maison">Maison</option>
                            <option value="Studio">Studio</option>
                        </select>
                        <input
                            type="number" placeholder="Budget max (€)" value={prixMax}
                            onChange={(e) => setPrixMax(e.target.value)}
                            style={{
                                width: '160px', padding: '0.7rem 1rem',
                                borderRadius: 'var(--radius-md)', border: 'none',
                                background: 'rgba(255,255,255,0.92)',
                                fontFamily: 'var(--font-body)', fontSize: '0.875rem',
                                outline: 'none', color: 'var(--color-text)',
                            }}
                        />
                        <button className="btn btn-primary" onClick={chargerLogements}>
                            Filtrer
                        </button>
                    </div>
                </div>
            </div>

            {/* ---- LISTE LOGEMENTS ---- */}
            <section style={{ padding: '3rem 2.5rem', maxWidth: '1100px', margin: '0 auto' }}>
                <p className="anim-fade-up" style={{
                    fontSize: '0.875rem', color: 'var(--color-text-muted)', marginBottom: '1.75rem',
                }}>
                    <strong style={{ color: 'var(--color-navy)' }}>
                        {logements.length}
                    </strong>{' '}
                    logement{logements.length > 1 ? 's' : ''} trouvé{logements.length > 1 ? 's' : ''}
                </p>

                {chargement ? (
                    <div style={{ textAlign: 'center', padding: '5rem 2rem', color: 'var(--color-text-muted)' }}>
                        Chargement des logements...
                    </div>
                ) : erreurChargement ? (
                    <div style={{ textAlign: 'center', padding: '5rem 2rem', color: '#b42318' }}>
                        <p style={{ fontSize: '1.05rem', marginBottom: '1rem' }}>
                            {erreurChargement}
                        </p>
                        <button className="btn btn-primary" onClick={chargerLogements}>
                            Réessayer
                        </button>
                    </div>
                ) : logements.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '5rem 2rem', color: 'var(--color-text-muted)' }}>
                        <p style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>
                            Aucun logement ne correspond à vos critères.
                        </p>
                        <button className="btn btn-ghost"
                                onClick={() => { setVille(''); setType(''); setPrixMax(''); }}>
                            Réinitialiser les filtres
                        </button>
                    </div>
                ) : (
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))',
                        gap: '1.5rem',
                    }}>
                        {logements.map((logement, i) => (
                            <div key={logement.id} className={`card anim-fade-up delay-${(i % 6) + 1}`}>
                                <div style={{
                                    height: '190px', background: GRADIENTS[i % GRADIENTS.length],
                                    display: 'flex', alignItems: 'flex-end',
                                    justifyContent: 'space-between', padding: '1rem',
                                }}>
                                    <span style={{
                                        background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)',
                                        border: '1px solid rgba(255,255,255,0.2)', color: '#fff',
                                        fontSize: '0.72rem', fontWeight: 600,
                                        padding: '0.3rem 0.8rem', borderRadius: '20px',
                                    }}>
                                        {logement.type}
                                    </span>
                                    <span style={{
                                        background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)',
                                        border: '1px solid rgba(255,255,255,0.2)', color: '#fff',
                                        fontSize: '0.72rem', fontWeight: 600,
                                        padding: '0.3rem 0.8rem', borderRadius: '20px',
                                    }}>
                                        {logement.surface} m²
                                    </span>
                                </div>

                                <div style={{ padding: '1.25rem' }}>
                                    <h3 style={{
                                        fontFamily: 'var(--font-display)', fontSize: '1.05rem',
                                        fontWeight: 600, color: 'var(--color-navy)', marginBottom: '0.3rem',
                                    }}>
                                        {logement.titre}
                                    </h3>
                                    <p style={{
                                        fontSize: '0.82rem', color: 'var(--color-text-muted)', marginBottom: '1.25rem',
                                    }}>
                                        {logement.ville}
                                    </p>

                                    <div style={{
                                        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                        paddingTop: '1rem', borderTop: '1px solid var(--color-border)',
                                    }}>
                                        <span style={{
                                            fontFamily: 'var(--font-display)', fontSize: '1.15rem',
                                            fontWeight: 700, color: 'var(--color-accent)',
                                        }}>
                                            {Number(logement.budget)} €
                                            <span style={{
                                                fontSize: '0.72rem', fontWeight: 400, color: 'var(--color-text-muted)',
                                            }}>/mois</span>
                                        </span>

                                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                                            <button
                                                className="btn btn-outline"
                                                onClick={() => navigate(`/logement/${logement.id}`)}
                                                style={{ padding: '0.5rem 0.8rem', fontSize: '0.82rem' }}
                                            >
                                                Détail
                                            </button>
                                            <button
                                                className="btn btn-primary"
                                                onClick={() => {
                                                    const token = localStorage.getItem('token');
                                                    if (token) {
                                                        setLogementSelectionne(logement);
                                                    } else {
                                                        navigate('/connexion');
                                                    }
                                                }}
                                            >
                                                Réserver
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            {/* ---- MODALE RESERVATION ---- */}
            {logementSelectionne && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.5)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    zIndex: 1000
                }}>
                    <div style={{
                        background: 'white', borderRadius: '12px',
                        padding: '2rem', width: '400px'
                    }}>
                        <h2 style={{ marginBottom: '1rem', color: '#1a2b3c' }}>
                            Confirmer la réservation
                        </h2>
                        <p style={{ color: '#666', marginBottom: '0.3rem' }}>
                            {logementSelectionne.titre}
                        </p>
                        <p style={{ color: '#c06b3e', fontWeight: 700, marginBottom: '1.5rem' }}>
                            {Number(logementSelectionne.budget)} €/mois
                        </p>

                        <div style={{ marginBottom: '1rem' }}>
                            <label style={{ fontSize: '0.85rem', color: '#666', display: 'block', marginBottom: '4px' }}>
                                Date de début
                            </label>
                            <input type="date" value={dateDebut}
                                   onChange={(e) => setDateDebut(e.target.value)}
                                   style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #ddd' }}
                            />
                        </div>
                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={{ fontSize: '0.85rem', color: '#666', display: 'block', marginBottom: '4px' }}>
                                Date de fin
                            </label>
                            <input type="date" value={dateFin}
                                   onChange={(e) => setDateFin(e.target.value)}
                                   style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #ddd' }}
                            />
                        </div>

                        {messageReservation && (
                            <p style={{
                                color: messageReservation.includes('envoyée') ? 'green' : 'red',
                                marginBottom: '1rem'
                            }}>
                                {messageReservation}
                            </p>
                        )}

                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                            <button className="btn btn-ghost" onClick={() => setLogementSelectionne(null)}>
                                Annuler
                            </button>
                            <button
                                className="btn btn-primary"
                                onClick={async () => {
                                    const token = localStorage.getItem('token');
                                    try {
                                        const response = await fetch('http://localhost:8082/reservation/demandes', {
                                            method: 'POST',
                                            headers: {
                                                'Content-Type': 'application/json',
                                                'Authorization': `Bearer ${token}`
                                            },
                                            body: JSON.stringify({
                                                idAnnonce: logementSelectionne.id,
                                                proprietaireId: logementSelectionne.proprietaireId,
                                                dateDebut: dateDebut,
                                                dateFin: dateFin
                                            })
                                        });
                                        if (response.ok) {
                                            setMessageReservation('Réservation envoyée !');
                                            setTimeout(() => {
                                                setLogementSelectionne(null);
                                                setMessageReservation('');
                                            }, 2000);
                                        } else {
                                            setMessageReservation('Erreur lors de la réservation');
                                        }
                                    } catch {
                                        setMessageReservation('Impossible de contacter le serveur');
                                    }
                                }}
                            >
                                Confirmer
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Apparts;