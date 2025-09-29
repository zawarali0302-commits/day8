interface DistanceComponentProps{
    d: number;
}
const DistanceComponent = ({d}:DistanceComponentProps) => {
    function distance(d:number):number{
      return d
    }
  return (
    <div>
      result: {distance(d)}
    </div>
  )
}

export default DistanceComponent
