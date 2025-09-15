import { FiCopy } from "react-icons/fi";
import { LuDownload } from "react-icons/lu";
import { GoShareAndroid } from "react-icons/go";
import Button from "../base/button";
export const QrPanelLeft = () => {
  return (
    <>
      <div className="w-[45%] h-[95%] bg-white border border-[#EEEEEE] rounded-xl p-4 mr-5">
        <div className="flex flex-col items-center ">
          <img
            src={"/assets/logo.svg"}
            alt="Logo"
            className="w-20 h-20 object-contain mb-6"
          />

          <img
            src={"/assets/qrlarge.svg"}
            alt="QR Code"
            className="object-contain"
          />
          <div className="font-gilroy   mt-6" >
            <div className="flex">
            <p className="text-xl font-bold text-[#252525]">  UPI ID : 9876543210@qpay</p>
            <div className="px-3 py-1"> <FiCopy color="#61CE70" size={20}/></div>

            </div>
         <p className="text-s font-light text-center mt-2 mb-4 text-[#999999]">   Ibrahim Mohammedali </p>

           <div className="text-red-200 flex justify-between mb-4" >
           <Button variant="outline" icon={<LuDownload size={20}/>}>Download</Button>

           <Button variant="outline" icon={<GoShareAndroid size={20}/> }>Share</Button>

           </div>
          </div>
        </div>
      </div>
    </>
  );
};
