// 7 primitives: string, number, bigint, boolean, null, underfined, symbol
// special types: any, unknown, never
// composite types: objects, arrays and so on
// generic types
// literals
// union / intersection

// *************************************************primitive types
//****** number
let number1 : number 
number1 = 5
//****** string
let name: string = 'Kale'
//****** boolean
let isActive: boolean = true
//****** undefined
let undef: undefined = undefined
//****** null
let data1: null = null
//****** bigint
//****** symbol

// *************************************************any, unknown, never , void types
//****** any
// it kind of turns off type check. cant be used in a real project
// any is super type for all types and sub type for all types
let value: any
value = 5
value = {}
value ='string'

function logData1( data: any ) {
    let value: string = data
    console.log(data)
}

//****** unknown 
// is kind of safe version of 'any'
// we must do a type check if there is unknown. so if we do not know what data type we are going to deal with 
// we use 'unknown' and type check ...if(typeof data === 'string') ...
// unknown is super type for all types
function logData2( data: unknown ) {
    // here we get an error
    //let value: string = data
    let value: string
    if(typeof data === 'string') {
        value = data
    }
    console.log(data)
}

let value1 : unknown  = 5
value1 = '45'
// error unknown is super type for all types
//let value2 : string = value1


//****** never
// never is sub type for all types
let value3: never
// error
//let str: string = value3

let str1: string = 'lala'
//let value4: never = str1

// use case for never
enum Values {
    FIRST,
    SECOND
}
function fn(value: Values) {
    switch(value){
        case Values.FIRST:
            return value
        case Values.SECOND:
            return 2
        default:
            // here type of value is never, cause we have processed all fields
            return value        
    }
}
console.log(fn(Values.FIRST))

// we add third field
enum Values1 {
    FIRST,
    SECOND,
    THIRD
}
function fn1(value: Values1) {
    switch(value){
        case Values1.FIRST:
            return value
        case Values1.SECOND:
            return 2
        default:
            // here type of value is now 'Values:THIRD'
            return value        
    }
}

// how we can use 'never' in this function we ensure that all cases will be processed
// once we add third field we will get an error
// so when a developer adds additional field we get a warning
enum Values2 {
    FIRST,
    SECOND,
    //THIRD
}
function fn2(value: Values2) {
    switch(value){
        case Values2.FIRST:
            return value
        case Values2.SECOND:
            return 2
        default:
            const exhaustiveCheck: never = value
            return value        
    }
}

// example 2
type RandomName = string & number
// here type of value5 is never cause there is no string & number intersection
//const value5: RandomName 


//****** void
// it is a type that means our function does not return anything
function print() {
    //...
}
print()

function print1() {
    //...
    return 5
}
console.log(print1())

// create a type for a function
type Fn = (arg1: string, arg2: number) => void   // here function does not refurn anything
type Fn1 = (arg1: string, arg2: number) => string[]


// *************************************************union type
//*****logical 'or'
let color: 'red' | 'white'
let data : string | number

// union type for objects
type MainInfo = {
    name: string,
    id: number
}

type AdditionalInfo = {
    address: string
}

type FullInfo = MainInfo | AdditionalInfo
const guestInfo1: FullInfo = {
    name: 'hanna',
    id: 123,
    address: 'langstreet 15'
}
const guestInfo2: FullInfo = {
    name: 'hanna',
    id: 123,
}
const guestInfo3: FullInfo = {
    address: 'langstreet 15'
}
//*****logical 'and' => common form type X and type Y => intersection
// let val: number & string  => not possible
type MainUserData = {
    name: string,
    id: number
}
type AdditionalData = {
    age: number,
    id: number
}
const user: MainUserData & AdditionalData = {
    name: 'Dave',
    id: 125,
    age: 41
}

// *************************************************literals

type Color = 'red' | 'green'
type Size = 5
type MixedLiterals = 'red' | 'green' | 5 | true
const myColor: Color = 'red'

function paint(color: Color) {

}
paint(myColor)

//const yourColor: Color = 'blue'   //error
//paint(yourColor)

const obj = {
    color: 'red'     // we can change this property thats why below we get mistake
}
//paint(obj.color)    // error cause here we pass type string not Color   

// to fix this 
const obj1 = {
    color: 'red'
} as const     // here color is read only and cant be changed so no error
paint(obj1.color)  

//Template Literal Types
type EventName = 'click' | 'change'
type EventHandler = `on${EventName}`
type UserId = `user_id_${number}`


//**************************************super type & sub type
// sub type must include all super type fields + its own fields
type SuperType = {
    name: string
}
type SubType = {
    name: string,
    age: number
}

const subType: SubType = { name: 'Dave', age: 45}
const superType: SuperType = subType

const superType2: SuperType = { name: 'Uno' }
// below not possible 
//const subType2: SubType = superType2

// conclusion: sub type must include all 'parent' fields plus its own fields