import Card from "./Card";
import  {FirstCard}  from "./FirstCard";
import SettlementTable from "./SettlementTable"
import SettlementModal from "../shared/modal";
import React, { useState } from "react";
import { ProfileCard } from "./Profilecard";
import { ProfileDetailCard } from "./ProfileDetailCard";
import { ActiveQrCard } from "./ActiveQrCard";
import { QrPanel } from "./QrPanel";
import { QrPanelLeft } from "./QrPanelLeft";
export default function MainContent() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  return (
    <>
     {/* <FirstCard/> */}
      
      <div>
        <button className="text-amber-200" onClick={() => setIsModalOpen(true)}>heyyyyyyy</button>
        <ProfileCard icon={"/assets/bankrounded.svg"} title={"Transaution"} description={"this is the description"}/>
       {/* < SettlementTable/> */}
       <ProfileDetailCard title={"Title"} icons={[
  { image: "/assets/minipos.svg", title: "smart speaker" },
  { image: "/assets/minipos.svg", title: "pos machine" }
]} />
       {/* <SettlementModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      /> */}
{/* <ActiveQrCard
  title="Q201946579"
  description="All Marketing Sales- MS1903041155331648980231"
  terminalName="Terminal 1"
  isQrCodeRequests={true}
/> */}
      </div>
{/* <QrPanel/>
 */}
 {/* <QrPanelLeft/> */}

      
    </>
  );
}
