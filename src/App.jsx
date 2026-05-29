import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Search from './pages/Search';
import AssetDetail from './pages/AssetDetail';
import DesignerProfile from './pages/DesignerProfile';
import Dashboard from './pages/Dashboard';
import Checkout from './pages/Checkout';
import PurchaseSuccess from './pages/PurchaseSuccess';
import Login from './pages/Login';
import Register from './pages/Register';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="catalog" element={<Catalog />} />
          <Route path="search" element={<Search />} />
          <Route path="asset/:id" element={<AssetDetail />} />
          <Route path="designer/:id" element={<DesignerProfile />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="checkout/:id" element={<Checkout />} />
          <Route path="success" element={<PurchaseSuccess />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
