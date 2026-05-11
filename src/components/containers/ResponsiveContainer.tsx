

type Props = {
    rowReverseForLargeScreen?: boolean,
    children: React.ReactNode
}

export default function ResponsiveContainer({ rowReverseForLargeScreen=false, children }: Props){
    
    const containerClassName = `responsive-container ${rowReverseForLargeScreen? "reverse" : ""}`.trim();
    
    return(
        <div className={containerClassName}>
            { children }
        </div>
    )
}