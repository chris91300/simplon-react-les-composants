import ColumnContainer from "../../containers/ColumnContainer";
import MainContainer from "../../containers/MainContainer";
import Text from "../../texts/Text";
import Section from "../Section";




export default function WhySignal(){

    return(
        <Section id="why-signal-section">
            <ColumnContainer>
                <h2 className="text-center">
                    Pourquoi choisir Signal ?
                </h2>
                <Text className="text-center">
                    Simplicité. Puissance. Sécurité. Découvrez ce qui fait de Signal une messagerie vraiment à part.
                </Text>
           </ColumnContainer>
        </Section>
    )
}