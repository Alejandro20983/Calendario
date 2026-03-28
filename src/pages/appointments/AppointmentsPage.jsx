import {Link} from "react-router-dom";
import { useAppointmentStore} from "../../store/appointmentsStore";
import {useClientStore} from "../../store/clientStore";
import { useState } from "react";

export default function AppointmentsPage(){
    const appointments = useAppointmentStore((state) => state.appointments);
    const clients = useClientStore((state) => state.clients);
    const [filterClient, setFilterClient] = useState("");
    const [filterStatus, setFilterStatus] = useState("");

    const getClientName = (id) => 
        clients.find((c) => c.id === id)?.name || "Cliente Eliminado";

    return (
        <div>
            <h1>Citas</h1>

            <select value={filterClient} onChange={(e) => setFilterClient(e.target.value)}>
                <option value="">Todos los clientes</option>
                {clients.map((c) =>(
                    <option key={c.id} value={c.id}>{c.name}</option>
                ))}
            </select>

            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
                <option value="">Todos los estados</option>
                <option value="pendiente">Pendiente</option>
                <option value="completada">Completada</option>
                <option value="cancelada">Cancelada</option>
            </select>

            <Link to="/dashboard/appointments/new">Nueva Cita</Link>
            <Link to="/dashboard/appointments/calendar">Ver Calendario</Link>

            <ul>
                {appointments
                .filter(a=> !filterClient || a.clientId === filterClient)
                .filter(a => !filterStatus || a.status === filterStatus)
                .map((a) =>(
                    <li key={a.id}>
                        {a.date} -{getClientName(a.clientId)}
                        <Link to={`/dashboard/appointments/${a.id}`}>Editar</Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}