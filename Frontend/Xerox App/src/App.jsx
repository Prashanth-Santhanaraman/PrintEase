import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Login from "./Login";
import Navbar from "./Navbar";
import Home from "./Home";
import Print from "./Print";
import Wallet from "./Wallet";
import Loading from "./Loading";
import Myorders from "./Myorders";
import Signup from "./Signup";
import PaymentSuccess from "./Payment/PaymentSuccess";
import PaymentFailure from "./Payment/PaymentFailure";
import PaymentHistory from "./Payment/PaymentHistory";
import AdminHome from "./AdminHome";
import AllPayments from "./AllPayments";
import Account from "./Account";

function App() {
  return (
    <>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/home" element={<Home />} />
          <Route path="/print" element={<Print />} />
          <Route path="/wallet" element={<Wallet />} />
          <Route path="/loading" element={<Loading />} />
          <Route path="/orders" element={<Myorders />} />
          <Route path="/account" element={<Account />} />
          <Route path="/admin" element={<AdminHome />} />
          <Route path="/admin/payments" element={<AllPayments />} />
          {/* <Route path="/about" element={<About />} /> */}
        </Routes>
      </Router>
    </>
  );
}

export default App;
