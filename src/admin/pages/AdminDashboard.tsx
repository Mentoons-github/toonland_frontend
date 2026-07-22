import { Users, Package, Smile, BookOpen, Music4, Puzzle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../hooks/reduxHooks";
import { useEffect } from "react";
import { fetchProductsThunk } from "../../features/redux/products/productThunk";
import { getAllUsersThunk } from "../../features/redux/user/userThunk";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { products } = useAppSelector((state) => state.product);
  const { allUsers } = useAppSelector((state) => state.user);

  useEffect(() => {
    dispatch(fetchProductsThunk());
    dispatch(getAllUsersThunk());
  }, []);

  const stats = [
    {
      label: "Users",
      value: allUsers.length,
      icon: <Users size={28} />,
      color: "from-blue-500 to-blue-600",
      navigate: "/admin/users",
    },
    {
      label: "Products",
      value: products.length,
      icon: <Package size={28} />,
      color: "from-orange-500 to-orange-600",
      navigate: "/admin/products",
    },
    {
      label: "Characters",
      value: 10,
      icon: <Smile size={28} />,
      color: "from-pink-500 to-pink-600",
      navigate: "/admin/characters",
    },
    {
      label: "Comics",
      value: 6,
      icon: <BookOpen size={28} />,
      color: "from-purple-500 to-purple-600",
      navigate: "/admin/comics",
    },
    {
      label: "Music",
      value: 15,
      icon: <Music4 size={28} />,
      color: "from-green-500 to-green-600",
      navigate: "/admin/music",
    },
    {
      label: "Quizzes",
      value: 25,
      icon: <Puzzle size={28} />,
      color: "from-red-500 to-red-600",
      navigate: "/admin/quizzes",
    },
  ];

  return (
    <div className="pt-3  md:p-6 ">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <div
            key={stat.label}
            onClick={() => navigate(stat.navigate)}
            className="bg-white dark:bg-secondary rounded-2xl p-6 shadow hover:shadow-xl transition cursor-pointer border"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500">{stat.label}</p>

                <h2 className="text-4xl font-bold mt-2">{stat.value}</h2>
              </div>

              <div
                className={`h-16 w-16 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white`}
              >
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 bg-white rounded-2xl p-6 shadow border">
        <h2 className="text-xl font-bold mb-5">Quick Actions</h2>

        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => navigate("/admin/products")}
            className="rounded-xl bg-yellow-400 px-5 py-3 font-semibold"
          >
            + Add Product
          </button>

          <button
            onClick={() => navigate("/admin/characters")}
            className="rounded-xl bg-pink-500 text-white px-5 py-3 font-semibold"
          >
            + Add Character
          </button>

          <button
            onClick={() => navigate("/admin/quizzes")}
            className="rounded-xl bg-blue-500 text-white px-5 py-3 font-semibold"
          >
            + Create Quiz
          </button>

          <button
            onClick={() => navigate("/admin/comics")}
            className="rounded-xl bg-green-500 text-white px-5 py-3 font-semibold"
          >
            + Upload Comic
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
