import React from 'react'
import { FirstCard } from '../Components/Toplevel/FirstCard'
import { ProfileCard } from '../Components/Toplevel/Profilecard'
import { ProfileDetailCard } from '../Components/Toplevel/ProfileDetailCard'
const Profile = () => {
    const profiles = [
        {
          icon: "/assets/bankrounded.svg",
          title: "XXXX 9820",
          description: "This is the description",
        },
        {
          icon: "/assets/bussinessrounded.svg",
          title: "Bussiness Profile",
          description: "Manage your profile settings",
        },
        {
          icon: "/assets/kycrounded.svg",
          title: "KYC Verification",
          description: "Customize your preferences",
        },
        {
            icon: "/assets/orderrounded.svg",
            title: "Order QR",
            description: "Customize your preferences",
          },
      ];
      const detailCards = [
        {
          title: "Business Services",
          icons: [
            { image: "/assets/minispeaker.svg", title: "Smart Speaker" },
            { image: "/assets/minipos.svg", title: "POS Machine" },
          ],
        },
        {
          title: "Manage Business",
          icons: [
            { image: "/assets/minisettings.svg", title: "Payment Settings" },
            { image: "/assets/minimanage.svg", title: "Manage Staff" },
            { image: "/assets/minilanguage.svg", title: "Change Language" },

          ],
        },
      ];
  return (
    <div  >
     <FirstCard/>
     <div className='flex '>
     {profiles?.map((profile, index) => (
        <ProfileCard
          key={index}
          icon={profile.icon}
          title={profile.title}
          description={profile.description}
        />
      ))}
     </div>
     <div className="flex space-x-7">
      {detailCards.map((card, index) => (
        <ProfileDetailCard
          key={index}
          title={card.title}
          icons={card.icons}
        />
      ))}
    </div>
    
    </div>
  )
}

export default Profile
