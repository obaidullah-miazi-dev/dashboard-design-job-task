import {
  Building2,
  Coins,
  BarChart3,
  LogOut,
  Filter,
  Upload,
} from "lucide-react";
import Sidebar from "./components/Sidebar";
import AgenciesTable from "./components/AgenciesTable";
import userImg from "./assets/userImg.png";

export default function App() {
  return (
    <>
      <header className="bg-[#ebf6ff] shadow-2xl px-8 py-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img src={userImg} alt="Admin" className="w-10 h-10 rounded-full" />
          <div>
            <p className="text-lg font-semibold text-[#7822E4]">@Mumtahina</p>
            <p className="text-xs text-gray-400">admin id : 090990</p>
          </div>
        </div>
        <button className="text-[#BE8283] hover:text-red-600 transition flex justify-center items-center gap-1">
          <LogOut className="w-6 h-6" /> Logout
        </button>
      </header>
      <div className="min-h-screen bg-[#90b4c8] flex">
        <Sidebar />

        {/* Main Content */}
        <div className="flex-1">
          {/* Header */}

          {/* Dashboard Content */}
          <main className="p-8 ">
            <div className="bg-sky-100/50 p-8 rounded-2xl mb-4">
              <div className="flex items-center justify-between mb-8 ">
                <div>
                  <h1 className="text-2xl font-bold text-gray-800">
                    Dashboard
                  </h1>
                  <p className="text-gray-600">
                    Manage your app from your dashboard
                  </p>
                </div>
                <button className="flex items-center gap-2 border border-gray-200 font-semibold shadow-xl px-5 py-1 rounded-xl hover:shadow-lg transition">
                  Export Data
                  <Upload className="w-4 h-4" />
                </button>
              </div>

              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {/* Total Agencies */}
                <div className="bg-[#EAE7F8] p-6 rounded-2xl shadow-md">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-gray-700 font-bold text-xl">
                      Total Agencies
                    </h3>

                    <Building2 className="w-10 h-10 text-purple-600" />
                  </div>

                  <p className="text-5xl font-bold text-gray-800 mt-2 mb-4">
                    3
                  </p>

                  <span className="text-lg text-green-600 font-medium">
                    +3 this month
                  </span>
                </div>

                {/* Total Coin Sales */}
                <div className="bg-[#E4F1FA] p-6 rounded-2xl shadow-md">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-gray-700 font-bold text-xl">
                      Total Coin Sales
                    </h3>

                    <Coins className="w-10 h-10 text-blue-600" />
                  </div>

                  <p className="text-5xl font-bold text-gray-800 mt-2 mb-4">
                    5.3M
                  </p>

                  <span className="text-lg text-green-600 font-medium">
                    +3 this month
                  </span>
                </div>

                {/* Avg Commission */}
                <div className="bg-[#D8FFDF] p-6 rounded-2xl shadow-md">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-gray-700 font-bold text-xl">
                      Avg Commission
                    </h3>

                    <BarChart3 className="w-10 h-10 text-green-600" />
                  </div>

                  <p className="text-5xl font-bold text-gray-800 mt-2 mb-4">
                    10.0%
                  </p>

                  <span className="text-lg text-green-600 font-medium">
                    +3 this month
                  </span>
                </div>
              </div>
            </div>

            {/* Agencies Table */}

            <div className="my-5 flex items-center justify-between">
              <input
                type="text"
                placeholder="Search by agency ID or name"
                className="px-4 py-2  rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 flex-1  mr-2 bg-sky-100/50"
              />
              <div className="flex gap-3">
                <button className="flex bg-white/80 text-orange-500 items-center justify-center gap-2 px-5  rounded-full hover:bg-gray-50">
                  <Filter size={16} />
                  Filter
                </button>

                <button className="flex items-center gap-2 bg-orange-500 text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg">
                  Add Agency
                </button>
              </div>
            </div>

            <AgenciesTable />
          </main>
        </div>
      </div>
    </>
  );
}
