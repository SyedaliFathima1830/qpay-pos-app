export default function Card({ value, name }) {
    return (
      <div className="border border-gray-300 rounded-xl flex flex-col items-center justify-center w-58 h-35">
        <div className="text-green-700 font-bold text-3xl">{value}</div>
        <div className="text-gray-500 text-base mt-2">{name}</div>
      </div>
    );
  }
  