import React from "react";
import { useState } from "react";
import { ActiveQrCard } from "./ActiveQrCard";
import Button from "../base/button"
export const QrPanel = () => {
  const [selected, setSelected] = useState("active");
  const activeQrData = [
    {
      title: "Q201946579",
      description: "All Marketing Sales - MS1903041155331648980231",
      terminalName: "Terminal 1",
    },
    {
      title: "Q201946580",
      description: "Electronics Sales - ES1903041155331648980232",
      terminalName: "Terminal 2",
    },
    {
      title: "Q201946581",
      description: "Grocery Sales - GS1903041155331648980233",
      terminalName: "Terminal 3",
    },
    {
      title: "Q201946581",
      description: "Grocery Sales - GS1903041155331648980233",
      terminalName: "Terminal 4",
    },
  ];
  const qrCodeRequestsData = [
    {
      title: "All Marketing Sales",
      description: "45, Bharathi Nagar, VOC Port Authority, Tuticorin, 628004",
      terminalName: "Requested on 26.04.2024",
    },
    {
      title: "All Marketing Sales",
      description: "45, Bharathi Nagar, VOC Port Authority, Tuticorin, 628004",
      terminalName: "Requested on 26.04.2024",
    },
  ];
  return (
    <div className="w-[45%] h-[85%] border border-[#EEEEEE] rounded-xl p-4">
      <div className="flex border border-[#42794A] p-1 rounded-xl w-full">
        <div
          onClick={() => setSelected("active")}
          className={`flex-1 text-center py-3 cursor-pointer rounded-xl font-medium transition-colors duration-500 ${
            selected === "active"
              ? "bg-[#42794A] text-white"
              : "bg-white text-gray-500"
          }`}
        >
          Active QR Codes
        </div>

        <div
          onClick={() => setSelected("requests")}
          className={`flex-1 text-center py-3 rounded-xl cursor-pointer font-medium transition-colors duration-500 ${
            selected === "requests"
              ? "bg-[#42794A] text-white"
              : " text-gray-500"
          }`}
        >
          QR Code Requests
        </div>
      </div>
      <div className="flex flex-col h-[570px] ">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
    {selected === "active"
      ? activeQrData.map((item, index) => (
          <ActiveQrCard
            key={index}
            title={item.title}
            description={item.description}
            terminalName={item.terminalName}
            isQrCodeRequests={false}
          />
        ))
      : qrCodeRequestsData.map((item, index) => (
          <ActiveQrCard
            key={index}
            title={item.title}
            description={item.description}
            terminalName={item.terminalName}
            isQrCodeRequests={true}
          />
        ))}
  </div>
  </div>
      <Button
        variant="primary"
        className="  font-semibold rounded-lg w-full py-4 mb-1"
        style={{ color: "#FFFFFF", backgroundColor: "#42794A" }}
      >
        Request more QR Codes
      </Button>
    </div>
  );
};
