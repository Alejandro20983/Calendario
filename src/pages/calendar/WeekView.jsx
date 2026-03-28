import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppointmentStore } from "../../store/appointmentsStore";
import { useClientStore } from "../../store/clientStore";

export default function WeekView() {

  const getMonday = (date) => {
    const d = new Date(date);
    const day = d.getDay();
    const diff = day === 0 ? -6 : 1 - day;
    d.setDate(d.getDate() + diff);
    return d;
  };

  const [currentMonday, setCurrentMonday] = useState(getMonday(new Date()));

  const navigate = useNavigate();

  const appointments = useAppointmentStore((state) => state.appointments);
  const clients = useClientStore((state) => state.clients);

  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(currentMonday);
    d.setDate(currentMonday.getDate() + i);
    return d;
  });

  const goToPreviousWeek = () => {
    const d = new Date(currentMonday);
    d.setDate(d.getDate() - 7);
    setCurrentMonday(d);
  };

  const goToNextWeek = () => {
    const d = new Date(currentMonday);
    d.setDate(d.getDate() + 7);
    setCurrentMonday(d);
  };

  const goToToday = () => {
    setCurrentMonday(getMonday(new Date()));
  };

  const hours = Array.from({ length: 13 }, (_, i) => 8 + i);

  const getAppointmentsAtHour = (day, hour) => {
    return appointments.filter((appt) => {
      const start = new Date(appt.date);
      const end = new Date(start.getTime() + appt.duration * 60000);

      if (
        start.getFullYear() !== day.getFullYear() ||
        start.getMonth() !== day.getMonth() ||
        start.getDate() !== day.getDate()
      ) {
        return false;
      }

      const cellStart = new Date(day);
      cellStart.setHours(hour, 0, 0, 0);

      const cellEnd = new Date(day);
      cellEnd.setHours(hour + 1, 0, 0, 0);

      return start < cellEnd && end > cellStart;
    });
  };

  const getClientName = (id) => {
    return clients.find((c) => c.id === id)?.name || "Cliente eliminado";
  };

  const getHeightForAppointment = (appt) => {
    const pxPerHour = 40;
    return (appt.duration / 60) * pxPerHour;
  };

  const getCellHeight = (appts) => {
    if (appts.length === 0) return 40;

    const heights = appts.map((appt) => getHeightForAppointment(appt));
    return Math.max(...heights);
  };

  const isOverlapping = (appt, list) => {
    const start = new Date(appt.date).getTime();
    return list.filter(a => new Date(a.date).getTime() === start).length > 1;
  };

  return (
    <div className="week-view">
      <h1>Vista Semanal</h1>

      <div className="week-nav">
        <button onClick={goToPreviousWeek}>Semana anterior</button>
        <button onClick={goToToday} style={{ marginLeft: "10px" }}>Hoy</button>
        <button onClick={goToNextWeek} style={{ marginLeft: "10px" }}>Semana siguiente</button>
      </div>

      <button
        onClick={() => navigate("/dashboard/appointments/calendar")}
        className="week-back-month"
      >
        Volver al Calendario Mensual
      </button>

      <h3>Semana del {currentMonday.toLocaleDateString("es-ES")}</h3>

      <div className="week-grid">
        
        <div></div>
        {weekDays.map((day, index) => (
          <div key={index} className="week-day-header">
            {day.toLocaleDateString("es-ES", {
              weekday: "short",
              day: "numeric",
            })}
          </div>
        ))}

        {hours.map((hour) => (
          <React.Fragment key={hour}>
            
            <div className="week-hour-label">
              {hour.toString().padStart(2, "0")}:00
            </div>

            {weekDays.map((day, i) => {
              const appts = getAppointmentsAtHour(day, hour);

              const sorted = [...appts].sort((a, b) => {
                const startA = new Date(a.date);
                const startB = new Date(b.date);

                if (startA.getTime() !== startB.getTime()) {
                  return startA - startB;
                }

                if (a.duration !== b.duration) {
                  return b.duration - a.duration;
                }

                const order = { pendiente: 1, completada: 2, cancelada: 3 };
                return order[a.status] - order[b.status];
              });

              return (
                <div
                  key={`c-${hour}-${i}`}
                  className="week-cell"
                  style={{
                    height: getCellHeight(sorted)
                  }}
                >
                  {sorted.map((appt) => {
                    const start = new Date(appt.date);
                    const isStartCell = start.getHours() === hour;
                    const overlapping = isOverlapping(appt, sorted);

                    if (!isStartCell) {
                      return (
                        <div
                          key={appt.id}
                          className="week-appointment-continue"
                        >
                          (continúa)
                        </div>
                      );
                    }

                    return (
                      <div
                        key={appt.id}
                        className="week-appointment"
                        onClick={() => navigate(`/dashboard/appointments/${appt.id}`)}
                        style={{
                          height: getHeightForAppointment(appt),
                          overflow: "hidden"
                        }}
                      >
                        <strong>
                          {start.toLocaleTimeString("es-ES", {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </strong>
                        <br />
                        {getClientName(appt.clientId)}
                        <br />
                        <span className="week-appointment-duration">
                          {appt.duration} min {overlapping ? "(solapada)" : ""}
                        </span>
                        <br />
                        <span className="week-appointment-status">
                          {appt.status}
                        </span>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}