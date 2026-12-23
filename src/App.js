import logo from "./logo.svg";
import "./App.css";
import { BrowserRouter, Routes, Route, Link } from "react-router";
import Home from "./components/Home";
import 'bootstrap/dist/css/bootstrap.min.css';
import BrowseMenu from "./components/BrowseMenu";
import Trackorder from "./components/Trackorder";
import Cart from "./components/Cart";

function App() {
  return (
    <div className="App">
     

        
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/browseMenu" element={<BrowseMenu/>} />
            <Route path="/trackorder" element={<Trackorder/>} />
            <Route path="/cart" element={<Cart/>} />
          </Routes>
        </BrowserRouter>
     
    </div>
  );
}

export default App;
