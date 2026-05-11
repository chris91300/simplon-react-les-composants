import Footer from "./components/footer/Footer"
import { Header } from "./components/header/Header"

type Props = {
    children: React.ReactNode
}

export default function Template({ children}: Props){
    return(
        <>
            <Header/>
            <main>
              { children }
            </main>
            <Footer/>
            </>
    )
}