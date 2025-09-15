import { useState } from "react";
import { FaHome, FaQrcode, FaHistory, FaUser} from "react-icons/fa";
import bharat from "/assets/Bharatlogo.svg";
 
export default function Sidebar() {
  const [active, setActive] = useState("Home");

  const menuItems = [
    { name: "Home", icon: <FaHome size={18} /> },
    { name: "QR", icon: <FaQrcode size={18} /> },
    { name: "History", icon: <FaHistory size={18} />, },
    { name: "Profile", icon: <FaUser size={18} /> },
  ];

  return (
    <aside className="w-full h-full border-2 border-[#42794A] rounded-2xl flex flex-col overflow-hidden">
      <div
        className="flex flex-col gap-4 p-4"
        style={{ backgroundColor: "#42794A", height: "95%" }}
      >
        {menuItems.map((item) => (
      <button
      key={item.name}
      onClick={() => setActive(item.name)}
      className="flex items-center gap-3 px-3 py-2 rounded-xl w-full text-left"
      style={{
        backgroundColor: active === item.name ? "#FFFFFF" : "transparent",
        color:
          active === item.name
            ? "rgba(66, 121, 74, 1)"
            : "rgba(148, 202, 156, 1)",
        outline: "none",
        boxShadow: "none",
        border: "none",   
      }}
    >
      {item.icon}
      <span>{item.name}</span>
    </button>
    
     
      
      
       
        
        
        ))}
      </div>

      <div className="flex items-center justify-center h-[5%] bg-white">
        <img
          src={bharat}
          alt="Bharat Logo"
          className="w-16 h-16 object-contain"
        />
      </div>
    </aside>
  );
}
