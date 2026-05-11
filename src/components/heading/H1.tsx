
type Props = {
    children: React.ReactNode
}

export default function H1({ children }: Props){

    return (
        <h1>
            { children }
        </h1>
    )
}