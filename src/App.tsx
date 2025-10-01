import { Toaster } from "sonner";
import { AppRoute } from "./components/route/AppRoute";

function App() {
  return (
    <>
      <AppRoute />
      <Toaster position="bottom-right" />
    </>
  );
}

export default App;
