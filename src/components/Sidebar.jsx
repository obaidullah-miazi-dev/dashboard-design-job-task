import {
  Home,
  Users,
  Building2,
  Coins,
  Video,
  History,
  Trophy,
  Shield,
  BarChart3,
  Gift,
  Settings,
} from "lucide-react";
import logo from '../assets/logo.png'

const menuItems = [
  { icon: Home, label: "Dashboard", active: true },
  { icon: Users, label: "Users" },
  { icon: Building2, label: "Agencies" },
  { icon: Coins, label: "Coin Management" },
  { icon: Video, label: "Live Streams" },
  { icon: History, label: "Transaction History" },
  { icon: Trophy, label: "PK Masters" },
  { icon: Shield, label: "Kyc Centre" },
  { icon: BarChart3, label: "Analytics" },
  { icon: Gift, label: "Gifts & Assets" },
  { icon: Settings, label: "Settings" },
];

export default function Sidebar() {
  return (
    <aside className="w-64 my-8 mx-5 bg-sky-100/50 rounded-3xl shadow-2xl overflow-hidden flex flex-col">
      {/* Logo & Title */}
      <div className="p-6 border-b border-sky-200">
        <div className="flex items-center gap-3 mb-2">
          {/* Pen Live Logo - Gradient Pen Icon */}
          <div className="relative">
            <div className="w-12 h-12  rounded-xl flex items-center justify-center">
              <img src={logo} alt="" />
            </div>
          </div>
          <div>
            <h1 className="text-2xl font-bold bg-purple-600  bg-clip-text text-transparent">
              Pen Live
            </h1>
            <p className="text-orange-500 font-semibold text-lg -mt-1">Admin Panel</p>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 px-4 py-6 space-y-1">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <a
              key={index}
              href="#"
              className={`flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-200 group hover:text-orange-500`}
            >
              <Icon
                className={`w-6 h-6 ${
                  item.active
                    ? "text-orange-500"
                    : "text-gray-500 "
                }`}
                strokeWidth={item.active ? 2.5 : 2}
              />
              <span className={`font-medium text-lg  ${item.active ? "text-orange-500" : ""}`}>
                {item.label}
              </span>
            </a>
          );
        })}
      </nav>

     
    </aside>
  );
}