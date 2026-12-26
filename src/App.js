import "./App.css";
import { BrowserRouter, Routes, Route, Outlet } from "react-router";
import Home from "./components/Home";
import 'bootstrap/dist/css/bootstrap.min.css';
import BrowseMenu from "./components/BrowseMenu";
import Trackorder from "./components/Trackorder";
import Cart from "./components/Cart";
import FoodHeader from "./components/FoodHeader";
import CompactFooter from "./components/CompactFooter";
import { useState } from "react";

const AppLayout = () => {
  const [searchFilter, setSearchFilter] = useState("");

  return (
    <div className="App d-flex flex-column min-vh-100">
      <FoodHeader setSearchFilter={setSearchFilter} />
      <main className="flex-grow-1">
        <Outlet context={{ searchFilter }} />
      </main>
      <CompactFooter />
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<BrowseMenu />} />
            <Route path="/orders" element={<Trackorder />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/profile" element={<div className="container py-5 mt-5">Profile</div>} />
            <Route path="*" element={<div className="container py-5 mt-5">Page not found</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
