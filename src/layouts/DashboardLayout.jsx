import { Link, Outlet } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import { useNavigate } from "react-router-dom";

export default function DashboardLayout() {
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <aside className="w-64 bg-white shadow-md p-4">
        <h2 className="text-xl font-bold mb-6">Business Manager</h2>

        <nav className="flex flex-col gap-2">
          <Link to="/dashboard/clients">
            Clientes
          </Link>

          <Link to="/dashboard/appointments">
            Citas
          </Link>
        </nav>

        <button
          onClick={handleLogout}
          className="mt-4 bg-red-500 text-white px-3 py-2 rounded"
        >
          Cerrar sesión
        </button>
      </aside>

      <main className="flex-1 p-6 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}