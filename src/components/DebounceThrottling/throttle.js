export const throttle = (fn, limit) => {
    let lastCall = 0
    return function throttled (...args){
        const now = Date.now()
        // console.log(lastCall, "last call")
        // console.log(now, "now call")
        if(now - lastCall >= limit){
            console.log("first")
            lastCall = now
            fn(...args)
        }
    }
}