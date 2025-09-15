import Button from '../base/button';

export const FirstCard = ()=>{
return (
    <>
     <div
        className="h-[35%] w-[95%] rounded-xl p-[2px] overflow-hidden"
        style={{
          background:
            "linear-gradient(90deg, rgba(66,121,74,1) 48%, rgba(97,206,112,1) 100%)",
        }}
      >
        <div className="w-full h-full flex rounded-lg overflow-hidden bg-white">
          <div
            className="flex flex-col items-start pl-6 pt-4 text-white"
            style={{
              width: "60%",
              background:
                "linear-gradient(90deg, rgba(66,121,74,1) 48%, rgba(97,206,112,1) 100%)",
              clipPath: "polygon(0 0, 100% 0, 80% 100%, 0% 100%)",
            }}
          >
            <p className="px-4  text-4xl font-gilroy font-extrabold">Pay 1/ month* for the QPay</p>
            <h2 className="px-4 text-4xl font-gilroy font-extrabold">POS Device</h2>
            <p className="px-4 py-3 text-xs font-gilroy opacity-90">
              One device for accepting all modes of payments
            </p>
           
            <Button variant="secondary" className=" m-3 font-semibold rounded-lg" style={{ color: "rgba(66, 121, 74, 1)", backgroundColor: "#FFFFFF", }}>
             
              Download App now
            </Button>
          </div>
          <div className="w-[40%] h-full flex items-end justify-center bg-white">
            <img
              src="/assets/billpayment.svg"
              alt="Content"
              className="h-[90%] object-contain"
            />
          </div>
        </div>
      </div>
    </>
);
}
