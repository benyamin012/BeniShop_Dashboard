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
import ProductsTable, {
  demoProducts,
  type ProductTableRow,
} from "./components/ProductsTable";

const ProductsPage = () => {
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [products, setProducts] = useState<ProductTableRow[]>(demoProducts);

  const handleProductSubmit = (product: CreateProductPayload) => {
    const categories: Record<number, string> = {
      1: "Electronics",
      2: "Men's Clothing",
      3: "Shoes",
      4: "Bags",
      5: "Home",
      6: "Accessories",
    };

    setProducts((current) => [
      {
        id: Math.max(0, ...current.map((item) => item.id)) + 1,
        name: product.name,
        description: product.description || product.descriptionFa || "No description provided",
        category: categories[product.categoryId] ?? `Category #${product.categoryId}`,
        price: product.priceUsd ?? product.priceIrr,
        currency: product.priceUsd === null ? "IRR" : "USD",
        stock: product.stock,
        status: product.isActive ? "Active" : "Inactive",
        imageUrl: product.imageUrl || "https://placehold.co/160x160/e2e8f0/64748b?text=Product",
      },
      ...current,
    ]);
    setIsAddProductOpen(false);
  };

  const handleDeleteProduct = (productId: number) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    setProducts((current) => current.filter((product) => product.id !== productId));
  };

  const handleViewProduct = (product: ProductTableRow) => {
    window.alert(`${product.name}\nCategory: ${product.category}\nPrice: ${product.currency === "USD" ? "$" : "IRR "}${product.price}\nStock: ${product.stock}`);
  };

  const handleEditProduct = (product: ProductTableRow) => {
    window.alert(`Edit form will be added next.\nSelected product: ${product.name}`);
  };

  return (
    <div className="w-full px-4 py-5 sm:px-6 xl:px-9">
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
          price={String(products.length)}
          description="Products in your catalog"
          data={[10, 25, 40, 5, 25, 60, 12]}
          color="#1100ff"
        />
        <TopCartDashboard
          icon={<IoIosCheckmarkCircle color="#02b55e" size={40} />}
          iconBg="bg-[#daf5e7]"
          title="Active Products"
          price={String(products.filter((product) => product.status === "Active").length)}
          description="Currently active"
          data={[50, 20, 15, 35, 10, 10, 27]}
          color="#02b55e"
        />
        <TopCartDashboard
          icon={<CgDanger color="#fc9014" size={40} />}
          iconBg="bg-[#ffebd6]"
          title="Low Stock"
          price={String(products.filter((product) => product.stock > 0 && product.stock <= 10).length)}
          description="10 units or less"
          data={[10, 65, 45, 35, 25, 40, 15]}
          color="#fc9014"
        />
        <TopCartDashboard
          icon={<IoIosCloseCircleOutline color="#8523fc" size={40} />}
          iconBg="bg-[#eadbff]"
          title="Out of Stock"
          price={String(products.filter((product) => product.stock === 0).length)}
          description="No inventory available"
          data={[10, 20, 10, 10, 25, 30, 35]}
          color="#8523fc"
        />
      </div>

      <ProductsTable
        products={products}
        onDelete={handleDeleteProduct}
        onView={handleViewProduct}
        onEdit={handleEditProduct}
      />

      <AddProductModal
        isOpen={isAddProductOpen}
        onClose={() => setIsAddProductOpen(false)}
        onSubmit={handleProductSubmit}
      />
    </div>
  );
};

export default ProductsPage;
