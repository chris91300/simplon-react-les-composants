import LogoLink from "../logo/LinkLogo";
import Nav from "../navigation/Nav";




export function Header(){

    return(
        <header className="header">        
            <LogoLink />
            <Nav />                    
        </header>
    )
}