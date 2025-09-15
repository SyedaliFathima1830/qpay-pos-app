import React from 'react'
import { FirstCard } from '../Components/Toplevel/FirstCard'
import Card from '../Components/Toplevel/Card';
import HomeProfileCard from '../Components/Toplevel/HomeProfileCard';
import TransactionCard from '../Components/Toplevel/TransactionCard';
const Home = () => {
    const cardData = [
        { value: "1.5K", name: "Account Holders" },
        { value: "2.1K", name: "Transactions" },
        { value: "2.3K", name: "Settlement" },
        { value: "45K", name: "QR Orders" },
      ];
      const profileCardData = [
        {
            title: 'PROFILE',
            mainText: 'Complete your profile',
            items: ['Personal KYC', 'Company KYC', 'Onboarding details'],
            icon:"/assets/progress.svg",
            buttonName: "Next"
          },
          {
            title: 'QR',
            mainText: 'Order QR',
            items: ['Receive Payment', 'Order new QRs', 'Download QR'],
            icon:"/assets/qr.svg",
            buttonName: "View more"
          },
      ];
      const transactionsList = [
        {
          title: "SETTLEMENT",
          settlementValue: "₹1,23,816.19",
          transactions: [
            { name: "Ibrahim", date: "23 Oct, 09:15 AM", amount: "+₹90" },
            { name: "Ibrahim", date: "23 Oct, 09:20 AM", amount: "+₹90" },
            { name: "Ibrahim", date: "23 Oct, 09:30 AM", amount: "+₹90" },
          ],
        },
        {
          title: "TOTAL TRANSACTIONS",
          settlementValue: "₹1,23,816.19",
          transactions: [
            { name: "Ibrahim", date: "23 Oct, 09:15 AM", amount: "-₹90" },
            { name: "Ibrahim", date: "23 Oct, 09:15 AM", amount: "-₹90" },
            { name: "Ibrahim", date: "23 Oct, 09:15 AM", amount: "-₹90" },
          ],
        },
      ];
    const handleSettle = () => {
    alert("Settle Now button clicked!");
  };
      
  return (
    <div>
    <FirstCard/>
    
    <div className="flex gap-6 mt-6 overflow-x-auto"> 
        {cardData.map((item, index) => (
          <Card key={index} value={item.value} name={item.name} />
        ))} 
  </div> 
  <div className='flex mr-15'>
    {
        profileCardData.map((item,index)=>(
<HomeProfileCard key={index} cardData={item}/>
        ))

    }
  
  </div>
  <div className='flex mr-15'>
  {transactionsList.map((item, index) => (
        <TransactionCard
          key={index}
          title={item.title}
          settlementValue={item.settlementValue}
          transactions={item.transactions}
          onSettle={handleSettle}
        />
      ))}
  </div>
    </div>
  )
}

export default Home
