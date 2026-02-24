interface User {
    name: string,
    age: number,
    friends: Array<string>
}

type ReadonlyType<T> = {
    readonly [key in keyof T]: T[key]
}

type OptionalType<T> = {
    [key in keyof T]?: T[key]
}

type NullType<T> = {
    [key in keyof T]: T[key] | null
}

type NewUserReadonly = ReadonlyType<User>
type NewUserOptional = OptionalType<User>
type NewUserNull = NullType<User>

// add '-' to remove e.g. optinal or readonly
interface User1 {
    name?: string,
    age: number,
    friends: Array<string>
}
type RemoveOptionalType<T> = {
    [key in keyof T]-?: T[key]
}
type NewUserREmoveOptional = RemoveOptionalType<User1>

// example
type ArrayAnalog<T> = {
    [K in number]: T
} 
const array: ArrayAnalog<string> = ['123','123']