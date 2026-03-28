import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";
import DashboardPage from "./pages/DashboardPage";
import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";
import PrivateRoute from "./components/PrivateRoute";
import ClientsPage from "./pages/clients/ClientsPage";
import EditClients from "./pages/clients/EditClientsPage";
import NewClientPage from "./pages/clients/NewClientPage";
import EditAppointmentPage from "./pages/appointments/EditAppointmentPage";
import AppointmentsPage from "./pages/appointments/AppointmentsPage";
import NewAppointmentPage from "./pages/appointments/NewAppointmentPage";
import CalendarPage from "./pages/appointments/CalendarPage";
import WeekView from "./pages/calendar/WeekView";


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rutas públicas */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Redirección inicial */}
        <Route path="/" element={<Navigate to="/login" />} />

        {/* Rutas privadas */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <DashboardLayout />
            </PrivateRoute>
          }
        >
          <Route index element={<DashboardPage />} />

          <Route path="clients" element={<ClientsPage/>}/>
          <Route path="clients/new" element={<NewClientPage/>}/>
          <Route path="clients/:id" element={<EditClients/>}/>

          <Route path="appointments" element={<AppointmentsPage/>}/>
          <Route path="appointments/new" element={<NewAppointmentPage/>}/>
          <Route path="appointments/:id" element={<EditAppointmentPage/>}/>
          <Route path="appointments/calendar" element={<CalendarPage/>}/>
          <Route path="/dashboard/calendar/week" element={<WeekView/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}