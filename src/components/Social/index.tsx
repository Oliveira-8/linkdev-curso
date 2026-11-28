import { type ReactNode } from 'react'

interface SociaProps{
    url: string;
    children: ReactNode;
}

export function Social({ url, children }: SociaProps){
    return(
        <a
            href={url}
            rel="noopener noreferrer"
            target="_blank"
        >
            {children}
        </a>
    )
}