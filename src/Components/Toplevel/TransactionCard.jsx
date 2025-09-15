import Button from "../base/button";
const TransactionCard = ({ title, settlementValue, transactions, onSettle }) => {
  return (
    <div className="w-1/2  h-screen  p-4">
      <div className="bg-white rounded-2xl shadow-lg p-6 w-full  font-sans flex flex-col space-y-4">

        <div className="flex justify-between items-center text-gray-500 mb-2">
          <span className="font-semibold text-xs">{title}</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-chevron-right"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </div>

        <div className="flex justify-between items-center mb-4">
          <span className="text-3xl font-bold text-gray-800">{settlementValue}</span>
        </div>

        <div className="flex flex-col space-y-4">
          {transactions.map((transaction, index) => (
            <div key={index} className="flex justify-between items-center py-2">
              <div className="flex flex-col">
                <span className="font-medium text-gray-800">{transaction.name}</span>
                <span className="text-xs text-gray-500 mt-1">{transaction.date}</span>
              </div>
              <span className="text-sm font-semibold text-black">{transaction.amount}</span>
            </div>
          ))}
        </div>

        <Button variant="primary"> settle Now </Button>
      </div>
    </div>
  );
};

export default TransactionCard;