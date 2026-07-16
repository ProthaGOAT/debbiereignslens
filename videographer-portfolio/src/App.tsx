import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Projects from './pages/Projects';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import ScrollToTop from './components/ScrollToTop'; // Import it

function App() {
  return (
    <Router>
      <ScrollToTop /> {/* Place it here */}
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={ <Home /> } />
          <Route path="projects" element={<Projects />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;