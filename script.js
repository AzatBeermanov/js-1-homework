var str = "hello"
var num = Number(prompt("ведите сумму покупки"))
var discount = "скидки нет"

// console.log(undefined)
// console.log(false)
// console.log(true)
// console.log(NaN)
// console.log(str)
// console.log(num)

if(num < 100 ){
    console.log(discount);
}   
 else if(num >= 100 && num < 500){
   num = num * 0.95
   console.log(num, "скидка 5%");
}
else if(num >= 500 && num < 1000){
   num = num * 0.9
   console.log(num, "скидка 10%");
            
}
else{
     num = num *0.85
    console.log(num, "скидка 15%");
                
}
 
