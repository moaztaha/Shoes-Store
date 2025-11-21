import { Routes, Route } from "react-router-dom";
import Nav from "./component/Nav";
import Home from "./pages/Home";
import Cart from "./pages/Cart";


function App() {
  return (
    <>
      <Nav/>
      <Routes>
        <Route path="/" element={<Home />} /> 
        <Route path="/cart" element={<Cart />} /> 
 
      </Routes>
    </>
  );
}

export default App;
