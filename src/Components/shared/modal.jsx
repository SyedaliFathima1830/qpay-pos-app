import React, { useEffect } from "react";
import { IoMdClose } from "react-icons/io";
import Button from "../base/button";
export default function SettlementModal({ isOpen, onClose }) {
  // Prevent background scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto"; // cleanup on unmount
    };
  }, [isOpen]);

  if (!isOpen) return null; // hide modal if not open

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div
        className="bg-white w-[80%] h-[75%] rounded-2xl shadow-lg relative overflow-y-auto border"
        style={{ borderColor: "rgba(97, 206, 112, 1)" }}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-transparent border-none p-6 m-0 cursor-pointer text-[#252525]"
        >
          <IoMdClose size={28} />
        </button>

        <div className="p-10 space-y-8">
          <h2 className="font-gilory text-3xl font-bold text-left text-[#252525]">
            Manage QR/POS
          </h2>
          <div className="flex items-center space-x-3 mb-2">
            <img src="/assets/bank.svg" alt="Bank Icon" className="w-9 h-10" />
            <p className="font-medium text-2xl text-gilroy text-[#252525]">
              Today's Total Collection
            </p>
            <p className="text-2xl font-bold text-[#252525] ml-auto">₹1,023</p>{" "}
          </div>
          <div className="flex items-center space-x-3  text-green-600">
            <img
              src="/assets/bankgreen.svg"
              alt="Bank Icon"
              className="w-9 h-10"
            />
            <p className="font-semibold text-2xl text-gilroy">
              Already Settled
            </p>
            <p className="text-lg font-bold text-[#252525] ml-auto">₹100</p>
          </div>
          <div className="border-t pt-6 text-[#EEEEEE]">
            <p className="text-left uppercase text-s text-[#999999] mb-2 tracking-wider">
              Settlement Calculation
            </p>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-[#999999] text-xl">
                  Amount yet to be settled
                </span>
                <span className="font-semibold text-xl text-[#252525]">
                  IBRAHIM MOHAMMEDALI
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#999999] text-xl">
                  Past pending amount
                </span>
                <span className="font-semibold text-xl text-[#252525]">
                  092141241127
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#999999] text-xl">Charges</span>
                <span className="font-semibold text-xl text-[#252525]">
                  07, Aug 2024
                </span>
              </div>
            </div>
          </div>
          <div className="border-t pt-6 text-[#EEEEEE]">
            <div className="flex items-center space-x-3 mb-2">
              <img
                src="/assets/bank.svg"
                alt="Bank Icon"
                className="w-9 h-10"
              />
              <p className="font-medium text-lg text-gilroy text-[#252525]">
                Today's Total Collection
              </p>
              <p className="text-lg font-medium text-[#252525] ml-auto">
                ₹1,023
              </p>
            </div>
          </div>
          <div className="bg-green-50 p-6 rounded-lg flex justify-between items-center">
            {" "}
            <p className="text-[#252525] font-gilory text-xl text-left">
              Tap <strong>‘Settle Now’</strong> to instantly get settlements in
              your<br /> bank account. <br />
              <span className="font-gilory font-semibold text-xl text-[#61CE70]">Settle Now is Chargeable</span>
            </p>
            <Button
              variant="primary"
              className="  font-semibold rounded-lg px-15 py-3"
              style={{ color: "#FFFFFF", backgroundColor: "#42794A"  }}
            >
              Settle Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
