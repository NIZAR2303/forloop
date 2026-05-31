let a=[10,25,5,42,18]
let max=a[0]
for(i=1;i<=a.length;i++){
    if(a[i]>=max){

        max=a[i]

    }
}
console.log("Array biggest number is "    + max)
