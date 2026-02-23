import { BrowserRouter, Route, Routes } from "react-router-dom"
import Master from "./components/Master"
import Temperature from "./components/Temperature"
import Population from "./components/Population"
import Food from "./components/Food"
import Institutions from "./components/Institutions"

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Master />} />
          <Route path="/temperature" element={<Temperature />} />
          <Route path="/population" element={<Population />} />
          <Route path="/food" element={<Food />} />
          <Route path="/institutions" element={<Institutions />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}
export default App