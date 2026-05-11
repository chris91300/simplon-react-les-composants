
import './styles/App.css'
import './styles/min769.css'
import './styles/min1024.css'
import FeatureSection from './components/sections/feature/FeatureSection'
import FreeApply from './components/sections/freeApply/FreeApply'
import HeroSection from './components/sections/hero/HeroSection'
import Informations from './components/sections/informations/Informations'
import NoPublicity from './components/sections/noPublicity/NoPublicity'
import WhySignal from './components/sections/whySignal/WhySignal'
import Template from './Template'

function App() {
 

  return (
    <Template>    
      <HeroSection/>
      <WhySignal/>
      <Informations/>
      <FeatureSection/>
      <NoPublicity/>
      <FreeApply/>
    </Template>
  )
}

export default App
