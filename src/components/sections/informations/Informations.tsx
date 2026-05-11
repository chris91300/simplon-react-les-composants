import InformationCard from "../../Card/InformationCard";
import Section from "../Section";


export default function Informations(){

    return(
        <Section id="information-section">
            <InformationCard
                title="Zéro compromis sur la sécurité"
                description="Nous avons développé une méthode de chiffrement de bout en bout ultramoderne, qui s’appuie sur notre protocole open source pour assurer la sécurité de vos conversations. Nous ne pouvons ni lire vos messages, ni écouter vos appels. En clair : vous seul y avez accès. Et personne d’autre. La confidentialité n’est pas une option facultative : elle fait partie de notre ADN. Intégrée au cœur de Signal dès sa conception, elle s’applique à tous les messages, à tous les appels, tout le temps."
                src="/animation.png"
                alt="image qui représente un chat avec des animations"
                rowReverseForLargeScreen
            />
            
        </Section>
    )
}