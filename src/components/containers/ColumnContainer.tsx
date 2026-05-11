
type Props = {
    children: React.ReactNode
}

export default function ColumnContainer({ children }: Props){

    return(
        <div className="column-container" >
            { children }
        </div>
    )
}