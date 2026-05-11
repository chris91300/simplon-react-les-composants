import ColumnContainer from "../../containers/ColumnContainer";
import ResponsiveContainer from "../../containers/ResponsiveContainer";
import H1 from "../../heading/H1";
import LinkAsButton from "../../links/LinkAsButton";
import Text from "../../texts/Text";
import Section from "../Section";
import ImgContainer from "./ImgContainer";


export default function HeroSection(){

    return(
        <Section id="hero-section">
            <ResponsiveContainer>
                <ColumnContainer>
                <H1>
                    Exprimez-vous librement
                </H1>
                <Text>
                    Ici commence une expérience de messagerie vraiment différente. Entrez dans un monde où la confidentialité et la protection de la vie privée sont de véritables priorités. Retrouvez toutes les fonctionnalités que vous attendez et découvrez celles dont vous ne pourrez plus vous passer.
                </Text>
                <LinkAsButton href="/fr/download/" title="télécharger Signal">
                    Installer Signal
                </LinkAsButton>
                
                </ColumnContainer>
                <ImgContainer/>
            </ResponsiveContainer>
        </Section>
    )
}