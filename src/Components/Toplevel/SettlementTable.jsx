import React from "react";

const transactions = [
  { name: "Lisa", date: "03 Sep, 2021", account: "/assets/qpay.svg", amount: "₹1,06,023", status: "Pending" },
  { name: "Lisa", date: "03 Sep, 2021", account: "/assets/phonepe.svg", amount: "₹1,023", status: "Failed" },
  { name: "Lisa", date: "03 Sep, 2021", account: "/assets/gpay.svg", amount: "₹1,023", status: "Success" },
  { name: "Lisa", date: "03 Sep, 2021", account: "/assets/paytym.svg", amount: "₹1,06,023", status: "Failed" },
  { name: "Lisa", date: "03 Sep, 2021", account: "/assets/phonepe.svg", amount: "₹1,023", status: "Failed" },
];

const StatusBadge = ({ status }) => {
  const statusClasses = {
    Pending: "border-yellow-500 text-yellow-600",
    Failed: "border-red-500 text-red-600",
    Success: "border-green-500 text-green-600",
  };

  return (
    <span
      className={`px-3 py-1 w-[120px] inline-block text-sm font-gilroy font-semibold border rounded-md text-center ${
        statusClasses[status] || "border-gray-400 text-gray-600"
      }`}
    >
      {status}
    </span>
  );
};

export default function SettlementTable() {
  return (
    <div className="w-[96%] mr-15 ">
      <div className="h-[500px] border border-gray-300 rounded-xl overflow-hidden">
        <table className="w-full border-collapse table-fixed">
          <thead
            className="font-gilroy font-semibold text-[14px] leading-[16px] tracking-[1.7px] uppercase"
            style={{ color: "rgba(153, 153, 153, 1)" }}
          >
            <tr>
              <th className="py-5 px-6 w-[40%] text-left">Name</th>
              <th className="py-5 px-7 w-[18%] text-left">Date & Time</th>
              <th className="py-5 px-6 w-[12%] text-left">Account</th>
              <th className="py-5 px-6 w-[12%] text-left">Amount</th>
              <th className="py-5 px-6 w-[14%] text-center">Status</th>
              <th className="py-5 px-6 w-[14%] text-right">Details</th>
            </tr>
          </thead>

          <tbody className="text-sm text-gray-800">
            {transactions.map((tx, idx) => (
              <tr
                key={idx}
                className="border-t border-gray-300 hover:bg-gray-50 transition duration-150"
              >
                <td className="py-4 px-6 font-gilroy font-semibold text-[18px] text-left">
                  {tx.name}
                </td>
                <td className="py-4 px-2 font-gilroy text-[16px]">{tx.date}</td>
                <td className="py-4 px-6 font-gilroy text-[16px] text-left flex items-center gap-2">
  From 
  <img src={tx.account} alt="loadin" className="w-5 h-5 inline-block" />
</td>

                <td className="py-4 px-5 font-gilroy font-semibold text-[16px] text-left">
                  {tx.amount}
                </td>
                <td className="py-4 px-9 text-center">
                  <StatusBadge status={tx.status} />
                </td>
                <td className="py-4 px-15 text-right text-green-700 font-gilroy font-semibold text-[16px] underline cursor-pointer">
                  View
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
