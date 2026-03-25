import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import UnlockScreen from './UnlockScreen';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/unlock/:token" element={<UnlockScreen />} />
        <Route path="*" element={
            <div style={{ textAlign: 'center', padding: '50px', fontFamily: 'sans-serif' }}>
                <h2>The Warden Security System</h2>
                <p>Invalid or missing access token.</p>
            </div>
        } />
      </Routes>
    </Router>
  );
}

export default App;