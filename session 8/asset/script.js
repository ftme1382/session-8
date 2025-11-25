// 1

let seasonNumber = 1
let season

switch (seasonNumber) {
    case 1:
        season = "بهار"
        break;
    case 2:
        season = "تابستان"
        break;
    case 3:
        season = "پاییز"
        break;
    case 4:
        season = "زمستان"
        break;
    default:
        season = "عدد اشتباه است"
}

console.log("1:", season)

// 2

let x = 5
let y = 10

if (x + y * 2 > 20 && !(y + 3 === 1)) {
    console.log("2:", "P")
}
else {
    console.log("2:", "Q")
}

// 3

// let x = 0
// let y = 10
// let z = 20
// let final = x || (y && z)

// console.log(final)


// 4

let count = 3

if (count++ + 2 < 6 && count-- > 3) {
    console.log("4:", "first")
}
else {
    console.log("4:", "second")
}


//5

let totalPrice = 150
let shippingCost

if (totalPrice < 100) {
    shippingCost = "تومان 20 "
}
else if (totalPrice >= 100 && totalPrice <= 200) {
    shippingCost = "تومان 10 "
}
else {
    shippingCost = "رایگان"
}

console.log("5:", shippingCost)