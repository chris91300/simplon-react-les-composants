import ResponsiveContainer from "../containers/ResponsiveContainer";
import ColumnContainer from "../containers/ColumnContainer";
import ImgContainer from "../containers/ImgContainer";
import H2 from "../heading/H2";
import LinkAsButton from "../links/LinkAsButton";
import Text from "../texts/Text";


type Props = {
    title: string,
    description: string,
    src: string,
    alt: string,
    withButton?: boolean,
    rowReverseForLargeScreen?: boolean
}

export default function InformationCard({ title, description, src, alt, withButton=false, rowReverseForLargeScreen=false }: Props){

    
    return(
        
        <ResponsiveContainer rowReverseForLargeScreen={rowReverseForLargeScreen}>
            <ImgContainer>
                <img
                    src={src}
                    alt={alt}
                    
                />
            </ImgContainer>
            <ColumnContainer>
                <H2>
                    {title}
                </H2>
                <Text>
                    {description}
                </Text>
                {
                    withButton &&
                        <LinkAsButton type="withBorder" href="/donate/" title="/donate/">
                            Faire un don à Signal
                        </LinkAsButton>
                }
            </ColumnContainer>
        </ResponsiveContainer>
        
    )
}