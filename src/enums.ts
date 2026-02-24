// Enums are one of the few features TypeScript has which is not a type-level extension of JavaScript.
// Enums allow a developer to define a set of named constants. Using enums can make it easier to document intent, 
// or create a set of distinct cases. TypeScript provides both numeric and string-based enums

enum Color {
    RED = 'red',
    GREEN = 'green',
    BLUE = 5,
    BLACK
}

const myColors = {
    RED: 'red',
    GREEN: 'green',
    BLUE: 5
} as const
// error cause we used 'as const' and we cant change this object
//myColors.BLUE = 'blue'

function setColor(color: Color) {
    //...
}
setColor(Color.GREEN)

//*********************const enum

const enum Color2 {
    RED = 'red',
    GREEN = 'green',
    BLUE = 5,
    BLACK
}

function setColor2(color: Color2) {
    //...
}
setColor2(Color2.BLACK)

//**********************how to replace enum by normal objects
const Colors = {
    RED: 'red',
    GREEN: 'green',
    BLUE: 5
} as const
type AllColors = typeof Colors[keyof typeof Colors]

// or
type ValueOf<T> = T[keyof T]
type AllColors1 = ValueOf<typeof Color>

//**************************************below works only for numeric values
enum Color3 {
    RED = 'red',
    GREEN = 'green',
    BLUE = 5,
    BLACK
}
console.log(Color3[2])

//******************************************
enum Enum1 {
    RED = 'red'
}

enum Enum2 {
    RED = 'red'
}

function user(user: Enum1) {

}

user(Enum1.RED)
// below we get an error
//user(Enum2.RED)