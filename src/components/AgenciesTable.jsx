import { Eye } from "lucide-react";
import icon from '../assets/level-icon.png'

const agencies = [
  { id: "0012300", name: "StarHost...", level: "LV.1", diamonds: "100M", beans: "100K", coinSell: "14K", coinBuy: "100K", location: "Bangladesh", status: "active" },
  { id: "00122301", name: "Elite Broa...", level: "LV.1", diamonds: "100K", beans: "100K", coinSell: "120K", coinBuy: "100M", location: "Bangladesh", status: "active" },
  { id: "001", name: "Premium...", level: "LV.1", diamonds: "100K", beans: "100M", coinSell: "90K", coinBuy: "100M", location: "Bangladesh", status: "active" },
  { id: "09401", name: "StarHost...", level: "LV.1", diamonds: "100K", beans: "100K", coinSell: "99K", coinBuy: "100K", location: "Bangladesh", status: "active" },
  { id: "0091", name: "StarHost...", level: "LV.1", diamonds: "100K", beans: "100K", coinSell: "100K", coinBuy: "100K", location: "Bangladesh", status: "active" },
  { id: "001100", name: "Premium...", level: "LV.1", diamonds: "100K", beans: "100K", coinSell: "100K", coinBuy: "100K", location: "Bangladesh", status: "active" },
];

export default function AgenciesTable() {
  return (
    <div className="bg-sky-100/50 rounded-3xl overflow-hidden shadow-xl">
      <div className="overflow-x-auto">
        <table className="w-full">
          {/* Table Header */}
          <thead>
            <tr className="bg-sky-100/50 text-gray-600 text-sm font-semibold">
              <th className="px-8 py-5 text-left">User ID</th>
              <th className="px-8 py-5 text-left">Name</th>
              <th className="px-8 py-5 text-left">Level</th>
              <th className="px-8 py-5 text-left">Diamonds</th>
              <th className="px-8 py-5 text-left">Beans</th>
              <th className="px-8 py-5 text-left">Coin Sell</th>
              <th className="px-8 py-5 text-left">Coin Buy</th>
              <th className="px-8 py-5 text-left">Location</th>
              <th className="px-8 py-5 text-left">Status</th>
              <th className="px-8 py-5 text-left">Action</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-sky-100">
            {agencies.map((agency) => (
              <tr
                key={agency.id}
                className="hover:bg-sky-100/50 transition-all duration-200"
              >
                {/* User ID */}
                <td className="px-8 py-6 font-bold text-gray-800">
                  {agency.id}
                </td>

                {/* Name */}
                <td className="px-8 py-6 text-gray-700 font-medium">
                  {agency.name}
                </td>

                {/* Level Badge */}
                <td className="px-8 py-6">
                  <span className="inline-flex items-center gap-1.5 bg-gradient-to-b from-[#DCE0ED] to-[#705996] text-white text-xs font-bold px-4 py-2 rounded-full shadow-sm">
                    <img src={icon} alt='icon' className="w-4"/>
                    {agency.level}
                  </span>
                </td>

                {/* Diamonds */}
                <td className="px-8 py-6 font-semibold text-gray-800">
                  {agency.diamonds}
                </td>

                {/* Beans */}
                <td  className="px-8 py-6 font-semibold text-gray-800">
                  {agency.beans}
                </td>

                {/* Coin Sell */}
                <td className="px-8 py-6 font-semibold text-gray-800">
                  {agency.coinSell}
                </td>

                {/* Coin Buy */}
                <td className="px-8 py-6 font-semibold text-gray-800">
                  {agency.coinBuy}
                </td>

                {/* Location */}
                <td className="px-8 py-6 text-gray-800 font-semibold">
                  {agency.location}
                </td>

                {/* Status */}
                <td className="px-8 py-6">
                  <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-bold text-green-800 bg-green-100 shadow-sm">
                    {agency.status}
                  </span>
                </td>

                {/* Action - Eye Icon */}
                <td className="px-8 py-6">
                  <button className="text-gray-500 hover:text-gray-700 transition">
                    <Eye className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}