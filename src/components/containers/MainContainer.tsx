
type Props = {
    className?: string,
    style?: React.CSSProperties,
    children: React.ReactNode;
}

export default function MainContainer({ className, style, children }: Props){
    
    const containerClassName = `main-container ${className}`.trim();
    return(
        <div className={containerClassName} style={style}>
            {children}
        </div>
    )
}