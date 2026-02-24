// ******** type guards narrowing
// when we need to process differently depending on the type of the arg
function fn(arg: number | string | null){
    if(typeof arg === 'number') {
        arg
        return
    } else if(typeof arg === 'string') {
        arg
        return
    } 

    return arg
}

// ******** Truthiness narrowing
function fn1(arg: number | string | null, arg2: number){
    if(arg === null) {
        arg
        return
    } else if(arg === '123') {
        arg
        return
    } else if(arg === arg2) {
        arg
        return
    } 
    return arg
}

// example with interface
interface User {
    usename: string,
    age: number
}

interface Person {
    lastname: string,
    firstname: string,
    age: number

}

function fn3( arg: User | Person) {
    if( 'username' in arg) {
        arg
    }
    
    if('firstname' in arg) {
        arg
    }
    arg
}

// example with classes

class BMW {
    bmwDrive() {

    }
}
class Audi {
    audiDrive() {

    }
}
const bmw = new BMW()
const audi = new Audi()

function fn4(arg: BMW | Audi) {
    if(arg instanceof BMW) {
        arg.bmwDrive()
    } else {
        arg.audiDrive()
    }
}

// ******** Discriminated unions

interface BaseCars {
    maxSpeed: number,
    weight: number
}

interface BMW extends BaseCars {
    type: 'BMW',
    bmwField: string
}

interface Audi extends BaseCars {
    type: 'Audi',
    audiField: string
}

interface Toyota extends BaseCars {
    type: 'Toyota',
    toyotaField: string
}

type Car = Audi | BMW | Toyota

function fn5(arg: Car) {
    switch(arg.type) {
        case 'Audi':
            arg.audiField
            break
        case 'BMW':
            arg.bmwField
            break
        default:
            arg        
    }
}