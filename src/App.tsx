import "./App.css";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "sonner";
import AppRouter from "./routes";

function App() {
  return (
    <BrowserRouter>
      <Toaster closeButton richColors />
      <AppRouter />
    </BrowserRouter>
  );
}

export default App;
