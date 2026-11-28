const quantity = [0, 4, 5, 9, 10]

let unitPrice = 100

for (let i = 0; i < quantity.length; i++) {
    if (typeof quantity[i] !== 'number' || Number.isNaN(quantity[i])) {
        console.log('Для расчёта стоимости введите число')
    } else if (quantity[i] >= 10) {
        console.log(unitPrice * quantity[i] * 0.85)
    } else if (quantity[i] >= 5) {
        console.log(unitPrice * quantity[i] * 0.9)
    } else {
        console.log(unitPrice * quantity[i])
    }
}