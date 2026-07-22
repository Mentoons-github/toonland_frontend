import { Outlet, NavLink } from "react-router-dom";
import { AiFillHome } from "react-icons/ai";
import { FaMusic, FaUsers } from "react-icons/fa";
import { FaBookOpenReader, FaCartShopping } from "react-icons/fa6";
import { MdQuiz } from "react-icons/md";
import { useState } from "react";
import { IoNewspaperOutline } from "react-icons/io5";
import { X } from "lucide-react";
import { LuFileBadge2 } from "react-icons/lu";

const SIDEBARDATA = [
  { name: "Dashboard", url: "dashboard", icon: <AiFillHome /> },
  { name: "Users", url: "users", icon: <FaUsers /> },
  { name: "Products", url: "products", icon: <FaCartShopping /> },
  {
    name: "Blogs",
    url: "blogs",
    icon: <IoNewspaperOutline />,
  },
  { name: "Quiz", url: "quiz", icon: <MdQuiz /> },
  { name: "Music", url: "music", icon: <FaMusic /> },
  { name: "Comics", url: "comics", icon: <FaBookOpenReader /> },
  { name: "Badges", url: "badges", icon: <LuFileBadge2 /> },
];

const AdminLayout = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div
      className="flex h-screen overflow-hidden "
      style={{ fontFamily: "Fredoka, sans-serif" }}
    >
      {" "}
      <aside
        className={`
          fixed top-0 left-0 h-full w-64 md:p-4 z-50  bg-cover bg-center transition-transform duration-300 border-r-4 border-[#1a1b41]
          overflow-y-auto hide-scrollbar
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"} 
          lg:static lg:translate-x-0 lg:w-80
        `}
        style={{
          backgroundImage: "url('/common/2.jpg')",
        }}
      >
        <button
          className="lg:hidden absolute top-4 right-4 text-[#1a1b4] drop-shadow-[1px_1px_0_#6B1E3A]"
          onClick={() => setSidebarOpen(false)}
        >
          <X />
        </button>

        <img
          src="/Logo/logo.png"
          alt="logo"
          className="mb-6 mt-10 lg:mt-0 h-26 mx-auto "
        />

        <nav className="space-y-2 flex flex-col mb-5">
          {SIDEBARDATA.map((ele, ind) => (
            <div key={ind}>
              <NavLink
                to={ele.url}
                onClick={() => {
                  setSidebarOpen(false);
                }}
                className={({ isActive }) =>
                  `text-lg p-3 rounded-lg w-full flex items-center gap-2 transition font-semibold${
                    isActive
                      ? " bg-accent text-[#712222] drop-shadow-[1px_1px_0_#1a1b41] font-semibold border-[#712222] border-l-3 "
                      : " hover:bg-accent text-[#1a1b41] drop-shadow-[1px_1px_0_#6B1E3A] hover:text-[#712222] hover:border-[#712222] hover:border-l-3"
                  }`
                }
              >
                {ele.icon}
                <span className="flex-1">{ele.name}</span>
              </NavLink>
            </div>
          ))}
        </nav>
      </aside>
      <main className="flex-1 flex flex-col overflow-hidden relative">
        <button
          className="lg:hidden p-3 text-blue-800 absolute top-2"
          onClick={() => setSidebarOpen(true)}
        >
          <svg
            className="w-7 h-7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <div className="flex-1 overflow-y-auto  pb-4 bg-linear-to-br from-sky-100 via-cyan-50 to-lime-100 p-10">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
