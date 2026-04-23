import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

function DetailLogement() {
    const { id } = useParams();
    const navigate = useNavigate();
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');

    const [logement, setLogement] = useState(null);
    const [chargement, setChargement] = useState(true);
    const [erreur, setErreur] = useState('');

    const [showReservation, setShowReservation] = useState(false);
    const [dateDebut, setDateDebut] = useState('');
    const [dateFin, setDateFin] = useState('');
    const [messageReservation, setMessageReservation] = useState('');

    useEffect(() => {
        fetch(`http://localhost:8082/logement/logements/${id}`)
            .then(r => { if (!r.ok) throw new Error(); return r.json(); })
            .then(setLogement)
            .catch(() => setErreur('Logement introuvable.'))
            .finally(() => setChargement(false));
    }, [id]);

    const confirmerReservation = async () => {
        try {
            const response = await fetch('http://localhost:8082/reservation/demandes', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
                body: JSON.stringify({
                    idAnnonce: logement.id,
                    proprietaireId: logement.proprietaireId,
                    dateDebut,
                    dateFin,
                }),
            });
            if (response.ok) {
                setMessageReservation('Réservation envoyée !');
                setTimeout(() => { setShowReservation(false); setMessageReservation(''); }, 2000);
            } else {
                setMessageReservation('Erreur lors de la réservation.');
            }
        } catch {
            setMessageReservation('Impossible de contacter le serveur.');
        }
    };

    if (chargement) return <div style={{ padding: '3rem', textAlign: 'center' }}>Chargement...</div>;
    if (erreur) return <div style={{ padding: '3rem', textAlign: 'center', color: '#b91c1c' }}>{erreur}</div>;

    return (
        <div style={{ minHeight: '100vh', background: 'var(--color-bg)' }}>
            <nav className="navbar anim-fade-in">
                <span className="navbar-brand" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
                    Shopton<span>Logement</span>
                </span>
                <div className="navbar-actions">
                    <button className="btn btn-outline" onClick={() => navigate('/apparts')}>
                        ← Retour aux annonces
                    </button>
                    {token && (
                        <button className="btn btn-outline" onClick={() => navigate('/tableau-de-bord')}>
                            Mon espace
                        </button>
                    )}
                </div>
            </nav>

            <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2.5rem' }}>

                {/* En-tête */}
                <div style={{
                    background: 'linear-gradient(135deg, #1a2b3c, #2d4a63)',
                    borderRadius: 'var(--radius-lg)', height: '260px',
                    display: 'flex', alignItems: 'flex-end', padding: '1.5rem',
                    marginBottom: '2rem',
                }}>
                    <div>
                        <span style={{
                            background: 'rgba(255,255,255,0.15)', color: '#fff',
                            fontSize: '0.78rem', fontWeight: 600,
                            padding: '0.3rem 0.9rem', borderRadius: '20px', marginRight: '0.5rem',
                        }}>
                            {logement.type}
                        </span>
                        <span style={{
                            background: logement.disponible ? 'rgba(34,197,94,0.2)' : 'rgba(239,68,68,0.2)',
                            color: logement.disponible ? '#86efac' : '#fca5a5',
                            fontSize: '0.78rem', fontWeight: 600,
                            padding: '0.3rem 0.9rem', borderRadius: '20px',
                        }}>
                            {logement.disponible ? 'Disponible' : 'Indisponible'}
                        </span>
                    </div>
                </div>

                {/* Infos principales */}
                <div style={{ marginBottom: '2rem' }}>
                    <h1 style={{
                        fontFamily: 'var(--font-display)', fontSize: '1.9rem',
                        fontWeight: 700, color: 'var(--color-navy)', marginBottom: '0.4rem',
                    }}>
                        {logement.titre}
                    </h1>
                    <p style={{ fontSize: '1rem', color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
                        {logement.ville}
                    </p>

                    <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                        {[
                            { label: 'Prix', value: `${Number(logement.budget)} €/mois` },
                            { label: 'Surface', value: `${logement.surface} m²` },
                            { label: 'Type', value: logement.type },
                            { label: 'Ville', value: logement.ville },
                        ].map(item => (
                            <div key={item.label} style={{
                                background: 'var(--color-surface)', border: '1px solid var(--color-border)',
                                borderRadius: 'var(--radius-md)', padding: '1rem 1.5rem', minWidth: '120px',
                            }}>
                                <div style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)', marginBottom: '0.25rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                    {item.label}
                                </div>
                                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--color-accent)', fontSize: '1.1rem' }}>
                                    {item.value}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div style={{
                        background: 'var(--color-surface)', border: '1px solid var(--color-border)',
                        borderRadius: 'var(--radius-md)', padding: '1.5rem', marginBottom: '2rem',
                    }}>
                        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 600, color: 'var(--color-navy)', marginBottom: '0.75rem' }}>
                            Description
                        </h2>
                        <p style={{ color: 'var(--color-text)', lineHeight: 1.7, fontSize: '0.9rem' }}>
                            {logement.description}
                        </p>
                    </div>

                    {token && role?.toLowerCase() === 'locataire' && logement.disponible && (
                        <button className="btn btn-primary btn-lg" onClick={() => setShowReservation(true)}>
                            Faire une demande de réservation
                        </button>
                    )}
                    {!token && (
                        <button className="btn btn-primary btn-lg" onClick={() => navigate('/connexion')}>
                            Se connecter pour réserver
                        </button>
                    )}
                </div>
            </div>

            {/* Modal réservation */}
            {showReservation && (
                <div style={{
                    position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000,
                }}
                    onClick={e => { if (e.target === e.currentTarget) setShowReservation(false); }}
                >
                    <div style={{
                        background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)',
                        padding: '2rem', width: '100%', maxWidth: '400px',
                    }}>
                        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700, color: 'var(--color-navy)', marginBottom: '1.5rem' }}>
                            Demande de réservation
                        </h2>
                        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                            {logement.titre} — {Number(logement.budget)} €/mois
                        </p>
                        <div className="form-group">
                            <label className="form-label">Date de début</label>
                            <input type="date" className="form-input" value={dateDebut} onChange={e => setDateDebut(e.target.value)} />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Date de fin</label>
                            <input type="date" className="form-input" value={dateFin} onChange={e => setDateFin(e.target.value)} />
                        </div>
                        {messageReservation && (
                            <p style={{ color: messageReservation.includes('envoyée') ? '#15803d' : '#b91c1c', marginBottom: '1rem', fontSize: '0.875rem' }}>
                                {messageReservation}
                            </p>
                        )}
                        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
                            <button className="btn btn-primary" style={{ flex: 1 }} onClick={confirmerReservation}>
                                Confirmer
                            </button>
                            <button className="btn btn-outline" onClick={() => setShowReservation(false)}>
                                Annuler
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default DetailLogement;
