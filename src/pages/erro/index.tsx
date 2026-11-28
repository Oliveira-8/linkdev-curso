import { Link } from 'react-router'

export function ErroPages(){
    return(
        <div className="w-full flex flex-col justify-center items-center min-h-screen text-white">
            <h1 className="text-8xl">504</h1>
            <h1 className="mt-4 text-3xl font-medium">Ops: Página não encontrada (:</h1>
            <h2 className="mt-2">Essa página não existe!</h2>
            <Link className="text-blue-400 mt-2 italic border border-gray-100/25 p-2" to="/">Voltar para página home</Link>
        </div>
    )
}