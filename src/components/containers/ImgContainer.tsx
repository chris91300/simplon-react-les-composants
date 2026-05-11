

type Props = {
    children: React.ReactNode
}

export default function ImgContainer({ children }: Props){
    return(
        <div className="img-container">
            { children }
        </div>
    )
}