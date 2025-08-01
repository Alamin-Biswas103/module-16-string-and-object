
let student1 = {
    nam : "Alamin",
    position : 686,
    institute : "IER",
    "ver-sity" : "Dhaka University"
}

for(let property in student1){
    console.log(property, ":" , student1[property])
    // console.log(student1[property])
}

let keys = Object.keys(student1)
console.log(keys)

for(let key of keys){
    console.log(key, ":" , student1[key])
}