const quantities = [0, 4, 5, 9, 10]

let unitPrice = 100

function isValidNumber(value) {
    return typeof value === 'number' && Number.isFinite(value) && value >= 0
}

function calculate(quantity, unitPrice) {
    if (!isValidNumber(quantity)) {
        console.log('Количество должно быть числом не меньше 0')
        return
    }

    if (!isValidNumber(unitPrice)) {
        console.log('Цена должна быть числом не меньше 0')
        return
    }

    if (quantity >= 10) {
        console.log(unitPrice * quantity * 0.85)
    } else if (quantity >= 5) {
        console.log(unitPrice * quantity * 0.9)
    } else {
        console.log(unitPrice * quantity)
    }
}

for (let i = 0; i < quantities.length; i++) {
    calculate(quantities[i], unitPrice)
}