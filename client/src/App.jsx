import { Routes, Route } from 'react-router-dom';

// Pages are placeholders for now — built out in Phase 2.
function Placeholder({ label }) {
  return (
    <div className="flex h-screen items-center justify-center text-slate-400">
      {label} page — coming in Phase 2
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Placeholder label="Landing" />} />
      <Route path="/analyze" element={<Placeholder label="Analyzer" />} />
    </Routes>
  );
}

export default App;
