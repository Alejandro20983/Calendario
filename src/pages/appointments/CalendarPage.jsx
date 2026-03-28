import { useState } from "react";
import { useAppointmentStore } from "../../store/appointmentsStore";
import { useClientStore } from "../../store/clientStore";
import { useNavigate } from "react-router-dom";

export default function CalendarPage() {
  const appointments = useAppointmentStore((state) => state.appointments);
  const clients = useClientStore((state) => state.clients);
  const navigate = useNavigate();

  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // Primer día del mes
  const firstDay = new Date(year, month, 1);
  const startWeekDay = firstDay.getDay(); // 0 = domingo
  const adjustedStart = startWeekDay === 0 ? 6 : startWeekDay - 1;

  // Último día del mes
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();

  // Celdas del calendario
  const calendarCells = [];

  // Huecos antes del día 1
  for (let i = 0; i < adjustedStart; i++) {
    calendarCells.push(null);
  }

  // Días reales del mes
  for (let i = 1; i <= daysInMonth; i++) {
    calendarCells.push(new Date(year, month, i));
  }

  // Obtener nombre del cliente
  const getClientName = (id) =>
    clients.find((c) => c.id === id)?.name || "Cliente Eliminado";

  // Obtener hora de la cita
  const getHour = (dateString) => {
    const d = new Date(dateString);
    return d.toLocaleTimeString("es-ES", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Citas de un día concreto
  const getAppointmentsForDay = (day) => {
    return appointments.filter((a) => {
      const appDate = new Date(a.date);
      return (
        appDate.getFullYear() === day.getFullYear() &&
        appDate.getMonth() === day.getMonth() &&
        appDate.getDate() === day.getDate()
      );
    });
  };

  // Saber si un día es hoy
  const isToday = (day) => {
    const today = new Date();
    return (
      day.getDate() === today.getDate() &&
      day.getMonth() === today.getMonth() &&
      day.getFullYear() === today.getFullYear()
    );
  };

  const isPastDay = (day) =>{
    const today = new Date();
    today.setHours(0,0,0,0); //Normalizar
    return day < today;
  }

  // Saber si un día tiene citas
  const hasAppointments = (day) => {
    return getAppointmentsForDay(day).length > 0;
  };

  // Click en un día → crear cita con fecha preseleccionada
  const handleDayClick = (day) => {
    const iso = day.toISOString();
    navigate(`/dashboard/appointments/new?date=${iso}`);
  };

  const weekDays = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];

  return (
    <div>
      <h1>Calendario</h1>

      <button onClick={() => navigate("/dashboard/calendar/week")}>
          Vista Semanal
      </button>

      {/* Navegación entre meses */}
      <div>
        <button onClick={() => setCurrentDate(new Date(year, month - 1, 1))}>
          Mes Anterior
        </button>

        <span style={{ margin: "0 10px" }}>
          {currentDate.toLocaleDateString("es-ES", {
            month: "long",
            year: "numeric",
          })}
        </span>

        <button onClick={() => setCurrentDate(new Date(year, month + 1, 1))}>
          Mes Siguiente
        </button>
      </div>

      {/* Nombres de los días */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          fontWeight: "bold",
          marginTop: "10px",
        }}
      >
        {weekDays.map((day) => (
          <div key={day}>{day}</div>
        ))}
      </div>

      {/* Cuadrícula */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)" }}>
        {calendarCells.map((day, index) => (
          <div
            key={index}
            onClick={() => day && !isPastDay(day) && handleDayClick(day)}
            style={{
              cursor: day && !isPastDay(day) ? "pointer" : "not-allowed", 
              border: "1px solid #ccc",
              padding: "8px",
              minHeight: "80px",
              backgroundColor: day
                ? isToday(day)
                  ? "#e0f7ff" // Día actual
                  : hasAppointments(day)
                  ? "#fff4d6" // Día con citas
                  :isPastDay(day)
                  ?"#f0f0f0"
                  : "transparent"
                : "transparent",
              fontWeight: day && isToday(day) ? "bold" : "normal",
              color: isPastDay(day) ? "#999": "inherit"
            }}
          >
            {day ? day.getDate() : ""}

            {day &&
              getAppointmentsForDay(day).map((appt) => (
                <div key={appt.id} style={{ fontSize: "12px", marginTop: "4px" }}>
                  <strong>{getHour(appt.date)}</strong>
                  <br />
                  {getClientName(appt.clientId)}
                  <br />
                  <span style={{ color: "#666" }}>{appt.status}</span>
                </div>
              ))}
          </div>
        ))}
      </div>
    </div>
  );
}