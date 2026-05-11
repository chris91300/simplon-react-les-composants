import Text from "../texts/Text"

type Props = {
    
    imgSrc: string,
    imgAlt: string,
    title: string,
    description: string
}

export default function FeatureCard({imgSrc, imgAlt, title, description}: Props){

    return(
        <div className="card">
            <img src={imgSrc} alt={imgAlt}/>
            <div>
                <h2>
                    {title}
                </h2>
                <Text className="text-center">
                    {description}
                </Text> 
            </div>
        </div>
    )
}