import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Home";
import Detail from "./Detail"; // 👈 여기를 Detail로 변경!

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        {/* 👈 element에 들어가는 컴포넌트도 Detail로 변경! */}
        <Route path="/pokemon/:name" element={<Detail />} />
      </Routes>
    </Router>
  );
}

export default App;