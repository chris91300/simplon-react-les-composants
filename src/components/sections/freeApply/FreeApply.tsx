import InformationCard from "../../Card/InformationCard";
import Section from "../Section";



export default function FreeApply(){

    return(
        <Section id="free-apply-section">
            <InformationCard
                title="Une appli gratuite pour tous"
                description="Signal est un organisme indépendant à but non lucratif. Nous ne sommes liés à aucune grande entreprise technologique et ne serons jamais achetés par l’une d’elles. Pour continuer à développer notre application, nous dépendons des subventions, mais aussi des dons de personnes comme vous."
                src="/Nonprofit503.png"
                alt="Représente la terre avec des bulles de discution comme dans une application"
                withButton
           />
        </Section>
    )
}