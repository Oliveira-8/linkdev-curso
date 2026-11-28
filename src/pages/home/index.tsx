import { Social } from '../../components/Social'
import { FaFacebook, FaYoutube, FaInstagram } from 'react-icons/fa'
import { useEffect, useState} from 'react'

import { db } from '../../services/firebaseConnection'
import {
    getDocs,
    collection,
    query,
    orderBy,
    doc,
    getDoc
} from 'firebase/firestore'

interface linksProps{
    id: string;
    name: string;
    url: string;
    bg: string;
    color: string;
}

interface SocialProps{
    facebook: string;
    instagram: string;
    youtube: string;
}

export function Home(){
    const [links, setLinks] = useState<linksProps[]>([])
    const [sociallinks, setSociallInks] = useState<SocialProps>()

    useEffect(() => {
        function loadlinks(){
            const linksRef = collection(db, "links")
            const queryRef = query(linksRef, orderBy("create", "asc"))

            getDocs(queryRef)
            .then((snapshot) => {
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

                setLinks(lista);
            })
        }

        loadlinks();

    }, [])

    useEffect(() => {
        function SociaLinks(){
            const socialRef = doc(db, "social", "link")
        
            getDoc(socialRef)
            .then((snapshot) => {
                if(snapshot.data() !== undefined){
                    setSociallInks({
                        facebook: snapshot.data()?.facebook,
                        youtube: snapshot.data()?.youtube,
                        instagram: snapshot.data()?.instagram
                    })
                }
            })
        }

        SociaLinks();

    }, [])

    return(
        <div className="flex flex-col w-full py-4 items-center justify-center">
            <h1 className="md:text-4xl text-3xl text-white mt-20 font-bold">Matheus Silva</h1>
            <span className="text-gray-50 my-4 mb-4">Veja meus links</span>

            <main className="flex flex-col w-11/12 max-w-lg text-center">
                {links.map((link) => (
                    <section
                    key={link.id}
                    style={{ backgroundColor: link.bg }}
                    className="bg-gray-50 py-2 rounded-lg select-none transition-transform hover:scale-105 mb-4"
                    >
                        <a href={link.url} target="_blank">
                            <p className="text-base md:text-lg" style={{ color: link.color }}>{link.name}</p>
                        </a>
                    </section>
                ))}

                {sociallinks && Object.keys(sociallinks).length > 0 && (
                    <footer className="flex justify-center gap-3 my-5">
                        <Social url={sociallinks.facebook}>
                            <FaFacebook size={32} color="#fff"/>
                        </Social>

                        <Social url={sociallinks.youtube}>
                            <FaYoutube size={32} color="#fff"/>
                        </Social>

                        <Social url={sociallinks.instagram}>
                            <FaInstagram size={32} color="#fff"/>
                        </Social>
                    </footer>
                )}
            </main>
        </div>
    )
}