import { BrowserRouter, Routes, Route } from "react-router"
import "./index.css"
import Mainpage from "./components/Mainpage.tsx"
import Rules from "./components/Rules.tsx"


export default function App() {
  return (
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<Mainpage/>}/>
            <Route path="/rules" element={<Rules/>}/>
        </Routes>
    </BrowserRouter>
  )
}
