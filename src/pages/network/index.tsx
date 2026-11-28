import { Header } from "../../components/Header";
import { Input } from "../../components/Input";

import { useState, type FormEvent, useEffect } from 'react'

import { db } from '../../services/firebaseConnection'
import {
    setDoc,
    doc,
    getDoc
} from 'firebase/firestore'

export function Network(){
    const [facebook, setFacebook] = useState("")
    const [instagram, setInstagram] = useState("")
    const [youtube, setYoutube] = useState("")

    useEffect(() => {

        function loadlinks(){
            const linksRef = doc(db, "social", "link")
            getDoc(linksRef)
            .then((snapshot) => {
                if(snapshot !== undefined){
                    setFacebook(snapshot.data()?.facebook)
                    setInstagram(snapshot.data()?.instagram)
                    setYoutube(snapshot.data()?.youtube)
                }
            })
            .catch((error) => {
                console.log("Erro em: " + error)
            })
        }

        loadlinks();

    }, [])

    function handleSalvar(e: FormEvent){
        e.preventDefault();

        setDoc(doc(db, "social", "link"), {
            facebook: facebook,
            instagram: instagram,
            youtube: youtube
        })
        .then(() => {
            console.log("Cadastrado com sucesso!")
        })
        .catch((error) => {
            console.log("Erro em: " + error)
        })
    }

    return(
        <div className="flex flex-col items-center min-h-screen pb-3 px-4">
            <Header/>

            <h1 className="text-white text-2xl font-medium mt-7">Suas redes sociais</h1>

            <form className="flex flex-col w-full max-w-lg mt-5 gap-2" onSubmit={handleSalvar}>
                <label className="text-white font-medium">Link do Facebook</label>
                <Input
                    type="url"
                    placeholder="Digite a url do facebook"
                    value={facebook}
                    onChange={ (e) => setFacebook(e.target.value) }
                />

                <label className="text-white font-medium">Link do Instagram</label>
                <Input
                    type="url"
                    placeholder="Digite a url do instagram"
                    value={instagram}
                    onChange={ (e) => setInstagram(e.target.value) }
                />

                <label className="text-white font-medium">Link do Youtube</label>
                <Input
                    type="url"
                    placeholder="Digite a url do youtube"
                    value={youtube}
                    onChange={ (e) => setYoutube(e.target.value) }
                />

                <button type="submit" className="text-white bg-blue-600 h-9 rounded-md flex items-center justify-center mb-3 cursor-pointer">
                    Salvar links
                </button>
            </form>
        </div>
    )
}