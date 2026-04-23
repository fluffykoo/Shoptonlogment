import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function StatutBadge({ statut }) {
    const mapping = {
        EN_COURS:  { label: 'En attente', className: 'badge badge-pending' },
        ACCEPTE:   { label: 'Acceptée',   className: 'badge badge-success' },
        REFUSE:    { label: 'Refusée',    className: 'badge badge-danger'  },
        ANCIENNE:  { label: 'Ancienne',   className: 'badge badge-muted'   },
    };
    const { label, className } = mapping[statut] || mapping.EN_COURS;
    return <span className={className}>{label}</span>;
}

function StatCard({ value, label, accentClass }) {
    return (
        <div className={`stat-card ${accentClass} anim-scale-in`}>
            <div className="stat-value">{value}</div>
            <div className="stat-label">{label}</div>
        </div>
    );
}

function TableauDeBord() {
    const navigate = useNavigate();

    const token = localStorage.getItem('token');
    const roleStocke = localStorage.getItem('role');

    let nomUtilisateur = '';
    if (token) {
        try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            nomUtilisateur = payload.sub;
        } catch (e) {
            nomUtilisateur = '';
        }
    }

    const [role] = useState(
        roleStocke ? roleStocke.toLowerCase() : 'locataire'
    );

    let proprietaireId = null;
    if (token) {
        try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            proprietaireId = payload.userId ? Number(payload.userId) : null;
        } catch (e) {
            proprietaireId = null;
        }
    }

    const [demandesLocataire, setDemandesLocataire] = useState([]);
    const [demandesProprio, setDemandesProprio] = useState([]);
    const [nomsUtilisateurs, setNomsUtilisateurs] = useState({});
    const [chargement, setChargement] = useState(false);
    const [erreur, setErreur] = useState('');
    const [actionEnCours, setActionEnCours] = useState(null);
    const [usersAdmin, setUsersAdmin] = useState([]);

    const [showFormulaire, setShowFormulaire] = useState(false);
    const [formAnnonce, setFormAnnonce] = useState({
        titre: '', description: '', type: '', ville: '',
        budget: '', surface: '', disponible: true,
    });
    const [formErreur, setFormErreur] = useState('');
    const [formSucces, setFormSucces] = useState(false);
    const [formEnvoi, setFormEnvoi] = useState(false);

    const soumettreAnnonce = async (e) => {
        e.preventDefault();
        setFormErreur('');
        setFormEnvoi(true);
        try {
            const response = await fetch('http://localhost:8082/logement/logements', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    ...formAnnonce,
                    budget: parseFloat(formAnnonce.budget),
                    surface: parseInt(formAnnonce.surface, 10),
                    proprietaireId,
                }),
            });
            if (!response.ok) throw new Error('Erreur API');
            setFormSucces(true);
            setFormAnnonce({ titre: '', description: '', type: '', ville: '', budget: '', surface: '', disponible: true });
            setTimeout(() => {
                setShowFormulaire(false);
                setFormSucces(false);
            }, 1500);
        } catch (e) {
            setFormErreur("Impossible de créer l'annonce. Vérifiez les champs.");
        } finally {
            setFormEnvoi(false);
        }
    };

    useEffect(() => {
        const chargerDonnees = async () => {
            const token = localStorage.getItem('token');
            if (!token) return;
            setChargement(true);
            setErreur('');
            try {
                if (role === 'locataire') {
                    const response = await fetch(
                        'http://localhost:8082/reservation/demandes/mes-demandes',
                        { headers: { Authorization: `Bearer ${token}` } }
                    );
                    if (!response.ok) throw new Error('Erreur API');
                    const data = await response.json();
                    setDemandesLocataire(data);
                } else if (role === 'proprietaire') {
                    const response = await fetch(
                        'http://localhost:8082/reservation/demandes/mes-annonces',
                        { headers: { Authorization: `Bearer ${token}` } }
                    );
                    if (!response.ok) throw new Error('Erreur API');
                    const data = await response.json();
                    setDemandesProprio(data);
                    // Récupérer les noms des demandeurs
                    const ids = [...new Set(data.map(d => d.idDemandeur))];
                    const noms = {};
                    await Promise.all(ids.map(async (id) => {
                        try {
                            const r = await fetch(`http://localhost:8082/user/users/${id}`,
                                { headers: { Authorization: `Bearer ${token}` } });
                            if (r.ok) {
                                const u = await r.json();
                                noms[id] = u.nomComplet;
                            }
                        } catch { /* ignore */ }
                    }));
                    setNomsUtilisateurs(noms);
                } else if (role === 'administrateur') {
                    const response = await fetch(
                        'http://localhost:8082/user/admin/users',
                        { headers: { Authorization: `Bearer ${token}` } }
                    );
                    if (!response.ok) throw new Error('Erreur API');
                    const data = await response.json();
                    setUsersAdmin(data);
                }

            } catch (e) {
                setErreur("Impossible de charger les données.");
            } finally {
                setChargement(false);
            }
        };

        chargerDonnees();
    }, [role]);

    const mettreAJourStatut = async (idAnnonce, idDemandeur, nouveauStatut) => {
        const token = localStorage.getItem('token');
        if (!token) return;
        setActionEnCours(`${idDemandeur}-${idAnnonce}-${nouveauStatut}`);
        setErreur('');
        try {
            const response = await fetch(
                `http://localhost:8082/reservation/demandes/${idAnnonce}/${idDemandeur}/statut`,
                {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({ statut: nouveauStatut }),
                }
            );

            if (!response.ok) {
                throw new Error('Erreur API');
            }

            const demandeMaj = await response.json();
            setDemandesProprio(prev =>
                prev.map(d =>
                    d.idDemandeur === demandeMaj.idDemandeur && d.idAnnonce === demandeMaj.idAnnonce
                        ? demandeMaj
                        : d
                )
            );
        } catch (e) {
            setErreur("Impossible de mettre à jour le statut de la demande.");
        } finally {
            setActionEnCours(null);
        }
    };

    return (
        <>
        <div style={{ minHeight: '100vh', background: 'var(--color-bg)' }}>

            {/* ---- NAVBAR ---- */}
            <nav className="navbar anim-fade-in">
                <span className="navbar-brand" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
                    Shopton<span>Logement</span>
                </span>
                <div className="navbar-actions">
                    <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', marginRight: '0.5rem' }}>
                        Mon espace
                    </span>
                    <button
                        className="btn btn-outline"
                        onClick={() => {
                            localStorage.removeItem('token');
                            localStorage.removeItem('role');
                            navigate('/');
                        }}
                    >
                        Déconnexion
                    </button>
                </div>
            </nav>

            <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '2.5rem' }}>

                {/* Bandeau d’info */}
                {erreur && (
                    <div className="anim-fade-up" style={{
                        padding: '0.9rem 1.25rem',
                        background: '#fef2f2',
                        border: '1px solid #fecaca',
                        borderRadius: 'var(--radius-md)',
                        marginBottom: '2.5rem',
                        fontSize: '0.85rem',
                        color: '#b91c1c',
                    }}>
                        {erreur}
                    </div>
                )}

                {/* ====== VUE LOCATAIRE ====== */}
                {role === 'locataire' && (
                    <div className="anim-fade-up">
                        <div style={{ marginBottom: '2rem' }}>
                            <p style={{
                                fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.12em',
                                textTransform: 'uppercase', color: 'var(--color-accent)', marginBottom: '0.4rem',
                            }}>
                                Espace locataire
                            </p>
                            <h1 style={{
                                fontFamily: 'var(--font-display)', fontSize: '1.9rem',
                                fontWeight: 700, color: 'var(--color-navy)',
                            }}>
                                Bonjour, {nomUtilisateur}
                            </h1>
                        </div>

                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
                            gap: '1rem', marginBottom: '2.5rem',
                        }}>
                            <StatCard
                                value={demandesLocataire.filter(d => d.statut === 'EN_COURS').length}
                                label="Demandes en cours"
                                accentClass="stat-accent"
                            />
                            <StatCard
                                value={demandesLocataire.filter(d => d.statut === 'ACCEPTE').length}
                                label="Réservations acceptées"
                                accentClass="stat-green"
                            />
                            <StatCard
                                value={demandesLocataire.length}
                                label="Demandes au total"
                                accentClass="stat-blue"
                            />
                        </div>

                        <div style={{
                            background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)',
                            border: '1px solid var(--color-border)', overflow: 'hidden',
                            boxShadow: 'var(--shadow-sm)', marginBottom: '1.5rem',
                        }}>
                            <div style={{
                                padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--color-border)',
                                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                            }}>
                                <h2 style={{
                                    fontFamily: 'var(--font-display)', fontSize: '1.1rem',
                                    fontWeight: 600, color: 'var(--color-navy)',
                                }}>
                                    Mes demandes
                                </h2>
                            </div>
                            {chargement ? (
                                <div style={{ padding: '1.5rem' }}>Chargement des demandes...</div>
                            ) : demandesLocataire.length === 0 ? (
                                <div style={{ padding: '1.5rem', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
                                    Aucune demande pour le moment.
                                </div>
                            ) : (
                                <table className="data-table">
                                    <thead>
                                    <tr>
                                        <th>Annonce</th>
                                        <th>Date début</th>
                                        <th>Date fin</th>
                                        <th>Statut</th>
                                    </tr>
                                    </thead>
                                    <tbody>
                                    {demandesLocataire.map((d) => (
                                        <tr key={`${d.idDemandeur}-${d.idAnnonce}`}>
                                            <td style={{ fontWeight: 500 }}>#{d.idAnnonce}</td>
                                            <td>{d.dateDebut}</td>
                                            <td>{d.dateFin}</td>
                                            <td><StatutBadge statut={d.statut} /></td>
                                        </tr>
                                    ))}
                                    </tbody>
                                </table>
                            )}
                        </div>

                        <button className="btn btn-primary btn-lg" onClick={() => navigate('/apparts')}>
                            Chercher un logement
                        </button>
                    </div>
                )}

                {/* ====== VUE PROPRIÉTAIRE ====== */}
                {role === 'proprietaire' && (
                    <div className="anim-fade-up">
                        <div style={{ marginBottom: '2rem' }}>
                            <p style={{
                                fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.12em',
                                textTransform: 'uppercase', color: 'var(--color-accent)', marginBottom: '0.4rem',
                            }}>
                                Espace propriétaire
                            </p>
                            <h1 style={{
                                fontFamily: 'var(--font-display)', fontSize: '1.9rem',
                                fontWeight: 700, color: 'var(--color-navy)',
                            }}>
                                Bonjour, {nomUtilisateur}
                            </h1>
                        </div>

                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
                            gap: '1rem', marginBottom: '2.5rem',
                        }}>
                            <StatCard
                                value={demandesProprio.length}
                                label="Demandes reçues"
                                accentClass="stat-accent"
                            />
                            <StatCard
                                value={demandesProprio.filter(d => d.statut === 'ACCEPTE').length}
                                label="Réservations acceptées"
                                accentClass="stat-green"
                            />
                        </div>

                        <div style={{
                            background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)',
                            border: '1px solid var(--color-border)', overflow: 'hidden',
                            boxShadow: 'var(--shadow-sm)', marginBottom: '1.5rem',
                        }}>
                            <div style={{
                                padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--color-border)',
                                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                            }}>
                                <h2 style={{
                                    fontFamily: 'var(--font-display)', fontSize: '1.1rem',
                                    fontWeight: 600, color: 'var(--color-navy)',
                                }}>
                                    Mes annonces
                                </h2>
                                <button className="btn btn-primary" onClick={() => setShowFormulaire(true)}>+ Nouvelle annonce</button>
                            </div>
                            {chargement ? (
                                <div style={{ padding: '1.5rem' }}>Chargement des demandes...</div>
                            ) : demandesProprio.length === 0 ? (
                                <div style={{ padding: '1.5rem', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
                                    Aucune demande reçue pour le moment.
                                </div>
                            ) : (
                                <table className="data-table">
                                    <thead>
                                    <tr>
                                        <th>Annonce</th>
                                        <th>Demandeur</th>
                                        <th>Date début</th>
                                        <th>Date fin</th>
                                        <th>Statut</th>
                                        <th>Actions</th>
                                    </tr>
                                    </thead>
                                    <tbody>
                                    {demandesProprio.map((d) => (
                                        <tr key={`${d.idDemandeur}-${d.idAnnonce}`}>
                                            <td>#{d.idAnnonce}</td>
                                            <td>{nomsUtilisateurs[d.idDemandeur] || `#${d.idDemandeur}`}</td>
                                            <td>{d.dateDebut}</td>
                                            <td>{d.dateFin}</td>
                                            <td><StatutBadge statut={d.statut} /></td>
                                            <td>
                                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                    <button
                                                        className="btn btn-primary"
                                                        disabled={d.statut === 'ACCEPTE' || actionEnCours !== null}
                                                        onClick={() => mettreAJourStatut(d.idAnnonce, d.idDemandeur, 'ACCEPTE')}
                                                        style={{ padding: '0.3rem 0.8rem', fontSize: '0.8rem' }}
                                                    >
                                                        {actionEnCours === `${d.idDemandeur}-${d.idAnnonce}-ACCEPTE`
                                                            ? '...'
                                                            : 'Accepter'}
                                                    </button>
                                                    <button
                                                        className="btn btn-danger"
                                                        disabled={d.statut === 'REFUSE' || d.statut === 'ANCIENNE' || actionEnCours !== null}
                                                        onClick={() => mettreAJourStatut(d.idAnnonce, d.idDemandeur, 'REFUSE')}
                                                        style={{ padding: '0.3rem 0.8rem', fontSize: '0.8rem' }}
                                                    >
                                                        {actionEnCours === `${d.idDemandeur}-${d.idAnnonce}-REFUSE`
                                                            ? '...'
                                                            : 'Refuser'}
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    </div>
                )}

                {/* ====== VUE ADMIN ====== */}
                {role === 'administrateur' && (
                    <div className="anim-fade-up">
                        <div style={{ marginBottom: '2rem' }}>
                            <p style={{
                                fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.12em',
                                textTransform: 'uppercase', color: 'var(--color-accent)', marginBottom: '0.4rem',
                            }}>
                                Administration
                            </p>
                            <h1 style={{
                                fontFamily: 'var(--font-display)', fontSize: '1.9rem',
                                fontWeight: 700, color: 'var(--color-navy)',
                            }}>
                                Tableau de bord admin
                            </h1>
                        </div>

                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
                            gap: '1rem', marginBottom: '2.5rem',
                        }}>
                            <StatCard
                                value={usersAdmin.length}
                                label="Utilisateurs"
                                accentClass="stat-blue"
                            />
                        </div>

                        <div style={{
                            background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)',
                            border: '1px solid var(--color-border)', overflow: 'hidden',
                            boxShadow: 'var(--shadow-sm)',
                        }}>
                            <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--color-border)' }}>
                                <h2 style={{
                                    fontFamily: 'var(--font-display)', fontSize: '1.1rem',
                                    fontWeight: 600, color: 'var(--color-navy)',
                                }}>
                                    Gestion des utilisateurs
                                </h2>
                            </div>
                            {chargement ? (
                                <div style={{ padding: '1.5rem' }}>Chargement des utilisateurs...</div>
                            ) : usersAdmin.length === 0 ? (
                                <div style={{ padding: '1.5rem', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
                                    Aucun utilisateur trouvé.
                                </div>
                            ) : (
                                <table className="data-table">
                                    <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Nom</th>
                                        <th>Prénom</th>
                                        <th>Email</th>
                                        <th>Rôle</th>
                                    </tr>
                                    </thead>
                                    <tbody>
                                    {usersAdmin.map((u) => (
                                        <tr key={u.id}>
                                            <td>{u.id}</td>
                                            <td>{u.nom}</td>
                                            <td>{u.prenom}</td>
                                            <td>{u.email}</td>
                                            <td>{u.role}</td>
                                        </tr>
                                    ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>

        {/* ====== MODAL NOUVELLE ANNONCE ====== */}
        {showFormulaire && (
            <div style={{
                position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                zIndex: 1000, padding: '1rem',
            }}
                onClick={(e) => { if (e.target === e.currentTarget) setShowFormulaire(false); }}
            >
                <div style={{
                    background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)',
                    padding: '2rem', width: '100%', maxWidth: '540px',
                    boxShadow: 'var(--shadow-lg)', maxHeight: '90vh', overflowY: 'auto',
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 700, color: 'var(--color-navy)' }}>
                            Nouvelle annonce
                        </h2>
                        <button onClick={() => setShowFormulaire(false)} style={{
                            background: 'none', border: 'none', fontSize: '1.4rem',
                            cursor: 'pointer', color: 'var(--color-text-muted)', lineHeight: 1,
                        }}>×</button>
                    </div>

                    {formSucces ? (
                        <div style={{ padding: '1rem', background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 'var(--radius-md)', color: '#15803d', textAlign: 'center' }}>
                            Annonce créée avec succès !
                        </div>
                    ) : (
                        <form onSubmit={soumettreAnnonce}>
                            {formErreur && (
                                <div style={{ padding: '0.75rem 1rem', background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 'var(--radius-md)', color: '#b91c1c', fontSize: '0.85rem', marginBottom: '1rem' }}>
                                    {formErreur}
                                </div>
                            )}
                            <div className="form-group">
                                <label className="form-label">Titre</label>
                                <input className="form-input" type="text" required value={formAnnonce.titre}
                                    onChange={e => setFormAnnonce(p => ({ ...p, titre: e.target.value }))} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Description</label>
                                <textarea className="form-input" required rows={3} value={formAnnonce.description}
                                    onChange={e => setFormAnnonce(p => ({ ...p, description: e.target.value }))}
                                    style={{ resize: 'vertical' }} />
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div className="form-group">
                                    <label className="form-label">Type</label>
                                    <select className="form-input" required value={formAnnonce.type}
                                        onChange={e => setFormAnnonce(p => ({ ...p, type: e.target.value }))}>
                                        <option value="">-- Choisir --</option>
                                        <option value="Appartement">Appartement</option>
                                        <option value="Maison">Maison</option>
                                        <option value="Studio">Studio</option>
                                        <option value="Chambre">Chambre</option>
                                        <option value="Loft">Loft</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Ville</label>
                                    <input className="form-input" type="text" required value={formAnnonce.ville}
                                        onChange={e => setFormAnnonce(p => ({ ...p, ville: e.target.value }))} />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Budget (€/mois)</label>
                                    <input className="form-input" type="number" min="0" step="0.01" required value={formAnnonce.budget}
                                        onChange={e => setFormAnnonce(p => ({ ...p, budget: e.target.value }))} />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Surface (m²)</label>
                                    <input className="form-input" type="number" min="1" required value={formAnnonce.surface}
                                        onChange={e => setFormAnnonce(p => ({ ...p, surface: e.target.value }))} />
                                </div>
                            </div>
                            <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <input type="checkbox" id="disponible" checked={formAnnonce.disponible}
                                    onChange={e => setFormAnnonce(p => ({ ...p, disponible: e.target.checked }))} />
                                <label htmlFor="disponible" className="form-label" style={{ marginBottom: 0 }}>Disponible immédiatement</label>
                            </div>
                            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
                                <button type="submit" className="btn btn-primary" disabled={formEnvoi} style={{ flex: 1 }}>
                                    {formEnvoi ? 'Envoi...' : 'Publier l\'annonce'}
                                </button>
                                <button type="button" className="btn btn-outline" onClick={() => setShowFormulaire(false)}>
                                    Annuler
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        )}
        </>
    );
}

export default TableauDeBord;