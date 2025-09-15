import React from "react";
import { FiClock } from "react-icons/fi"; 
import { BiTimer } from "react-icons/bi";
import { useState } from "react";
import SettlementModal from "../shared/modal"
const SettleNowCard = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  return (
    <div className="h-[120px] bg-[#EEF8F2] border border-[#42794A] rounded-xl p-4 flex  items-center gap-3 mt-5 mb-5 mr-15 justify-between ">
      <div className="text-[#42794A] flex">
        <FiClock size={28} />
        <p className="text-m  text-[#999999] font-light px-3">
        Today’s total collection will be auto-settled by{" "}
        <span className="text-[#42794A] font-semibold">
          08:00AM, 23rd Oct’22 
        </span>Tomorrow
        .
      </p>
      </div>

     
      <button className="flex items-center gap-1 bg-[#42794A] text-white px-4 py-2 rounded-lg " onClick={()=> setIsModalOpen(true)}>
      <BiTimer size={28} className="text-white" />
      <span className="font-medium font-gilroy text-l">Settle Now!</span>
    </button>
    <SettlementModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
    </div>
  );
};

export default SettleNowCard;
