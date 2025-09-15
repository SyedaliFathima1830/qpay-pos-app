import React from 'react';

export const ProfileDetailCard = ({ title, icons }) => {
  return (
    <div className="border text-[#EEEEEE] rounded-2xl p-5 w-[45%] h-[220px]"> 
      <h3 className="text-gilroy text-xl px-5 text-left font-medium text-[#999999] mb-4 uppercase">{title}</h3>

      <div className="flex px-10 space-x-6 space-y-4"> 
        {icons.map((icon, index) => (
          <div key={index} className="flex flex-col items-center justify-start bg-white shadow-md rounded-lg p-4 w-20 h-20"> 
            <img src={icon.image} alt={`icon-${index}`} className="w-12 h-12 rounded-full mb-3" /> 
            <p className="text-sm mt-6 text-gray-500">{icon.title}</p> 
          </div>
        ))}
      </div>
    </div>
  );
};
