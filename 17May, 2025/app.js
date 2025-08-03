// asynchronous javascript
// web api  settimeout, fetch, DOM
// promises state, pending, fulfilled, rejected
// asynch await Advance version of callback hell or promices
// API application programming interface


// setTimeout(() => {
//     console.log('Hello World 9');

// }, 1000)
// console.log('Output from set time out 12');

// const response = fetch('https://jsonplaceholder.typicode.com/users')
//     .then((response) => response.json())
//     .then((response) => console.log(response))
//     .finally(() => console.log('This is finally callback 17')
//     )

// setTimeout(() => {
//     console.log('Console from set time out 21');

// }, 0)

// console.log('Console after fetch 25');

// // How to make promises
// const myPromise = new Promise((resolve, reject) => {
//     const iserror = false
//     setTimeout(() => {
//         if (!iserror) {
//             resolve('This promise is resolved 32')

//         }
//         else {
//             reject('this promise is rejected 36')

//         }

//     })
// }, 0)

// myPromise.then((response) => {
//     console.log(response)

// }).catch((error) => console.log(error)
// )
// Promise.resolve('Direct resolve promise')

// const myPro = new Promise((resolve, reject) => {
//     let success = true
//     if (success) {
//         resolve('operation was ssuccessful')
//     }
//     else {
//         reject('Something went wrong')
//     }
// })

// myPro.then(result => console.log('Resolved', result)
// )
//     .catch(error => console.error('Rejected', error))



// 17May 2025 Class
// For Tommarrow
// Callback hell
// Event Loop

function onMachine(cb) {
    setTimeout(() => {
        console.log('Machine is ON')
        cb(takeWater)

    }, 2000
    )
}

function clothes(cb) {
    setTimeout(() => {
        console.log('putting clothes')
        cb(washingClothes)
    }, 3000
    )
}

function takeWater(cb) {
    setTimeout(() => {
        console.log('Machine taking water')
        cb(drain)

    }, 4000
    )
}
function washingClothes(cb) {
    setTimeout(() => {
        console.log('Clothes is washing')
        cb(dry)
    }, 5000
    )
}

function drain(cb) {
    setTimeout(() => {
        console.log('Draining clothes');
        cb(dry)



    }, 6000)
}

function dry() {
    setTimeout(() => {
        console.log('Clothes is drying')

    }, 6000)
}


// onMachine(clothes)
// clothes()
// takeWater()
// washingClothes()
// drain()
// dry()


// Converted to Promise 
function machineOn()
 {
    return new Promise((resolve, reject) => {
        if (true) {
            setTimeout(() => resolve('Machine is ON'), 1000)
        }
        else{
            reject('Something went wrong')
        }
    })
}


machineOn()
    .then((response) => {
        console.log(response)
        return new Promise((resolve, reject) => {
            setTimeout(() => resolve('putting Clothes...'), 2000)
        })
    })
    .then((response)=>{
        console.log(response);
        return new Promise((resolve, reject) => {
            setTimeout(()=> resolve('Taking water...'),2000)
        })
        
    })
    .then((response)=>{
        console.log(response);
        return new Promise((resolve, reject) => {
            setTimeout(()=> resolve('Washing Clothes...'),2000)
        })
        
    })
    .then((response)=>{
        console.log(response);
        return new Promise((resolve, reject) => {
            setTimeout(()=> resolve('Water daining...'),2000)
        })
        
    })
    .then((response)=>{
        console.log(response);
        return new Promise((resolve, reject) => {
            setTimeout(()=>resolve('Clothes is drying...'), 2000)
        })
        
    })
    .then((response)=>{
        console.log(response);
        return new Promise((resolve, reject) => {
            setTimeout(()=> resolve('Finished...'))
        })
        
    })
    .then((response)=>{
        console.log(response);
        
    })




    // function dely(message,time){
//     return new Promise((resolve, reject) => {
//         setTimeout(()=>resolve(message),time)
//     })
// }
    








