import { useState } from "react";
import {useClientStore} from "../../store/clientStore";
import {useNavigate} from "react-router-dom";
export default function NewClientPage(){
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    const addClient = useClientStore((state) => state.addClient);
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

        addClient({name, email});

        navigate("/dashboard/clients");
    };

    return (
        <div>
            <h1>Nuevo cliente</h1>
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

                <button type="submit">Guardar</button>
             </form>
        </div>
    );
}