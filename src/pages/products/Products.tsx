import { useState } from "react";
import TopCartDashboard from "../dashboard/components/TopCartOfDashboard";
import { RxCube } from "react-icons/rx";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { CgDanger } from "react-icons/cg";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { IoMdAdd } from "react-icons/io";
import AddProductModal, {
  type CreateProductPayload,
} from "./components/AddProductModal";

const ProductsPage = () => {
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);

  const handleProductSubmit = (product: CreateProductPayload) => {
    // The dashboard is not connected to the products API yet.
    // Keep the payload ready for the API integration step.
    console.info("Product form validated:", product);
  };

  return (
    <div className="w-full px-9 py-5">
      <div className="mb-2 flex flex-col justify-between gap-4 sm:flex-row">
        <div>
          <h1 className="mb-1 text-3xl font-bold text-slate-800">Products</h1>
          <p className="pb-5 text-[14px] font-medium text-gray-650">
            Manage and organize your store products
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsAddProductOpen(true)}
          className="mb-8 flex items-center justify-center gap-2.5 self-start rounded-lg bg-[#0040ff] px-4 py-3 font-medium text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          <IoMdAdd size={25} />
          Add New Product
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <TopCartDashboard
          icon={<RxCube size={40} />}
          iconBg="bg-[#d7e4fd]"
          title="Total Products"
          price="96"
          description="+14% from last month"
          data={[10, 25, 40, 5, 25, 60, 12]}
          color="#1100ff"
        />

        <TopCartDashboard
          icon={<IoIosCheckmarkCircle color="#02b55e" size={40} />}
          iconBg="bg-[#daf5e7]"
          title="Active Products"
          price="82"
          description="+8% from last month"
          data={[50, 20, 15, 35, 10, 10, 27]}
          color="#02b55e"
        />

        <TopCartDashboard
          icon={<CgDanger color="#fc9014" size={40} />}
          iconBg="bg-[#ffebd6]"
          title="Low Stock"
          price="8"
          description="+2% form last month"
          data={[10, 65, 45, 35, 25, 40, 15]}
          color="#fc9014"
        />

        <TopCartDashboard
          icon={<IoIosCloseCircleOutline color="#8523fc" size={40} />}
          iconBg="bg-[#eadbff]"
          title="Out of Stock"
          price="6"
          description="-1% from last month"
          data={[10, 20, 10, 10, 25, 30, 35]}
          color="#8523fc"
        />
      </div>

      <AddProductModal
        isOpen={isAddProductOpen}
        onClose={() => setIsAddProductOpen(false)}
        onSubmit={handleProductSubmit}
      />
    </div>
  );
};

export default ProductsPage;
