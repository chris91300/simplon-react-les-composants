import type { Link } from "../../config/footerLinkList.config";


export default function LinkForList({href, title, text}: Link){
    return(
            <li>
                <a href={href} title={title}>
                    {text}
                </a>
            </li>
        )
} 