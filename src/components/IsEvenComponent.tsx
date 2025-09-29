interface IsEvenComponentProps{
    a:number;
}
const IsEvenComponent = ({a}:IsEvenComponentProps) => {
     function isEven1(a: number): string {
        if (a % 2 == 0)
            return "even"
        else
            return "not even"
    }
    //a%2 returns 1, 1 means true and 0 means false
    function isEven2(a: number): string {
        if (a % 2)
            return "not Even"
        else
            return "even"
    }
    //same case as above
    function isEven3(a: number): string {
        return a % 2 ? "not even" : "even"
    }

    function isEven4(a: number): boolean {
        return (a % 2) ? false : true
    }
    function isEven5(a: number): boolean {
        return a % 2 == 0
    }
  return (
    <div>
    <div> result: {isEven1(a)}</div> 
    <div> result: {isEven2(a)}</div>
    <div> result: {isEven3(a)}</div>
    <div> result: {isEven4(a) ? "even" : "odd"}</div>
    <div> result: {isEven5(a) ? "even" : "odd"}</div>
    </div>
  )
}

export default IsEvenComponent
