import React from "react";
import { IoIosArrowForward ,IoIosArrowDown, IoIosArrowUp} from "react-icons/io";
import { useState } from "react";
import { FaCheckCircle } from "react-icons/fa";
export const ActiveQrCard = ({ title, description, terminalName, isQrCodeRequests }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [selectedOption, setSelectedOption] = useState("");
    const toggleExpand = () => setIsExpanded(!isExpanded);
    return (
    <div className="w-full">
      <div className="flex items-center justify-between h-[110px] p-4">
        <div className="flex-shrink-0">
          <img
            src="/assets/qr.svg"
            alt="QR"
            className="w-28 h-28 rounded-lg object-cover"
          />
        </div>
        <div className="flex flex-col items-start flex-1 mx-4 justify-center text-left">
          <p className="text-sm font-medium text-gray-700">{title}</p>
          <p className="text-sm font-medium w-[70] text-gray-500">{description}</p>
          <p className="text-sm font-medium text-gray-500">{terminalName}</p>
        </div>
        <IoIosArrowForward className="text-gray-400 text-xl" />
      </div>
      {isQrCodeRequests && (
        <div className="mt-3">
          <div className="bg-[#EEF8F2] rounded-lg p-4 cursor-pointer" onClick={toggleExpand}>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <FaCheckCircle className="text-[#42794A] text-xl" />
                <p className="text-[#42794A] font-medium">QR Request Accepted</p>
              </div>
              {isExpanded ? (
                <IoIosArrowUp className="text-[#42794A] text-xl" />
              ) : (
                <IoIosArrowDown className="text-[#42794A] text-xl" />
              )}
            </div>

            {isExpanded && (
              <div className="mt-4 space-y-3">
              {[
                { value: "awaitingProduction", label: "Awaiting Production" },
                { value: "awaitingDelivery", label: "Awaiting Delivery" },
                { value: "awaitingDispatch", label: "Awaiting Dispatch" },
              ].map((option) => (
                <label key={option.value} onClick={(e) => e.stopPropagation()} className="flex items-center space-x-2 cursor-pointer">
                  <span
                    className={`w-5 h-5 rounded-full border-2 border-gray-400 flex items-center justify-center ${
                      selectedOption === option.value ? "border-[#42794A]" : ""
                    }`}
                    onClick={() => setSelectedOption(option.value)}
                  >
                    {selectedOption === option.value && (
                      <span className="w-2.5 h-2.5 bg-[#42794A] rounded-full"></span>
                    )}
                  </span>
                  <span className="text-gray-700 text-sm">{option.label}</span>
                </label>
              ))}
            </div>
            )}
          </div>
        </div>
      )}
      <div className=" h-[1px] bg-[#EEEEEE] mt-3"></div>
    </div>
  );
};
