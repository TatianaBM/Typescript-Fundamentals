// ****************************************any
// any turns off the type check. we rarely use it
// use case 1: migration of the project from js to ts
// use case 2:or sometimes locally when we need to solve a particular problem we set any type, 
// and later on we can write types
// use case 3: if type does not matetr, but normally it is very rare. Example below, 
// we do not care about the type here as all the function does is console.log
function print(value: any): void {
    console.log(value)
}

// ****************************************unknown
// it tells cpmpiler that the value ca be anything, and before the operation type check must be performed
// use case 1: when we cant use any, betetr to use unknown 
//-------------e.g errors in catch
//-------------e.g api response, when we do not know the type of the response
//-------------e.g JSON.parse

// ****************************************never
// unreal situation
// e.g. infinite loop
function runWorker(): never {
    while(true) {
        // do something
    }
}
// use case 1: exhaustiveness check
type UserRole = 'admin' | 'user'  | 'moderator'
// in the example below ts inform us about mistake
function login(role: UserRole): boolean {
    switch(role) {
        case 'admin':
            return true;
        case 'user':
            return true
        // we forgot to process 'moderator'
        
        default: {
            //const unreachable: never = role   // role = 'moderator'
            throw new Error('wrong user role')
        }
    }
}

// use case 2: custom utility type
type OnlyNumbers<T> = T extends number | bigint ? T : never
type Mixed = string | number | boolean | bigint | 42
type Numbers = OnlyNumbers<Mixed>
