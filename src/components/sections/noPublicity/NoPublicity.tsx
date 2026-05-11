import InformationCard from "../../Card/InformationCard";
import Section from "../Section";



export default function NoPublicity(){

    return(
        <Section id="no-publicity-section">
            <InformationCard
                title="Zéro publicité. Zéro cookie de suivi. Vraiment."
                description="Ici, aucune publicité, aucune affiliation marketing, zéro cookie de suivi dystopique. Respirez... Et ne pensez qu’à l’essentiel : partager de précieux moments avec ceux et celles qui comptent pour vous."
                src="/No-Ads.png"
                alt="Représente plusieurs fenêtres d'une application avec un rond barré"
                rowReverseForLargeScreen
            />
            
        </Section>
    )
}