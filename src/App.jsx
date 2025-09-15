// src/App.jsx
import "./App.css";
import Header from "./Components/Toplevel/Header";
import Sidebar from "./Components/Toplevel/Sidebar";
import MainContent from "./Components/Toplevel/MainContent";
import { Routes, Route } from "react-router-dom";
import Layout from "./Components/layout/Layout";
import Home from "./pages/Home";
import QrScreen from "./pages/QrScreen";
import History from "./pages/History";
import Profile from "./pages/Profile";
function App() {
  return (
    <Routes>  
      

      <Route path="/" element={<Layout />}> 
       <Route path="home" element={<Home/>} />
          <Route path="qr" element={<QrScreen />} /> 
          <Route path="history" element={<History />} /> 
          <Route path="profile" element={<Profile />} /> 

        </Route>
    </Routes>
    // <div className="w-screen h-screen bg-gray-50 flex flex-col">
    //   <Header />
    //   <div className="flex flex-1 gap-6 mt-18">
    //     <div className="w-1/6 h-full ml-10 ">
    //       <Sidebar />
    //     </div>
    //     <div className="w-full ml-5">
    //       <MainContent />
    //     </div>
    //   </div>
    // </div>
  );
}

export default App;
