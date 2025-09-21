import Home from './Home'; 
import Travels from './Travels';
import People from './People';
import Tools from './Tools';
import { Routes, Route } from 'react-router-dom';
import Layout from './Layout';

export default function App() {
  return (
    <>
            <Routes>
                <Route element={<Layout />}>
                <Route path="/" element={<Home />} />
                <Route path="/travels" element={<Travels />} />
                <Route path="/people" element={<People />} />
                <Route path="/tools" element={<Tools />} />
                </Route>
            </Routes>
    </>
  );
}
