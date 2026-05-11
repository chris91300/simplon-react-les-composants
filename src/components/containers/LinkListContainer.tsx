import type { LinkListContainerType } from "../../config/footerLinkList.config"
import LinkForList from "../links/LinkForList";


export type LinkListContainerProps = LinkListContainerType;

export default function LinkListContainer({ title, linkList }: LinkListContainerProps){

    const links = linkList.map((link, index) => <LinkForList key={index} {...link} />)

    return(
        <div className="link-list-container">
            <p>{title}</p>
            <ul>
                {links}
            </ul>
        </div>
    )
}