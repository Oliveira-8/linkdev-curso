import { Header } from '../../components/Header'
import { Input } from '../../components/Input'
import { FiTrash } from 'react-icons/fi'

import { useState, type FormEvent, useEffect } from 'react'

import { db } from '../../services/firebaseConnection'
import {
    addDoc,
    collection,
    onSnapshot,
    query,
    orderBy,
    doc,
    deleteDoc
} from 'firebase/firestore'

interface linksProps{
    id: string;
    name: string;
    url: string;
    bg: string;
    color: string;
}

export function Admin(){
    const [nameInput, setNameInput] = useState("")
    const [urlInput, setUrlInput] = useState("")

    const [linkColor, setLinkColor] = useState("#f1f1f1")
    const [backgroundColor, setBackgroundColor] = useState("#234157")

    const [links, setLinks] = useState<linksProps[]>([])

    useEffect(() => {
        const linksRef = collection(db, "links")
        const queryRef = query(linksRef, orderBy("create", "asc"))

        const unsub = onSnapshot(queryRef, (snapshot) => {
            let lista = [] as linksProps[];
            
            snapshot.forEach((doc) => {
                lista.push({
                    id: doc.id,
                    name: doc.data().name,
                    url: doc.data().url,
                    bg: doc.data().bg,
                    color: doc.data().color
                })
            })

            console.log(lista)
            setLinks(lista)
        })

        return () => {
            unsub();
        }

    }, [])

    function handleRegistrar(e: FormEvent){
        e.preventDefault();

        if(nameInput === "" || urlInput === ""){
            alert("Preencha todos os campos!")
            return;
        }

        addDoc(collection(db, "links"), {
            name: nameInput,
            url: urlInput,
            color: linkColor,
            bg: backgroundColor,
            create: new Date()
        })
        .then(() => {
            console.log("Cadastrado como sucesso!")
            setNameInput("")
            setUrlInput("")
        })
        .catch((error) => {
            console.log("Erro em: ", error)
        })
    }

    async function excluindolink(id: string){
        const docRef = doc(db, "links", id)
        await deleteDoc(docRef)
    }

    return(
        <div className="flex items-center flex-col min-h-screen pb-4 px-2">
            <Header/>

            <form className="flex flex-col w-full max-w-xl mt-8" onSubmit={handleRegistrar}>
                <label className="text-white font-medium mb-2">Nome do link</label>
                <Input
                    placeholder="Digite o nome do link"
                    value={nameInput}
                    onChange={ (e) => setNameInput(e.target.value) }
                />

                <label className="text-white font-medium mb-2">Url do link</label>
                <Input
                    type="url"
                    placeholder="Digite a url"
                    value={urlInput}
                    onChange={ (e) => setUrlInput(e.target.value) }
                />

                <section className="flex my-4 gap-5">
                    <div className="flex font-medium gap-2">
                        <label className="text-white font-medium mb-2 mt-2">Cor do link</label>
                        <input
                            className="h-11"
                            type="color"
                            value={linkColor}
                            onChange={ (e) => setLinkColor(e.target.value) }
                        />
                    </div>

                    <div className="flex font-medium gap-2">
                        <label className="text-white font-medium mb-2 mt-2">Fundo do link</label>
                        <input
                            className="h-11"
                            type="color"
                            value={backgroundColor}
                            onChange={ (e) => setBackgroundColor(e.target.value) }
                        />
                    </div>
                </section>

                {nameInput !== "" && (
                    <div className="flex items-center justify-center flex-col border-gray-100/25 border rounded-md py-2 mb-3">
                        <label className="text-white font-medium mb-3">Veja como está ficando 👇</label>
                        <article 
                            className="w-11/12 max-w-lg flex items-center justify-center bg-zinc-400 py-3 rounded-md"
                            style={{ marginTop: 5, marginBottom: 8, background: backgroundColor }}
                        >
                            <p className="font-medium" style={{ color: linkColor }}>{nameInput}</p>
                        </article>
                    </div>
                )}

                <button type="submit" className="bg-blue-600 font-medium h-9 text-white rounded-md flex items-center justify-center mb-6 cursor-pointer">
                    Cadastrar
                </button>
            </form>

            <h2 className="text-white font-bold text-2xl mb-2">Meus links</h2>

            {links.map( (link) => (
                <article
                    key={link.id}
                    className="flex w-11/12 max-w-xl py-3 items-center justify-between px-3 rounded font-medium mb-2"
                    style={{ backgroundColor: link.bg, color: link.color }}
                >
                    <p>{link.name}</p>

                
                    <div>
                        <button 
                        onClick={ () => excluindolink(link.id) }
                        className="border border-dashed p-1 rounded cursor-pointer bg-zinc-900">
                            <FiTrash size={20} color="#fff"/>
                        </button>
                    </div>
                </article>
            ) )}
        </div>
    )
}