interface CubeComponentProps{
    c: number;
}
const CubeComponent = ({c}:CubeComponentProps) => {
     function cube(c:number):number{
      return c**3
    }
  return (
    <div>
     Result: {cube(c)} 
    </div>
  )
}

export default CubeComponent
