import { useEffect, useState } from "react";
import {
  block_unblockUserThunk,
  fetchSingleUserThunk,
  getAllUsersThunk,
} from "../../features/redux/user/userThunk";
import { useAppDispatch, useAppSelector } from "../../hooks/reduxHooks";
import { Switch } from "../components/ui/Switch";
import { toast } from "sonner";
import { resetUserSlice } from "../../features/redux/user/userSlice";
import ViewSingleUserModal from "../components/modal/Quiz/ViewSingleUserModal";

const AdminUser = () => {
  const dispatch = useAppDispatch();
  const { allUsers, allUserLoading, message, success, error, singleUser } =
    useAppSelector((state) => state.user);

  const [viewSingleUser, setViewSingleUser] = useState<boolean>(false);

  const handleBlockToggle = (userId: string) => {
    dispatch(block_unblockUserThunk(userId));
  };

  useEffect(() => {
    if (success) {
      toast.success(message);
      resetUserSlice();
    }
    if (error) {
      toast.error(error);
      resetUserSlice();
    }
  }, [error, message, success]);

  useEffect(() => {
    dispatch(getAllUsersThunk());
  }, [dispatch]);

  const handleViewSingleUser = (userId: string) => {
    if (!userId) return;
    setViewSingleUser(true);
    dispatch(fetchSingleUserThunk(userId));
  };

  console.log(singleUser, "sinnnn");

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Users</h1>
          <p className="text-gray-500">Total Users: {allUsers.length}</p>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl bg-white shadow">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="px-4 py-3 text-left">Avatar</th>
                <th className="px-4 py-3 text-left">Username</th>
                <th className="px-4 py-3 text-left">Email</th>

                <th className="px-4 py-3 text-center">Role</th>
                <th className="px-4 py-3 text-center">Is Blocked</th>
                <th className="px-4 py-3 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {allUserLoading ? (
                <tr>
                  <td colSpan={8} className="py-10 text-center">
                    Loading users...
                  </td>
                </tr>
              ) : allUsers.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-10 text-center text-gray-500">
                    No users found.
                  </td>
                </tr>
              ) : (
                allUsers.map((user) => (
                  <tr
                    key={user._id}
                    className="border-b transition hover:bg-gray-50"
                  >
                    <td className="px-4 py-3">
                      <img
                        src={user.avatar || "/default-avatar.png"}
                        alt={user.userName}
                        className="h-12 w-12 rounded-full object-cover border"
                      />
                    </td>

                    <td className="px-4 py-3 font-medium">{user.userName}</td>

                    <td className="px-4 py-3 text-gray-600">{user.email}</td>

                    <td className="px-4 py-3 text-center">
                      <span
                        className={`rounded-full px-3 py-1 text-sm font-medium ${
                          user.role === "admin"
                            ? "bg-red-100 text-red-600"
                            : "bg-green-100 text-green-600"
                        }`}
                      >
                        {user.role}
                      </span>
                    </td>

                    <td className="md:px-4 px-2 md:py-4 py-2 flex items-center justify-center">
                      {user.role != "admin" && (
                        <Switch
                          checked={user.isBlocked}
                          onCheckedChange={() =>
                            user._id && handleBlockToggle(user._id)
                          }
                        />
                      )}
                    </td>

                    <td className="px-4 py-3 text-center">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => handleViewSingleUser(user._id)}
                          className="rounded-lg bg-blue-500 px-3 py-1 text-sm text-white hover:bg-blue-600"
                        >
                          View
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
      {viewSingleUser && (
        <ViewSingleUserModal
          isOpen={viewSingleUser}
          onClose={() => setViewSingleUser(false)}
          user={singleUser}
        />
      )}
    </div>
  );
};

export default AdminUser;
