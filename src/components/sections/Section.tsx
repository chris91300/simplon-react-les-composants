
type Props = {
    id: string,
    className?: string,
    children: React.ReactNode
}

export default function Section({id, className, children}: Props){
    const sectionClassName = `${className? className: ""}`.trim();
    return(
        <section id={id} className={sectionClassName}>
            {children}
        </section>
    )
}