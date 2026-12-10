import { useEffect, useState, type FormEvent } from "react";
import { IoImageOutline } from "react-icons/io5";
import Modal from "../../../components/common/Modal";

export interface CreateProductPayload {
  name: string;
  persianName: string;
  categoryId: number;
  priceIrr: number;
  priceUsd: number | null;
  stock: number;
  discountPercent: number;
  imageUrl: string;
  description: string;
  descriptionFa: string;
  isActive: boolean;
}

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit?: (product: CreateProductPayload) => void;
}

const initialValues = {
  name: "",
  persianName: "",
  categoryId: "",
  priceIrr: "",
  priceUsd: "",
  stock: "0",
  discountPercent: "0",
  imageUrl: "",
  description: "",
  descriptionFa: "",
  isActive: true,
};

const inputClassName =
  "mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-3 focus:ring-blue-500/10";

const labelClassName = "block text-sm font-medium text-slate-700";

const AddProductModal = ({
  isOpen,
  onClose,
  onSubmit,
}: AddProductModalProps) => {
  const [values, setValues] = useState(initialValues);
  const [formMessage, setFormMessage] = useState("");

  useEffect(() => {
    if (!isOpen) {
      setValues(initialValues);
      setFormMessage("");
    }
  }, [isOpen]);

  const updateField = (field: keyof typeof initialValues, value: string | boolean) => {
    setValues((current) => ({ ...current, [field]: value }));
    setFormMessage("");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const product: CreateProductPayload = {
      name: values.name.trim(),
      persianName: values.persianName.trim(),
      categoryId: Number(values.categoryId),
      priceIrr: Number(values.priceIrr),
      priceUsd: values.priceUsd.trim() ? Number(values.priceUsd) : null,
      stock: Number(values.stock),
      discountPercent: Number(values.discountPercent),
      imageUrl: values.imageUrl.trim(),
      description: values.description.trim(),
      descriptionFa: values.descriptionFa.trim(),
      isActive: values.isActive,
    };

    onSubmit?.(product);
    setFormMessage(
      "فرم معتبر است. برای ذخیره نهایی محصول، باید این فرم به API محصولات متصل شود.",
    );
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Add New Product"
      description="Enter the product details. Fields marked with * are required."
      size="xl"
      footer={
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
          >
            Cancel
          </button>
          <button
            type="submit"
            form="add-product-form"
            className="rounded-lg bg-[#0645f5] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Validate Product
          </button>
        </div>
      }
    >
      <form id="add-product-form" onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className={labelClassName}>
            Product name *
            <input
              required
              maxLength={200}
              value={values.name}
              onChange={(event) => updateField("name", event.target.value)}
              placeholder="e.g. Wireless Headphones"
              className={inputClassName}
            />
          </label>
          <label className={labelClassName}>
            Persian name
            <input
              maxLength={200}
              dir="rtl"
              value={values.persianName}
              onChange={(event) => updateField("persianName", event.target.value)}
              placeholder="مثلاً هدفون بی‌سیم"
              className={inputClassName}
            />
          </label>
          <label className={labelClassName}>
            Category ID *
            <input
              required
              type="number"
              min="1"
              step="1"
              value={values.categoryId}
              onChange={(event) => updateField("categoryId", event.target.value)}
              placeholder="Enter an existing category ID"
              className={inputClassName}
            />
          </label>
          <label className={labelClassName}>
            Stock quantity *
            <input
              required
              type="number"
              min="0"
              step="1"
              value={values.stock}
              onChange={(event) => updateField("stock", event.target.value)}
              className={inputClassName}
            />
          </label>
          <label className={labelClassName}>
            Price (Toman) *
            <input
              required
              type="number"
              min="0"
              step="1"
              value={values.priceIrr}
              onChange={(event) => updateField("priceIrr", event.target.value)}
              placeholder="e.g. 1250000"
              className={inputClassName}
            />
          </label>
          <label className={labelClassName}>
            Price (USD)
            <input
              type="number"
              min="0"
              step="0.01"
              value={values.priceUsd}
              onChange={(event) => updateField("priceUsd", event.target.value)}
              placeholder="Optional"
              className={inputClassName}
            />
          </label>
          <label className={labelClassName}>
            Discount (%)
            <input
              type="number"
              min="0"
              max="100"
              step="1"
              value={values.discountPercent}
              onChange={(event) => updateField("discountPercent", event.target.value)}
              className={inputClassName}
            />
          </label>
          <div className="flex items-end">
            <label className="flex w-full cursor-pointer items-center justify-between rounded-lg border border-slate-200 px-3 py-3 text-sm text-slate-700">
              <span>
                Product status
                <span className="mt-0.5 block text-xs text-slate-400">Available in store</span>
              </span>
              <input
                type="checkbox"
                checked={values.isActive}
                onChange={(event) => updateField("isActive", event.target.checked)}
                className="h-4 w-4 accent-blue-600"
              />
            </label>
          </div>
        </div>

        <div>
          <label className={labelClassName}>
            Image URL
            <input
              type="url"
              maxLength={1000}
              value={values.imageUrl}
              onChange={(event) => updateField("imageUrl", event.target.value)}
              placeholder="https://example.com/product-image.jpg"
              className={inputClassName}
            />
          </label>
          {values.imageUrl && (
            <div className="mt-3 flex items-center gap-3 rounded-lg border border-slate-100 bg-slate-50 p-3">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white">
                <img
                  src={values.imageUrl}
                  alt="Product preview"
                  className="h-full w-full object-contain"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
                <IoImageOutline className="hidden text-slate-300" size={24} />
              </div>
              <span className="text-xs text-slate-500">Image preview</span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className={labelClassName}>
            Description
            <textarea
              rows={4}
              maxLength={5000}
              value={values.description}
              onChange={(event) => updateField("description", event.target.value)}
              placeholder="Describe the product in English..."
              className={inputClassName + " resize-y"}
            />
          </label>
          <label className={labelClassName}>
            Persian description
            <textarea
              rows={4}
              maxLength={5000}
              dir="rtl"
              value={values.descriptionFa}
              onChange={(event) => updateField("descriptionFa", event.target.value)}
              placeholder="توضیحات محصول به فارسی..."
              className={inputClassName + " resize-y"}
            />
          </label>
        </div>

        {formMessage && (
          <p role="status" className="rounded-lg border border-blue-100 bg-blue-50 px-4 py-3 text-sm leading-6 text-blue-700">
            {formMessage}
          </p>
        )}
      </form>
    </Modal>
  );
};

export default AddProductModal;
