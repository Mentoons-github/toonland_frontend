import { Navigate, Outlet } from "react-router-dom";
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../hooks/reduxHooks";
import { getUserThunk } from "../../features/redux/user/userThunk";

type ProtectedRouteProps = {
  allowedRoles: string[];
};

const ProtectedRoute = ({ allowedRoles }: ProtectedRouteProps) => {
  const dispatch = useAppDispatch();
  const { user, loading, initialized } = useAppSelector((state) => state.user);

  useEffect(() => {
    if (!initialized) {
      dispatch(getUserThunk());
    }
  }, [initialized, dispatch]);

  if (!initialized || loading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/auth/signin" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
