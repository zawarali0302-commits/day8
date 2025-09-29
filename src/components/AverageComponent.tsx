interface AverageComponentProps{
    a:number;
    b:number;
    c:number;
}
const AverageComponent = ({a,b,c}:AverageComponentProps) => {
     function average(a: number, b: number, c: number): string {
        const x1 = a + b
        const x2 = c / 2
        if ((x1 - x2) < Number.EPSILON)
            return "c is half of a + b "
        else
            return "c is not half of a + b"
    }
  return (
    <div>
     result: {average(a,b,c)} 
    </div>
  )
}

export default AverageComponent
