
type Props = {
    email: string,
    children: React.ReactNode
}

export default function Mailto({ email, children }: Props){

    return(
        <a href={`mailto:${email}`}>
            {children}
        </a>
    )
}