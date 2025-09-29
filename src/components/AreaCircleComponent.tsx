interface AreaCircleComponentProps{
    radius: number;
}
const AreaCircleComponent = ({radius}: AreaCircleComponentProps) => {
     function areaOfCircle(radius: number): number {
        return Math.round(Math.PI * (radius ** 2))
    }
  return (
    <div>
     Result: {areaOfCircle(radius)} 
    </div>
  )
}

export default AreaCircleComponent
