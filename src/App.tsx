
import './App.css'
import AreaCircleComponent from './components/AreaCircleComponent';
import AverageComponent from './components/AverageComponent';
import CubeComponent from './components/CubeComponent';
import DistanceComponent from './components/DistanceComponent';
import FToCComponent from './components/FToCComponent';
import IsEvenComponent from './components/IsEvenComponent';
import NComponent from './components/NComponent';
import SquareComponent from './components/SquareComponent';

function App() {

  return (
    <>
    <NComponent n={10}/>
    <FToCComponent f={98}/>
    <CubeComponent c={5}/>
    <SquareComponent s={3} />
    <DistanceComponent d={5}/>
    <AreaCircleComponent radius ={6}/>
    <IsEvenComponent a={8}/>
    <AverageComponent a={1} b={2} c={3}/>
    </>
  )
}

export default App
