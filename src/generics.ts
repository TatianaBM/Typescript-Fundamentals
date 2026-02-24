// generics are variables for types; types become dynamic
// it is like a function argument, but it is a type
// generic name can be any, not necessarily T
// generics are to follow DRY principle
// cause we create reusable code

interface MetaData {

}

interface User {
    username: string
}

interface Article {
    title: string
}

// we create universal type with generics
// we can have multiple generics
//e.g.  interface ApiResponse< T, Metadata>
interface ApiResponse<T>{
    status?: 'error' | 'success',
    meta?: MetaData,
    requestId: string,
    data: T
}

const responseFromUserApi: ApiResponse<User> = {
    data: {
        username: 'DaveTest'
    },
    requestId: '26'
}

const responseFromArticleApi: ApiResponse<Article> = {
    data: {
        title: 'New article title'
    },
    requestId: '27'
}

// example
interface Tree<T> {
    id: string,
    value: T,
    children: Tree<T>[] | null
}

const treeNode: Tree<User> = {
    id: '10',
    value: {
        username: 'Gary'
    },
    children: [
        {
            id: '45',
            value: {
                username: 'Jane'
            },
            children: null
        }
    ]
}

//********************************************generics in functions
function genericFn<T>(arg: T) {
    // your code
}

const arrowGeneric = <T>(arg: T) => {
    // your code
}

// generic in arrow functions
const arrowGeneric1 = <T>(arg: T): T => {
    return arg
}
const result = arrowGeneric<User>({username:'123'})
console.log(result)

//********************************************generic constraints
interface Admin {
    username: string,
    id: string,
    //createdat: Date
}

// here id and createdAt fields are must 
function createEntity<T extends {id: string}>(arg: T) {
    return arg
}

const adm: Admin = {
    username: 'Kale',
    id: '15',
}
createEntity<Admin>(adm) 

//********************************************generic default

interface ApiResponse1<Data = string> {
    status?: 'error' | 'success',
    meta?: MetaData,
    requestId: string,
    data: Data
}
const responseAdm: ApiResponse1 = {
    status: 'error',
    requestId: 'id',
    data: 'here is string response'
}

//********************************************conditional types
// simple check whether a type is an array
type isArray<T> = T extends any[] ? true : false

const first: isArray<string> = false
const second: isArray<string[]> = true

// example
type User1 = {
    username: string
}
type RandomName<T> = T extends User1 ? { value: number } : { value: string }
const third: RandomName<User1> = {
    value: 5
}
const forth: RandomName<string> = {
    value: 'str'
}
const fifth:RandomName<{id: 15, age: number, username: string}> = {
    value: 8
}


//*********************************************** generic in classes

class Order<T>{
   private data: T

   constructor(arg: T){
    this.data = arg
   }
}
