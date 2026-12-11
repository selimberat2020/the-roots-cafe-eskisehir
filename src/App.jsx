import useSmoothScroll from './hooks/useSmoothScroll'
import Navbar from './components/ui/Navbar'
import Hero from './components/sections/Hero'
import SignatureFlavors from './components/sections/SignatureFlavors'
import StoryCollage from './components/sections/StoryCollage'
import CoffeeJourney from './components/sections/CoffeeJourney'
import RootsSpirit from './components/sections/RootsSpirit'
import CultureSplit from './components/sections/CultureSplit'
import RootsQuiz from './components/sections/RootsQuiz'
import Journal from './components/sections/Journal'
import Manifesto from './components/sections/Manifesto'
import ClosingFooter from './components/sections/ClosingFooter'

export default function App() {
  useSmoothScroll()

  return (
    <div className="bg-[#2B1D14]">
      <Navbar />
      <Hero />
      <SignatureFlavors />
      <StoryCollage />
      <CoffeeJourney />
      <RootsSpirit />
      <CultureSplit />
      <RootsQuiz />
      <Journal />
      <Manifesto />
      <ClosingFooter />
    </div>
  )
}
