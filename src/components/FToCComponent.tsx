interface FToCComponentProps {
    f : number;
}

const FToCComponent = ({f}:FToCComponentProps) => {
     function farenheitToCentigrade(f:number):number{
      return Number(((f-32)*(5/9)).toFixed(2))
    
    }
  return (
    <div>
        Result : {farenheitToCentigrade(f)}
    </div>
  )
}

export default FToCComponent
