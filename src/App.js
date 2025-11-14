import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Pages/home/home";
import User from "./Pages/user/user";
import Login from "./Pages/Login/Login";



function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
            <Route path="/user" element={<User />} />
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;
