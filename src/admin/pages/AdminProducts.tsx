import { Eye, PenSquare, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../hooks/reduxHooks";
import {
  deleteProductsThunk,
  fetchProductsThunk,
} from "../../features/redux/products/productThunk";
import type { Products } from "../../Types/products.types";
import ViewProductModal from "../components/modal/product/ViewProductModal";
import AddProductModal from "../components/modal/product/AddProductModal";
import DeleteModal from "../../components/Modals/DeleteModal";

const AdminProducts = () => {
  const dispatch = useAppDispatch();

  const { products, loading } = useAppSelector((state) => state.product);
  const [viewProductModalOpen, setViewProductModalOpen] =
    useState<boolean>(false);
  const [selectedProduct, setSelectedProduct] = useState<Products | null>(null);
  const [addProductModalOpen, setAddProductModalOpen] =
    useState<boolean>(false);
  const [editProductModalOpen, setEditProductModalOpen] =
    useState<boolean>(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState<boolean>(false);

  useEffect(() => {
    dispatch(fetchProductsThunk());
  }, [dispatch]);

  const handleViewProduct = (product: Products) => {
    if (!product) return;
    setSelectedProduct(product);
    setViewProductModalOpen(true);
  };

  const handleEditProduct = (product: Products) => {
    if (!product) return;
    setSelectedProduct(product);
    setEditProductModalOpen(true);
  };

  const handleDelete = (product: Products) => {
    setDeleteModalOpen(true);
    setSelectedProduct(product);
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Products</h1>
          <p className="text-gray-500">Total Products: {products.length}</p>
        </div>
        <div>
          <button
            onClick={() => setAddProductModalOpen(true)}
            className="px-5 py-2 bg-[#45A8C7] hover:bg-[#29afd7] rounded-md text-white"
          >
            Add Product +
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl bg-white shadow">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="px-4 py-3 text-left">Image</th>
                <th className="px-4 py-3 text-left">Product Title</th>
                <th className="px-4 py-3 text-left">Product Price</th>
                <th className="px-4 py-3 text-left">Offer Price</th>
                <th className="px-4 py-3 text-left">Total Pages</th>
                <th className="px-4 py-3 text-left">Page Size</th>
                <th className="px-4 py-3 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={5} className="py-10 text-center">
                    Loading quizzes...
                  </td>
                </tr>
              ) : products.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-10 text-center text-gray-500">
                    No quizzes found.
                  </td>
                </tr>
              ) : (
                products.map((product) => (
                  <tr
                    key={product._id}
                    className="border-b transition hover:bg-gray-50"
                  >
                    <td className="px-4 py-3">
                      <img
                        src={product.thumbnails?.[0]}
                        alt={product.title}
                        className="h-14 w-14 rounded-lg border object-cover"
                      />
                    </td>

                    <td className="px-4 py-3 font-medium">{product.title}</td>

                    <td className="px-4 py-3 ">
                      <span className="rounded-full bg-blue-100 px-3 py-1 text- font-medium text-blue-700">
                        ₹{product.price}
                      </span>
                    </td>

                    <td className="px-4 py-3 ">
                      <span className="rounded-full bg-blue-100 px-3 py-1 text- font-medium text-green-700">
                        ₹{product.offerPrice}
                      </span>
                    </td>

                    <td className="px-4 py-3 font-medium">{product.pages}</td>

                    <td className="px-4 py-3 font-medium">{product.size}</td>

                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center gap-3 h-full">
                        <button
                          className="font-semibold text-blue-800 hover:text-blue-600"
                          onClick={() => handleViewProduct(product)}
                        >
                          <Eye size={20} />
                        </button>

                        <button
                          className="font-semibold text-yellow-400 hover:text-yellow-600"
                          onClick={() => handleEditProduct(product)}
                        >
                          <PenSquare size={20} />
                        </button>

                        <button
                          className="font-semibold text-red-600 hover:text-red-700"
                          onClick={() => handleDelete(product)}
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      {viewProductModalOpen && (
        <ViewProductModal
          isOpen={viewProductModalOpen}
          onClose={() => setViewProductModalOpen(false)}
          product={selectedProduct}
        />
      )}
      {addProductModalOpen && (
        <AddProductModal
          isOpen={addProductModalOpen}
          onClose={() => setAddProductModalOpen(false)}
        />
      )}
      {editProductModalOpen && (
        <AddProductModal
          isOpen={editProductModalOpen}
          onClose={() => setEditProductModalOpen(false)}
          productForEdit={selectedProduct}
        />
      )}
      {deleteModalOpen && (
        <DeleteModal
          item="Product"
          onClose={() => setDeleteModalOpen(false)}
          onConfirm={() => {
            if (selectedProduct) {
              dispatch(deleteProductsThunk(selectedProduct._id));
            }
            setDeleteModalOpen(false);
          }}
        />
      )}
    </div>
  );
};

export default AdminProducts;
