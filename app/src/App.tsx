import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Index from '@/pages/Index';
import Oferta from '@/pages/Oferta';
import Estudo from '@/pages/Estudo';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/oferta" element={<Oferta />} />
        <Route path="/estudo/:sectionId?" element={<Estudo />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
