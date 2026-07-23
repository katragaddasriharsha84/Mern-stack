namespace MathUtils{
    export function add(a:number ,b : number ):number {
        return  a+b;

    }
    export function mul(a:number ,b : number ):number {
        return  a*b;

    }
    export function divide(a:number ,b : number ):number {
        if(b!=0)
        return  a/b;
        else console.log("division not possible");
        return -1;
    }
    
    
}


console.log(MathUtils.add(2,3));
console.log(MathUtils.mul(2,3));
console.log(MathUtils.divide(3,1));