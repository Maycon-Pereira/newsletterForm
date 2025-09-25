import { BrowserRouter, Route, Routes, Link } from 'react-router-dom';
import Form from './components/form/Form';
import Home from './pages/home/home';
import Terms from './pages/terms/terms';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/form" element={<Form />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="*" element={<Link to="/"> Not Found</Link>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
