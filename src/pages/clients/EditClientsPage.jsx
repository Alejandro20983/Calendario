import { useParams, useNavigate } from "react-router-dom";
import { useClientStore } from "../../store/clientStore";
import { useState } from "react";

export default function EditClientsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const clients = useClientStore((state) => state.clients);
  const updateClient = useClientStore((state) => state.updateClient);
  const deleteClient = useClientStore((state) => state.deleteClient);

  const client = clients.find((c) => c.id === id);

  const [name, setName] = useState(client?.name || "");
  const [email, setEmail] = useState(client?.email || "");

  const handleSubmit = (e) => {
    e.preventDefault();
    updateClient(id, { name, email });
    navigate("/dashboard/clients");
  };

  const handleDelete = () => {
    deleteClient(id);
    navigate("/dashboard/clients");
  };

  return (
    <div>
      <h1>Editar Cliente</h1>

      {!client && (
        <p style={{ color: "red" }}>
          Cliente no encontrado. Puede que se haya eliminado o que el store esté vacío.
        </p>
      )}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nombre"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button type="submit">Guardar Cambios</button>
      </form>

      <button onClick={handleDelete}>Eliminar Cliente</button>
    </div>
  );
}