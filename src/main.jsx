import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../src/index.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import App from "./App.jsx";
import { Login } from "./pages/Login.jsx";
import { DashboardAlumno } from "./pages/DashboardAlumno.jsx";
import { DashboardProfesor } from "./pages/DashboardProfesor.jsx";
import { DashboardSuperadmin } from "./pages/DashboardSuperadmin.jsx";
import { Modal } from "./components/ui/Modal.jsx";



createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <App />*/}
    {/*<Login />*/}
    <DashboardAlumno />
    {/*<DashboardProfesor />*/}
    {/*<DashboardSuperadmin />*/}
    {/*<Modal />*/} 
   
  </StrictMode>
);
