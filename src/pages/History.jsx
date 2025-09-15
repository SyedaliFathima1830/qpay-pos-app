import React, { useEffect } from "react";
import Button from "../Components/base/button";
import { FiSearch } from "react-icons/fi";
import { BsFilterSquareFill } from "react-icons/bs";
import SettlementTable from "../Components/Toplevel/SettlementTable";
import Pagination from "../Components/Toplevel/Pagination";
import SettleNowCard from "../Components/Toplevel/SettleNowCard";
import useSettlementData from "../api/useSettlementData";
const History = () => {
  const totalPages = 10;
const settlementData= useSettlementData(0);
console.log("useeffect",settlementData);


  const handlePageChange = (newPage) => {
    setPage(newPage);
  };
  return (
    <div>
      <div className="flex justify-between mr-15">
        <p className="font-gilroy font-extrabold text-4xl text-[#252525]">
          Settlement History
        </p>
        <Button
          variant="secondary"
          className="bg-white font-gilroy w-[300px] text-xl font-medium"
        >
          Download statement
        </Button>
      </div>
      <div className="flex justify-between">
        <div className="mr-5 mt-5 py-4 w-full flex items-center border border-[#EEEEEE] rounded-lg ">
          <FiSearch className="text-[#EEEEEE] text-xl mr-2 ml-2" />

          <input
            type="text"
            placeholder="Search"
            className="w-full outline-none text-gray-700 placeholder-[#CCCCCC]"
          />
        </div>
        <div className="mr-15 rounded-2xl mt-5">
          <BsFilterSquareFill color="#42794A" size={50} />
        </div>
      </div>
      <div className="" >
        <SettleNowCard />
      </div>
      <div>
        <SettlementTable />
      </div>
      <div>
        <Pagination
          totalPages={totalPages}
          handlePageChange={handlePageChange}
        />
      </div>
    </div>
  );
};

export default History;
