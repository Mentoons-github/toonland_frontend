import "./App.css";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "sonner";
import AppRouter from "./routes";
import { useAppDispatch, useAppSelector } from "./hooks/reduxHooks";
import { useEffect } from "react";
import { getUserThunk } from "./features/redux/user/userThunk";
import GlobalXPReward from "./components/Xp/GlobelXpReward";

function App() {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.user);
  useEffect(() => {
    if (!user) {
      dispatch(getUserThunk());
    }
  }, [user, dispatch]);
  return (
    <BrowserRouter>
      <Toaster position="top-right" richColors closeButton />
      <GlobalXPReward />
      <AppRouter />
    </BrowserRouter>
  );
}

export default App;
