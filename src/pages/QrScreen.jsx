import React from 'react'
import { QrPanelLeft } from '../Components/Toplevel/QrPanelLeft'
import { QrPanel } from '../Components/Toplevel/QrPanel'
const QrScreen = () => {
  return (
    <>
    <h1 className='text-[#252525] text-4xl font-bold font-gilroy mb-5' > Manage QR/POS</h1>
     <div className='flex'>
        <QrPanelLeft/>
        
        <QrPanel/>
      
    </div>
    </>
   
  )
}

export default QrScreen
