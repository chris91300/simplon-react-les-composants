import FeatureCard from "../../Card/FeatureCard";
import Section from "../Section";



export default function FeatureSection(){

    return(
        <Section id="feature-section">
            
                <FeatureCard
                    imgSrc="/Media.png"
                    imgAlt="desc 1"
                    title="Des échanges illimités"
                    description="Partagez gratuitement des messages texte, des messages vocaux, des photos, des vidéos et des GIF. Signal utilise la connexion de données de votre téléphone, ce qui vous épargne les coûts liés à l’envoi de SMS et de MMS."
                />
                <FeatureCard
                    imgSrc="/Calls.png"
                    imgAlt="desc 2"
                    title="Exprimez-vous librement"
                    description="Passez des appels vocaux et vidéo de très grande qualité, que vos interlocuteurs se trouvent à l’autre bout de la ville ou à l’autre bout du monde. Le tout, gratuitement."
                />
                <FeatureCard
                    imgSrc="/Stickers.png"
                    imgAlt="desc 3"
                    title="Une confidentialité à 360° - même pour les stickers"
                    description="Avec nos stickers chiffrés, exprimez-vous encore plus librement. Vous êtes même libre de créer et de partager vos propres packs de stickers."
                />
                <FeatureCard
                    imgSrc="/Groups.png"
                    imgAlt="desc 4"
                    title="Des groupes pour se retrouver"
                    description="Avec les conversations de groupe, garder le contact avec votre famille, vos amis et vos collègues n’a jamais été aussi simple."
                />
        </Section>
    )
}