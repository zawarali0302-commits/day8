interface SquareComponentProps{
    s: number;
}
const SquareComponent = ({s}:SquareComponentProps) => {
     function square(s:number):number{
        return s**2
    }
  return (
    <div>
      Result: {square(s)}
    </div>
  )
}

export default SquareComponent
