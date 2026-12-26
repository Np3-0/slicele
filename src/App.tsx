import { BrowserRouter, Routes, Route } from "react-router";
import Mainpage from "./components/pages/Mainpage.tsx";
import Rules from "./components/pages/Rules.tsx";
import Login from "./components/pages/Login.tsx";
import Dashboard from "./components/pages/Dashboard.tsx";
import CompleteProfile from "./components/pages/CompleteProfile.tsx";
import Profile from "./components/pages/Profile.tsx";
import Create from "./components/pages/Create.tsx";
import Archive from "./components/pages/Archive.tsx";
import Privacy from "./components/pages/Privacy.tsx";
import Terms from "./components/pages/Terms.tsx";
import "./index.css";

export default function App() {
  return (
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<Mainpage/>}/>
            <Route path="/rules" element={<Rules/>}/>
            <Route path="/login" element={<Login/>}/>
            <Route path="/dashboard" element={<Dashboard/>}/>
            <Route path="/complete-profile" element={<CompleteProfile/>}/>
            <Route path="/profile" element={<Profile/>}/>
            <Route path="/create" element={<Create/>}/>
            <Route path="/archive" element={<Archive/>}/>
            <Route path="/privacy" element={<Privacy/>}/>
            <Route path="/terms" element={<Terms />}/>
        </Routes>
    </BrowserRouter>
  )
}
