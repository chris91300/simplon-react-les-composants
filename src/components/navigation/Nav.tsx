import { MenuBurger } from "../buttons/MenuBurger"


export default function Nav(){

    return (
        <div>
            <MenuBurger />
            <nav>
                <a href="/download">Installer Signal</a>
                <a href="/hc/fr">Aide</a>
                <a href="/blog">blog</a>
                <a href="docs">Développeurs</a>
                <a href="workworkwork">Carrières</a>
                <a href="donate">Faire un don</a>
                <img src="/solid_globe.svg" alt="Image représentant le globe terrestre en noir"/>
                <a href="/#">Français</a>
            </nav>
        </div>
    )
}