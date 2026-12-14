import { BrowserRouter, Routes, Route } from "react-router";
import "./index.css";
import Mainpage from "./components/pages/Mainpage.tsx";
import Rules from "./components/pages/Rules.tsx";
import Login from "./components/pages/Login.tsx";
import Dashboard from "./components/pages/Dashboard.tsx";
import CompleteProfile from "./components/pages/CompleteProfile.tsx";


export default function App() {
  return (
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<Mainpage/>}/>
            <Route path="/rules" element={<Rules/>}/>
            <Route path="/login" element={<Login/>}/>
            <Route path="/dashboard" element={<Dashboard/>}/>
            <Route path="/complete-profile" element={<CompleteProfile/>}/>
        </Routes>
    </BrowserRouter>
  )
}
