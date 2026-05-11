

type Props = {
    type?: "normal" | "withBorder",
    href: string,
    title: string,
    children: React.ReactNode
}

export default function({ type="normal", href, title, children }: Props){

    const linkClassName = `link-as-button ${type === "withBorder" ? "link-with-border" : ""}`.trim();
    return <a
        href={href}
        title={title}
        className={linkClassName}
    >
        { children }
    </a>
}