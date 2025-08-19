var data1 = 10
data1 = 20
let data2 = 30
data2 = 40
const data3 = 100
data3 = 200 // This will cause an error because data3 is a constant

console.log(data1)
console.log(data2)
console.log(data3)
{
    let data4 = 555
    console.log(data4)
    console.log(data3)
}

//console.log(data4) Error
console.log(data3)