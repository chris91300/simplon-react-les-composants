type Props = {
    children: React.ReactNode
}

export default function H2({ children }: Props){

    return (
        <h2>
            { children }
        </h2>
    )
}