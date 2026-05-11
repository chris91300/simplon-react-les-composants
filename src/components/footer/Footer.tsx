import { download, help, organisation, socialMedia } from "../../config/footerLinkList.config";
import { brand } from "../../config/link.config";
import LinkListContainer from "../containers/LinkListContainer";
import Mailto from "../links/MailTo";



export default function Footer(){
    
    

    return(
        <footer>
            
            <LinkListContainer {...organisation} />
            <LinkListContainer {...download} />
            <LinkListContainer {...socialMedia} />
            <LinkListContainer {...help} />
            
            <div className="footer-informations">
                <p>
                    © 2013-2026 Signal, organisme à but non lucratif.
                </p>
                <p>
                    « Signal », les logos Signal et autres marques Signal sont des marques commerciales ou des marques déposées de la Signal Technology Foundation aux États-Unis et dans d’autres pays. 
                </p>
                <a href={brand}>
                    Cliquez ici pour en savoir plus
                </a>
                <p className="mailto">
                    Contacts presse: 
                    <Mailto email="press@signal.org">
                        press@signal.org
                    </Mailto>
                </p>
            </div>
            
        </footer>
    )
}