import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppointmentStore } from "../../store/appointmentsStore";
import { useClientStore } from "../../store/clientStore";

export default function NewAppointmentPage() {
  const navigate = useNavigate();

  const clients = useClientStore((state) => state.clients);

  const [clientId, setClientId] = useState("");
  const [date, setDate] = useState("");
  const [duration, setDuration] = useState(60);
  const [price, setPrice] = useState(0);
  const [status, setStatus] = useState("pendiente");
  const [notes, setNotes] = useState("");

  const hasConflict = useAppointmentStore((state) => state.hasConflict);
  const addAppointment = useAppointmentStore((state) => state.addAppointment);

  const handleSubmit = (e) => {
    e.preventDefault();

    // ⭐ Validación de solapamiento
    if (hasConflict(date)) {
      alert("Ya existe una cita en esa fecha y hora.");
      return;
    }

    addAppointment({
      clientId,
      date,
      duration,
      price,
      status,
      notes,
    });

    navigate("/dashboard/appointments");
  };

  return (
    <div>
      <h1>Nueva Cita</h1>

      <form onSubmit={handleSubmit}>
        
        {/* Cliente */}
        <select value={clientId} onChange={(e) => setClientId(e.target.value)}>
          <option value="">Selecciona un cliente</option>
          {clients.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        {/* Fecha */}
        <input
          type="datetime-local"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        {/* Duración */}
        <input
          type="number"
          placeholder="Duración (minutos)"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
        />

        {/* Precio */}
        <input
          type="number"
          placeholder="Precio (€)"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        {/* Estado */}
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="pendiente">Pendiente</option>
          <option value="completada">Completada</option>
          <option value="cancelada">Cancelada</option>
        </select>

        {/* Notas */}
        <textarea
          placeholder="Notas de la cita"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />

        <button type="submit">Crear Cita</button>
      </form>
    </div>
  );
}