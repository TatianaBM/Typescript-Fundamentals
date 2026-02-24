// here we implement Type for User object
type User = {
    id: number,
    email: string
}

// here we implement Type for updateUser Function 
type UpdateUser = (id: string, patch: Partial<User>) => Promise<User>

// interface is essentially the same

// interface User {
//     id: number,
//     email: string
// }

// interface UpdateUser {
//     (id: string, patch: Partial<User>): Promise<User>
// }


// *****************difference:

// *****************1. creating Types for other types
// with Type we create types for other types. We can create type aliases: union 
// it is not possible with interface. With interface we create types for objects and functions
type ID = string | number
type Role = 'admin' | 'guest' | 'user'

// with Type we create tuples. Tuple is a typed array with a pre-defined length and types for each index
// it is not possible with interface
type RGB = [number, number, number]
const c : RGB = [255, 120,0]

// we can create mapped types (mapped types allow as from one type derive another type)
// it is not possible with interface
type Flags<T> = {[K in keyof T] : boolean}
type Admin = { id: number, email: string }
type AdminFlags = Flags<Admin>
const admin : AdminFlags= {
    id: true,
    email: false
}

// *****************2. type extention
// it is better to use interface ..extends... rather than type intersections
// interface extention
interface PartialUser {
    id: string
}
interface UserData extends PartialUser {
    email: string
}
const userDetails: UserData = {
    email: 'test.gmail.com',
    id: '45_a'
}

// type extention using intersection 
type PartialAdmin = {
    id: number
}
type FullAdmin = PartialAdmin & {
    email: string
}
const fullAdminDetails: FullAdmin = {
    email: 'test.gmail.com',
    id: 12
}

// mixed approach
interface AdminFull extends PartialAdmin {
    email: string
}
type FullUser = PartialUser & {
    email: string
}

// *****************3. Implementation (classes)
interface Guest {
    name: string,
    id: string
}
// class SomeGuest implements Guest {
//     //code....
// }

type GuestDetails = {
    name: string,
    id: string
}
// class SomeGuest implements GuestDetails {
//     //code....
// }

//However it is not possible to implement union type
type UserPartial = { id: string } | { email: string }

// not possible
// class SomePartialUser implements UserPartial {
//     // code....
// }

// instead we have to make these fields optional
type UserPartialOptional = { id?: string,  email?: string }
// class PartialUserOptional implements UserPartialOptional {
//     //...code
// }

// *****************4. Merging with the same name
interface House {
    color: string
}
interface House {
    material: string
}
const house : House = {
    color: 'white',
    material: 'bricks'
}

// with type we will get an error
// we can only solve thru intersection
type HouseVillage = {
    color: string
}
// type HouseVillage = {
//    material: string
//}

// *****************5. Error messages
// it is better to use interface to describe objects, as it provides better error messages

type EntityType = { id: string }
interface EntityInterface {
    id: string
}

type Administrator = { role: string} & EntityType
interface MyGuest extends EntityInterface {
    role: 'guest',
    canComment: false
}

let administrator: Administrator = {id: '1', role: 'admin'}
let myGuest: MyGuest = {id: '1', role: 'guest', canComment: false}

//administrator = myGuest

// here we get a clear message
//myGuest = administrator

//***************************************************************************
interface Address {
    city: string,
    street: string,
    coord: number[]
}
type Users = {
    firstname: string,
    age: number,
    address: Address
}

const user1: Users = {
    firstname: 'Kale',
    age: 50,
    address: {
        city: 'Las Vegas',
        street: 'main av',
        coord: [500,800]
    }
}

const users: Users[] = [
    {
        firstname: 'Kale',
        age: 50,
        address: {
            city: 'Las Vegas',
            street: 'main av',
            coord: [500,800]
        }
    },     
    {
        firstname: 'Dave',
        age: 50,
        address: {
            city: 'Las Vegas',
            street: 'main av',
            coord: [500,800]
        }
    }    
]

// example create a type for api response
type apiResponse<T> = {
    status: 'success' | 'error',
    data? : T
}

// example create a type for a function
// better to use 'type' for functions instead of interface
type FnType = (arg: number) => void

// this is how we create a type for a function with interface
interface FnInterface {
    (arg: number): void
}

const fnType: FnType = (arg: number) => {
    return '123'
}

const fnInterface: FnInterface = (arg: number) => {
    return '123'
}

// example create an interface with fields that cant be changed
interface Creator {
    readonly id: string
}
