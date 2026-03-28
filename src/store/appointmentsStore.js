import { create } from "zustand";

const storedAppointments = JSON.parse(localStorage.getItem("appointments") || "[]");

export const useAppointmentStore = create((set) => ({
  appointments: storedAppointments,

  addAppointment: (appointment) =>
    set((state) => {
      const updated = [
        ...state.appointments,
        { id: crypto.randomUUID(), ...appointment }
      ];
      localStorage.setItem("appointments", JSON.stringify(updated));
      return { appointments: updated };
    }),

  updateAppointment: (id, updatedData) =>
    set((state) => {
      const updated = state.appointments.map((a) =>
        a.id === id ? { ...a, ...updatedData } : a
      );
      localStorage.setItem("appointments", JSON.stringify(updated));
      return { appointments: updated }; // ← ESTO FALTABA
    }),

  deleteAppointment: (id) =>
    set((state) => {
      const updated = state.appointments.filter((a) => a.id !== id);
      localStorage.setItem("appointments", JSON.stringify(updated));
      return { appointments: updated };
    }),
    hasConflict: (dateString) => {
      const newDate = new Date(dateString);

      return useAppointmentStore.getState().appointments.some((appt) =>{
        const existing = new Date(appt.date);

        return(
          existing.getFullYear() === newDate.getFullYear() &&
          existing.getMonth() === newDate.getMonth() &&
          existing.getDate() === newDate.getDate() &&
          existing.getHours() === newDate.getHours() &&
          existing.getMinutes() === newDate.getMinutes()
        )
      })
    }
}));