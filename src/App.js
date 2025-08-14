import logo from './logo.svg';
import './App.css';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Login from "./components/Login"
import Registration from "./components/Register"
import Footer from "./components/Footer";
import Header from "./components/Header"
import Application from "./pages/Application"
function App() {
  const location = useLocation();
  const shouldRenderFooter = !(location.pathname === '/' || location.pathname === '/Register'  );
  const shouldRenderHeader = !(location.pathname==='/' || location.pathname==='/Register' );
  return (
    <div className="App">
      {shouldRenderHeader && <Header />}
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/Register" element={<Registration />} />
        <Route path="/Application" element={<Application/>} />
      </Routes>
      {shouldRenderFooter && <Footer />}
     
      </div>
  );
}

const AppWrapper=()=>{
  return(
    <Router>
      <App/>
    </Router>
  )
}
export default AppWrapper;
