function Palindroma(str) {
    str = str.replace(/\W/g, "").toLowerCase()

    let reversed = str.split("").reverse().join("")
    

    if (str == reversed) {
        return true
        
    } else { 
        return false
        
    }
    
}

console.log(Palindroma("I topi non avevano nipoti"));
console.log(Palindroma("ciao a tutti"));

 