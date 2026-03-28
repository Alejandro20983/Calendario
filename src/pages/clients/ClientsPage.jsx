import {useClientStore} from "../../store/clientStore";
import {Link} from "react-router-dom";

export default function ClientsPage(){
    const clients = useClientStore((state) => state.clients);

    return (
        <div>
            <h1>Clientes</h1>

            <Link to={"/dashboard/clients/new"}>Nuevo Cliente</Link>

            <ul>
                {clients.map((client)=>(
                    <li key={client.id}>
                        {client.name} - {client.email}
                        <Link to={`/dashboard/clients/${client.id}`}>
                            Editar
                        </Link>
                
                    </li>
                ))}
            </ul>
        </div>
    );
}