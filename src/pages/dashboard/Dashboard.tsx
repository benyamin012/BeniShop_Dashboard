import TopCartDashboard from "./components/TopCartOfDashboard";

import { AiOutlineShopping } from "react-icons/ai";
import { FaUsers } from "react-icons/fa";
import { MdOutlineProductionQuantityLimits } from "react-icons/md";
import { FaDollarSign } from "react-icons/fa";

import SalesOverview from "./components/SalesOverview";
import RecentOrder from "./components/RecentOrder";
import SellingProducts from "./components/SellingProducts";
import PieAnimation from "./components/PieAnimation";
const DashboardPage = () => {
  return (
    <div className="w-full px-9 py-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <TopCartDashboard
          icon={<AiOutlineShopping color="#1455fa" size={25} />}
          iconBg="bg-[#e8f0ff]"
          title="Total Orders"
          price="1,250"
          description="Total orders received"
          data={[10, 25, 40, 5, 25, 60, 12]}
          color="#1455fa"
        />

        <TopCartDashboard
          icon={<FaUsers color="#2ca352" size={25} />}
          iconBg="bg-[#edfaf3]"
          title="Total Customers"
          price="850"
          description="Registered customers"
          data={[50, 20, 15, 35, 10, 10, 27]}
          color="#2ca352"
        />

        <TopCartDashboard
          icon={<MdOutlineProductionQuantityLimits color="#8240f5" size={25} />}
          iconBg="bg-[#f3edfc]"
          title="Total Products"
          price="320"
          description="Available products"
          data={[10, 65, 45, 35, 25, 40, 15]}
          color="#8240f5"
        />

        <TopCartDashboard
          icon={<FaDollarSign color="#f58c14" size={25} />}
          iconBg="bg-[#fff2de]"
          title="Total Revenue"
          price="$12,500"
          description="Total revenue generated"
          data={[10, 20, 15, 30, 25, 40, 35]}
          color="#f58c14"
        />
      </div>
      <div className="flex  gap-2.5">
        <SalesOverview />

        <RecentOrder />
      </div>
      <div className="flex  gap-2.5">
        <SellingProducts />
        <PieAnimation />
      </div>
    </div>
  );
};

export default DashboardPage;
