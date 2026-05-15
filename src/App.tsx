import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './routes/HomePage';
import ComparePage from './routes/ComparePage';

function App() {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/compare/*" element={<ComparePage />} />
            </Route>
        </Routes>
    );
}

export default App;
