interface Cars {
    maxSpeed: number,
    weight: number
}

interface Person {
    age: number,
    name: string
}

interface Bmw extends Cars {
    type: 'bmw'
}

interface Audi extends Cars {
    type: 'audi'
} 

// create a type guard for cars and person
function isCars(value: Cars | Person): value is Cars {
    return 'maxSpeed' in value && 'weight' in value
}

function isPerson(value: Cars | Person): value is Person {
    return 'age' in value && 'name' in value
}

function isBmw(value: Bmw | Audi): value is Bmw {
    return value.type === 'bmw'
}

function isAudi(value: Bmw | Audi): value is Audi {
    return value.type === 'audi'
}

function fn(data: Cars | Person) {
    if(isCars(data)) {
        data.maxSpeed
        return data
    } else {
        data.age
        return data
    }
}