// 1

// async function waitForHello() {
//     const p =  new Promise((resolve)=> {
//         setTimeout(()=>{
//             resolve("hello")    
//         },500)
//     })
//      let result = await p
//         console.log(result);
// }

// waitForHello()

// 2

// async function doubleAsync(n) {
//     const p = new Promise((resolve)=> {
//         setTimeout(()=> {
//             resolve(n * 2)
//         },600)
//     })
//     return p
    
// }

// async function run() {
//     const result = await doubleAsync(5)
//     console.log("Result is:", result);
    
// }
// run()

// 3

// async function fetchUser() {
//     return new Promise((resolve)=>{
//         setTimeout(()=>{
//             resolve({ id: 1, name: "Dana"})
//         },1000)
//     }) 
    
// } 

// async function a(){
//     const user = await fetchUser()
//     console.log(`user name: ${user.name}`); 
// }

// a()

// 4

// async function validateAge(age) {
//     return new Promise((res, rej)=> {
//         if (age >= 18) {
//             res("good")
//         } else {
//             rej("too young")
//         }
//     })
// } 

// async function a() {
//     try{
//     await validateAge(16);
//     } catch(err){
//         console.log(err);
//     }
// }
// a()


// 5

// function getNumber(){
//     return new Promise((res,rej)=>{
//         setTimeout(()=>{
//             res(3)
//         },400)
//     })
// }

// function square(n){
//     return new Promise((res)=>{
//         setTimeout(()=>{
//             res(n*n)
//         })
//     })
// }

// async function a(){
//     const result = await getNumber()
//     const finel = await square(result)
//     console.log(finel);
    
// }
// a()

// 6

// function delay(ms){
//     return new Promise((res)=>{
//         setTimeout(()=>{
//             res("hi")
//         },ms)
//     })
// }

// async function a(){
//     for (let i = 1; i<4;i++){
//         await delay(500)
//         console.log(i);
        
//     }
// }
// a()

// 7

