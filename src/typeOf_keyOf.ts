//*************************typeof
// TypeScript adds a typeof operator you can use in a type context to refer to the type of a variable or property
// typeof in ts - to retrieve types

// example 1
const obj = {
    name: 'Nale',
    age: 45
}

type Person = typeof obj

const person: Person = {
    age: 46,
    name: 'Tim'
}

// example 2
const colorRed = 'red'
type Color = typeof colorRed
const redClolor: Color = 'red'

// however if we use let , we can reassign value, so ts does not throw an error
let color = 'red'
// of we want to fic the value 
//let color = 'red' as const
type MyColor = typeof color
const green: MyColor = 'green'

// example 3
function getData(user: Person, age: number, param: string): number {
    return 5
}

type GetDataFn = typeof getData

// to get a type of the returned value
type GetDataReturnValue = ReturnType<typeof getData>

// to get a type of function params
type GetDataFunctionParams = Parameters<typeof getData>


//*************************keyof
// keyof - to retrieve keys
type personKeys = keyof Person

type keys = keyof typeof person

// example 1
// we have a function that gets key value
// T first generic 
// K second generic, which takes keyof from the first generic
function getByKey<T, K extends keyof T>(obj: T, key: K): T[K] {
    return obj[key]
}

getByKey(person, 'age')