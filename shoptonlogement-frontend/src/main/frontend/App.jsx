import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Accueil from './pages/Accueil';
import Apparts from './pages/Apparts';
import Inscription from './pages/Inscription';
import Connexion from './pages/Connexion';
import TableauDeBord from './pages/TableauDeBord';
import DetailLogement from './pages/DetailLogement';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Accueil />} />
                <Route path="/apparts" element={<Apparts />} />
                <Route path="/logement/:id" element={<DetailLogement />} />
                <Route path="/inscription" element={<Inscription />} />
                <Route path="/connexion" element={<Connexion />} />
                <Route path="/tableau-de-bord" element={<TableauDeBord />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;