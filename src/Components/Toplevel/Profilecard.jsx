import React from 'react';
import { IoIosArrowForward } from 'react-icons/io';

export const ProfileCard = ({ icon, title, description }) => {
  return (
    <div className="bg-[#EEF8F2] rounded-lg shadow-md px-4 py-8 w-[21%] mt-10 mb-10 mr-8">
      <div className="flex items-center justify-between">
        <img src={icon} alt="Profile Icon" className="w-10 h-10 rounded-full object-cover" />
        <IoIosArrowForward className="text-[#42794A] text-2xl font-bold" />
      </div>

      <div className="mt-4 text-left">
        <h3 className="text-[#42794A] text-xl font-semibold">{title}</h3>
        <p className="text-[#999999] text-sm mt-1">{description}</p>
      </div>
    </div>
  );
};
