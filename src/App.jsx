import { Outlet, useNavigation } from "react-router";
import Footer from "./components/Footer.jsx";
import Header from "./components/Header.jsx";
import Loader from "./components/Loader.jsx";
import { ToastProvider } from "./context/ToastContext.jsx";

export default function App() {
  const navigation = useNavigation();
  const isNavigating = navigation.state === "loading";

  return (
    <ToastProvider>
      <div className="site-shell">
        <Header />
        {isNavigating && <Loader fixed label="Loading page" />}
        <main>
          <Outlet />
        </main>
        <Footer />
      </div>
    </ToastProvider>
  );
}
