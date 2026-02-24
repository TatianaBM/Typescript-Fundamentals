//************************************************* optional chainig operator
interface Person {
    name: string, 
    age: number, 
    address?: {
        city: string,
        street: string
    },
    getAge?: () => number,
    array?: string[]
}

const person: Person = {
    name: 'Dave',
    age: 21
}

// optional chainig operator
person.address?.city

// example
function prepareUser(user: Person) {
    console.log(user.address?.city)
}
prepareUser(person)

// when function is optional
function getAgeUser(user: Person) {
    console.log(user.getAge?.())
}
getAgeUser(person)

// when array is aptional
function getArrayUser(user: Person) {
    console.log(user.array?.[0])
}
getArrayUser(person)

//************************************************* non null assertion operator
// !!!!!!!!!!!!!!!!!not a good practice to use in production code
function getCityUser(user: Person) {
    // this is kind of 'ignore an error', we say here we have a value
    console.log(user.address!.city)
}
getCityUser(person)

// we still can use it sometimes in tests, or config...
// test() {
//     expect(object!.data!.user!.name).toBe('Dave')
// }