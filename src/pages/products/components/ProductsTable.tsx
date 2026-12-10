import { useMemo, useState } from "react";
import Table, { rowRenderer, type ColumnType } from "react-responsive-datatable-kit";
import { IoEyeOutline, IoPencilOutline, IoTrashOutline } from "react-icons/io5";

export interface ProductTableRow {
  id: number;
  name: string;
  description: string;
  category: string;
  price: number;
  stock: number;
  status: "Active" | "Inactive";
  imageUrl: string;
}

interface ProductsTableProps {
  products: ProductTableRow[];
  onDelete: (productId: number) => void;
  onView: (product: ProductTableRow) => void;
  onEdit: (product: ProductTableRow) => void;
}

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const ProductsTable = ({ products, onDelete, onView, onEdit }: ProductsTableProps) => {
  const [category, setCategory] = useState("All Categories");
  const [status, setStatus] = useState("All Status");

  const categories = useMemo(
    () => ["All Categories", ...Array.from(new Set(products.map((product) => product.category)))],
    [products],
  );

  const filteredProducts = useMemo(
    () =>
      products.filter((product) => {
        const matchesCategory = category === "All Categories" || product.category === category;
        const matchesStatus = status === "All Status" || product.status === status;
        return matchesCategory && matchesStatus;
      }),
    [products, category, status],
  );

  const columns = useMemo<ColumnType[]>(() => [
    {
      data: "imageUrl",
      title: "Product",
      searchable: true,
      orderable: true,
      width: 290,
      render: rowRenderer((cell, row) => {
        const product = row as ProductTableRow;
        return (
          <div className="flex min-w-0 items-center gap-3 py-1">
            <img
              src={String(cell || "")}
              alt={product.name}
              className="h-14 w-14 shrink-0 rounded-xl bg-slate-100 object-cover"
            />
            <div className="min-w-0">
              <p className="truncate font-semibold text-slate-800">{product.name}</p>
              <p className="mt-1 line-clamp-1 text-xs text-slate-500">{product.description}</p>
            </div>
          </div>
        );
      }),
    },
    {
      data: "category",
      title: "Category",
      searchable: true,
      orderable: true,
      width: 140,
      render: rowRenderer((cell) => (
        <span className="inline-flex rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">{String(cell)}</span>
      )),
    },
    {
      data: "price",
      title: "Price",
      searchable: false,
      orderable: true,
      width: 120,
      render: rowRenderer((cell) => (
        <span className="font-semibold text-slate-800">{money.format(Number(cell))}</span>
      )),
    },
    {
      data: "stock",
      title: "Stock",
      searchable: false,
      orderable: true,
      width: 90,
      render: rowRenderer((cell) => <span className="font-medium text-slate-700">{Number(cell)}</span>),
    },
    {
      data: "status",
      title: "Status",
      searchable: true,
      orderable: true,
      width: 120,
      render: rowRenderer((cell) => {
        const active = cell === "Active";
        return (
          <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${active ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${active ? "bg-emerald-500" : "bg-slate-400"}`} />
            {active ? "Active" : "Inactive"}
          </span>
        );
      }),
    },
    {
      id: "actions",
      data: null,
      title: "Actions",
      searchable: false,
      orderable: false,
      exportable: false,
      width: 130,
      render: rowRenderer((_cell, row) => {
        const product = row as ProductTableRow;
        return (
          <div className="flex items-center justify-end gap-1.5">
            <button type="button" title={`View ${product.name}`} aria-label={`View ${product.name}`} onClick={() => onView(product)} className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600">
              <IoEyeOutline size={17} />
            </button>
            <button type="button" title={`Edit ${product.name}`} aria-label={`Edit ${product.name}`} onClick={() => onEdit(product)} className="rounded-lg border border-slate-200 p-2 text-blue-600 transition hover:bg-blue-50">
              <IoPencilOutline size={17} />
            </button>
            <button type="button" title={`Delete ${product.name}`} aria-label={`Delete ${product.name}`} onClick={() => onDelete(product.id)} className="rounded-lg border border-rose-100 bg-rose-50 p-2 text-rose-600 transition hover:bg-rose-100">
              <IoTrashOutline size={17} />
            </button>
          </div>
        );
      }),
    },
  ], [onDelete, onEdit, onView]);

  return (const ProductsTable = ({ products, onDelete, onView, onEdit }: ProductsTableProps) => {
  const [category, setCategory] = useState("All Categories");
  const [status, setStatus] = useState("All Status");

  const categories = useMemo(
    () => ["All Categories", ...Array.from(new Set(products.map((product) => product.category)))],
    [products],
  );

  const filteredProducts = useMemo(
    () =>
      products.filter((product) => {
        const matchesCategory = category === "All Categories" || product.category === category;
        const matchesStatus = status === "All Status" || product.status === status;
        return matchesCategory && matchesStatus;
      }),
    [products, category, status],
  );

  // The table package owns local search, sorting, pagination and responsive rendering.
  // These listeners keep the row action buttons connected to the page callbacks.
  useMemo(() => {
    const view = (event: Event) => onView((event as CustomEvent<ProductTableRow>).detail);
    const edit = (event: Event) => onEdit((event as CustomEvent<ProductTableRow>).detail);
    const remove = (event: Event) => onDelete((event as CustomEvent<number>).detail);

    window.addEventListener("benishop:view-product", view);
    window.addEventListener("benishop:edit-product", edit);
    window.addEventListener("benishop:delete-product", remove);

    return () => {
      window.removeEventListener("benishop:view-product", view);
      window.removeEventListener("benishop:edit-product", edit);
      window.removeEventListener("benishop:delete-product", remove);
    };
  }, [onDelete, onEdit, onView]);

  return (
    <section className="mt-7 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-col gap-3 border-b border-slate-100 px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-base font-bold text-slate-800">All Products</h2>
          <p className="mt-1 text-xs text-slate-500">Browse, search and manage your inventory</p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <label className="sr-only" htmlFor="product-category-filter">Filter by category</label>
          <select
            id="product-category-filter"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="min-w-40 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500"
          >
            {categories.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
          <label className="sr-only" htmlFor="product-status-filter">Filter by status</label>
          <select
            id="product-status-filter"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            className="min-w-36 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500"
          >
            <option>All Status</option>
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </div>
      </div>

      <div className="p-3 sm:p-5">
        <Table
          mode="static"
          columns={columns}
          staticRows={filteredProducts}
          rowKey="id"
          pageSize={5}
          lang="en"
          theme="light"
          isSelectable
          columnVisibility
          className="benishop-products-table"
        />
      </div>
      <div className="border-t border-slate-100 px-5 py-3 text-xs text-slate-500">
        Showing {filteredProducts.length} matching products
      </div>
    </section>
  );
};

export default ProductsTable;

export const demoProducts: ProductTableRow[] = [
  { id: 1, name: "Men's Cotton Jacket", description: "Stylish and comfortable casual jacket", category: "Men's Clothing", price: 55.99, stock: 120, status: "Active", imageUrl: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=160&h=160&fit=crop" },
  { id: 2, name: "Wireless Headphones", description: "High quality sound with noise isolation", category: "Electronics", price: 29.99, stock: 85, status: "Active", imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=160&h=160&fit=crop" },
  { id: 3, name: "Sports Running Shoes", description: "Lightweight shoes for everyday running", category: "Shoes", price: 89.5, stock: 8, status: "Active", imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=160&h=160&fit=crop" },
  { id: 4, name: "Smart Watch", description: "Track your activity and daily health", category: "Electronics", price: 45, stock: 0, status: "Active", imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=160&h=160&fit=crop" },
  { id: 5, name: "Travel Backpack", description: "A practical backpack for every trip", category: "Bags", price: 79.99, stock: 72, status: "Active", imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=160&h=160&fit=crop" },
  { id: 6, name: "Classic White T-Shirt", description: "Soft cotton everyday essential", category: "Men's Clothing", price: 18.5, stock: 34, status: "Active", imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=160&h=160&fit=crop" },
  { id: 7, name: "Leather Wallet", description: "Minimal wallet with multiple card slots", category: "Accessories", price: 24, stock: 0, status: "Inactive", imageUrl: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=160&h=160&fit=crop" },
  { id: 8, name: "Desk Lamp", description: "Modern lamp for your workspace", category: "Home", price: 39.99, stock: 14, status: "Active", imageUrl: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=160&h=160&fit=crop" },
  { id: 9, name: "Sunglasses", description: "Classic frame with UV protection", category: "Accessories", price: 32, stock: 21, status: "Active", imageUrl: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=160&h=160&fit=crop" },
  { id: 10, name: "Ceramic Coffee Mug", description: "Simple mug for your morning coffee", category: "Home", price: 12.99, stock: 48, status: "Active", imageUrl: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=160&h=160&fit=crop" },
];
