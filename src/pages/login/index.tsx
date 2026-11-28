import { Link, useNavigate } from "react-router";
import { Input } from '../../components/Input'
import { useState, type FormEvent } from "react";

import { auth } from '../../services/firebaseConnection';
import { signInWithEmailAndPassword } from 'firebase/auth';

export function Login(){
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    function handleAcessar(e: FormEvent){
        e.preventDefault();

        if(email === '' || password === ''){
            alert("Preencha os formulários!");
            return;
        }

        signInWithEmailAndPassword(auth, email, password)
        .then(() => {
            console.log("Logado com sucesso!!")
            navigate("/admin", { replace: true })
        })
        .catch((error) => {
            console.log("Error em: ", error)
        })
        
    }

    return(
        <div className="flex flex-col w-full h-screen items-center justify-center">
            <Link to="/">
                <h1 className="text-white font-bold text-5xl mt-11 mb-7">Dev
                    <span className="bg-gradient-to-r from-yellow-500 to-orange-400 bg-clip-text text-transparent">Link</span>
                </h1>
            </Link>

            <form onSubmit={handleAcessar} className="w-full max-w-xl flex flex-col px-3">
                <Input
                    placeholder="Digite seu e-mail..."
                    type="emai"
                    value={email}
                    onChange={ (e) => setEmail(e.target.value) }
                />

                <Input
                    placeholder="**********"
                    type="password"
                    value={password}
                    onChange={ (e) => setPassword(e.target.value) }
                />

                <button 
                    type="submit"
                    className="bg-blue-500 h-9 rounded-md text-lg border-0 font-medium text-amber-50 cursor-pointer">
                    Acessar
                </button>
            </form>
        </div>
    )
}