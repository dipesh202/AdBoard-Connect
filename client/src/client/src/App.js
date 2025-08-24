import News from './pages/News';

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/news" element={<News />} />
      </Routes>
    </Router>
  );
};

export default App; 