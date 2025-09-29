interface NComponentProps{
    n:number;
}
const NComponent = ({n}:NComponentProps) => {
    function printNumbers(n: number): void {
        for (let i = 0; i < n; i++) {
            console.log(10-i)            
        }
    }
   printNumbers(n)
}

export default NComponent
