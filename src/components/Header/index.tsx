import { Link } from 'react-router'
import { BiLogOut } from 'react-icons/bi'

import { signOut } from 'firebase/auth'
import { auth } from '../../services/firebaseConnection'

export function Header(){

    function handleSair(){
        signOut(auth);
    }

    return(
        <header className="w-full max-w-2xl mt-4 px-2">
            <nav className="bg-gray-50 h-15 flex items-center justify-between px-4 rounded-md">
                <div className="flex gap-3 font-medium">
                    <Link to="/">
                        Home
                    </Link>

                    <Link to="/admin">
                        Meus links
                    </Link>

                    <Link to="/admin/social">
                        Redes Sociais
                    </Link>
                </div>

                <button onClick={handleSair}>
                    <BiLogOut size={25} color="#db2629"/>
                </button>
            </nav>
        </header>
    )
}