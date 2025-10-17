import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Box from './Box';
import Menu from './Menu';
import Register from './Register';
import Transactions from './Transactions';
import Loans from './Loans';
import Reports from './Reports';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Box />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/register" element={<Register />} />
        <Route path="/transactions" element={<Transactions />} />
        <Route path="/loans" element={<Loans />} />
        <Route path="/reports" element={<Reports />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
