import { Routes, Route } from 'react-router-dom'
import Layout from '../components/layout/Layout'
import Home from '../features/home/Home'
import Cooks from '../features/cooks/Cooks'
import Login from '../features/auth/Login'
import BookingSummary from '../features/booking/BookingSummary'
import OrderHistory from '../features/orders/OrderHistory'
import NeedHelp from '../features/help/NeedHelp'
import CookRegistration from '../features/cooks/CookRegistration'
import ScrollToTop from '../components/util/ScrollToTop'
import './App.css'

function App() {
  return (
    <div className="App">
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cooks" element={<Cooks />} />
          <Route path="/login" element={<Login />} />
          <Route path="/booking-summary" element={<BookingSummary />} />
          <Route path="/orders" element={<OrderHistory />} />
          <Route path="/help" element={<NeedHelp />} />
          <Route path="/register-cook" element={<CookRegistration />} />
        </Routes>
      </Layout>
    </div>
  )
}

export default App
