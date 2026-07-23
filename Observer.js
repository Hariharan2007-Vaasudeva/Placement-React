let observers = [];

function attach(observer){
    observers.push(observer)
}

function detach(observer){
    let newObservers = []
    for(let i of observers){
        if(i != observer) {
            newObservers.push(i)
        }
    }
    observers = newObservers
}

function notify(){
    for(let i of observers){
        console.log(i + "")
    }
}

attach("I am")
attach("Vaasudevan")
notify("Msg 1")
attach("In")
attach("Mathura")
notify("Msg 2")