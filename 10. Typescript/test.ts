// let data: number = 10

// console.log(data)

// data = "vijay"

// console.log(data)

// let data: number = 10
// let userName:string = "vijay"
// let check:boolean = true

// let arr:number[] = [1, 2, 3, 4]

// let strs: string[] = ["vijay", "anand"]

// let datas: any[] = [1, "vijay", true]

// type User = {
//   name: string;
//   age: number;
//   address: {
//     // address1: string;
//     // address2: string;
//     // address3: string;
//     // address4: string;
//     // address5: string;
//     // address6: string;
//     [key: string]: string;
//     // zipCode: number;
//   }
// }

// let user: User = {
//   name: "vijay",
//   age: 44,
//   address: {
//     address1: "abc",
//     address2: "xyz",
//     zipCode: "123456"
//   }
// }

// console.log(user.place)


// function sum(a: number, b: number): void{
//   return
//   // return a + b
//   // return {
//   //   ans: a + b
//   // }
// }

// const ans = sum(1, 2)

// function getNumber(val: number): number {
//   return val
// }

// function getString(val: string): string {
//   return val
// }

// function getBoolean(val: boolean): boolean {
//   return val
// }

// function getValue<W>(val: W): W{
//   return val
// }


// const num = getValue<number>(100)

// const str = getValue<string>("vijay")

// const boo = getValue<boolean>(true)

function getFirstDataFromArray<T>(arr: T[]): T | undefined {
  return arr[0]
}

// const first = getFirstDataFromArray<number>([100, 300, 500, 600])


const first1 = getFirstDataFromArray<number>()
