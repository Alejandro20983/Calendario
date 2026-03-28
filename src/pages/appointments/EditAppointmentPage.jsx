import { useParams, useNavigate } from "react-router-dom";
import { useAppointmentStore } from "../../store/appointmentsStore";
import { useClientStore } from "../../store/clientStore";
import { useState } from "react";

export default function EditAppointmentPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const appointments = useAppointmentStore((state) => state.appointments);
  const updateAppointment = useAppointmentStore((state) => state.updateAppointment);
  const deleteAppointment = useAppointmentStore((state) => state.deleteAppointment);
  const clients = useClientStore((state) => state.clients);

  const appointment = appointments.find((a) => a.id === id);

  const [clientId, setClientId] = useState(appointment?.clientId || "");
  const [date, setDate] = useState(appointment?.date || "");
  const[duration, setDuration] = useState(appointment?.duration || 60);
  const [price, setPrice] = useState(appointment?.price || 0);
  const[status, setStatus] = useState(appointment?.status || "Pendiente");
  const[note, setNote] = useState(appointment?.note || "");

  const handleSubmit = (e) => {
    e.preventDefault();
    updateAppointment(id, { clientId, date, duration, price, status, note });
    navigate("/dashboard/appointments");
  };

  const handleDelete = () => {
    deleteAppointment(id);
    navigate("/dashboard/appointments");
  };

  return (
    <div>
      <h1>Editar Cita</h1>

      <form onSubmit={handleSubmit}>
        <select value={clientId} onChange={(e) => setClientId(e.target.value)}>
          {clients.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        <input
          type="datetime-local"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <input 
        type="number"
        value={duration}
        onChange={(e) => setDuration(e.target.value)} 
        />

        <input
        type="number"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        />
        
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="penditente">Pendiente</option>
          <option value="completada">Completada</option>
          <option value="cancelada">Cancelada</option>
        </select>

        <textarea 
        value={note}
        onChange={(e) => setNote(e.target.value)}
        />

        <button type="submit">Guardar Cambios</button>
      </form>

      <button onClick={handleDelete}>Eliminar Cita</button>
    </div>
  );
}