import Button from "../base/button"
const HomeProfileCard = ({ cardData }) => {
    return (
       <div className=" w-1/2 p-4 font-gilroy mt-2 ">
        <div className="rounded-xl shadow-lg p-6 w-full ">
          <h2 className="text-gray-400 text-sm font-semibold mb-6 uppercase tracking-widest">{cardData.title}</h2>
          <div className="flex flex-col md:flex-row items-center space-y-6 md:space-y-0 md:space-x-6">
            <div className="relative flex-shrink-0 w-32 h-32 flex items-center justify-center">
              <img src={cardData.icon} alt="Progress" className="w-full h-full object-cover" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{cardData.mainText}</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-500">
                {cardData.items.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className=" h-[1px] bg-[#EEEEEE] mt-8"></div>
          <div className="mt-2">
           <Button variant="primary" className="w-full"> {cardData.buttonName}</Button>
          </div>
        </div>
      </div>
    )
  }
  
  export default HomeProfileCard