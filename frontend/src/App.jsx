import { useState } from "react";
import { useLocation } from "react-router-dom";
import { Toaster } from "sonner";
import appCSS from "./App.module.css";
import Navigation from "./Components/Navigation/Navigation";
import Router from "./routes/Routes";
import Login from "./Components/Login/Login";

// localStorage.removeItem("isLoggedIn"); //thêm tạm thời để test giao diện khi chưa đăng nhập
// //mỗi lần reload trang sẽ bị đăng xuất

function App() {
  const [isGuest, setGuest] = useState(false);
  const location = useLocation();

  // Nếu đang ở /signin thì chỉ render SignIn
  if (location.pathname === "/signin") {
    return (
      <div className={appCSS["signin-page"]}>
        <Router />
      </div>
    );
  }

  //Nếu đang ở /signup thì chỉ render Signup
  if (location.pathname === "/signup") {
    return (
      <div className={appCSS["signup-page"]}>
        <Router />
      </div>
    );
  }

  // Kiểm tra đăng nhập từ localStorage
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  return (
    <div className={appCSS["layout-web"]}>
      <Toaster
        position="bottom-right"
        toastOptions={{
          classNames: {
            success: "toast-success",
            error: "toast-error",
            warning: "toast-warning",
          },
        }}
      />
      <div className={appCSS["nav"]}>
        <Navigation />
      </div>
      <div className={`${appCSS["pages-container"]} ${appCSS["one"]}`}>
        <div className={appCSS["page-render"]}>
          <Router />
        </div>

        {!isGuest && !isLoggedIn && <Login guest={setGuest} />}
      </div>
    </div>
  );
}

export default App;
