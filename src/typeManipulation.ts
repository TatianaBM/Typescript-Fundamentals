// ways to express a new type in terms of an existing type or value
// ******************************assertion **********************to specify a more specific type:
interface Person {
    age: number,
    username: string,
    //city: string
}

//********************option 1
// lets say we parsed json string and got an object, ts does not know about this object
// so use 'as' keyword
const obj = {
    age: 25,
    username: 'Hanna'
} as Person

// however this is not safe cause we can add a new mandatory field in Person and ts wont give us an error

//********************option 2
// You can also use the angle-bracket syntax (except if the code is in a .tsx file), which is equivalent:
const obj1 = <Person>{
    age: 25,
    username: 'Hanna'
}

//const srt = '123' as number // error

// however we still can convert type: first to convert to unknown , then to e.g. number 
// but not a good practice
const srt = '123' as unknown as number
//srt.toFixed(2)  // error

//********************option 3
const obj2 = {
    age: 25,
    username: 'Hanna'
} satisfies Person


// ***********use cases to use 'as':
// in tests sometimes
// in config
// sometimes when working with html elements
// when ts can infer type, e.g when parsing, when fetching data
// in utility functions

// generally no 'as' should be used in production code

// create a helper function that will be returning typed data. Generic => type asserton
function JSONParse<T>(data: string) {
    return JSON.parse(data) as T
}

// in below examples parsedJson and parsedTags have type any, it is safe to use type assertions here
const parsedJson = JSON.parse('{ "age": 25 }')

async function fn() {
    const tags = await fetch('https://conduit-api.bondaracademy.com/api/tags')
    const parsedTags = await tags.json()
    console.log(parsedTags)
}
fn()

// implement JSONParse helper function
// Generic <Person> we expect an object with type person
// However not safe!!!!!!!!!!!!!!!!!!!!!!!!!!
const parsedData = JSONParse<Person>('{ age: 25 }')

// or we can simply indicate type
const parsedData1: Person = JSON.parse('{ "age": 25 }')

//****************************************example of a valid case when type assertion is safe to use
interface Data {
    age: number,
    username: string,
    password: string
}

// add 'as const' so that we could not change keys
const DataKeys = {
    age: 'age',
    username: 'username',
    password: 'password'
} as const

const object = {
    age: 25,
    username: 'Fuchs',
    password: 'pad123hj'
} as Person

// here we need type age | username | password    but we get string[]
const keysObj = Object.keys(object)

// write a function , add generic as we do not know what object we are going to work with, 
// add constraint 'extends object' to make sure we pass an object
function keys<T extends object>(data: T): Array<keyof T>{
    return Object.keys(data) as Array<keyof T>
}

const k = keys(object)