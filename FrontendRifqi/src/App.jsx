import { BrowserRouter, Routes, Route } from 'react-router-dom';
import DaftarSiswa from './pages/daftarSiswa';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DaftarSiswa />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;