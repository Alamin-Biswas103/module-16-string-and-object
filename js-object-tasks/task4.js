let student = {
    name: 'Ariana Grande',
    age: 21,
    city: 'Gaibandha',
    isStudent: true
};

// const length = student.length();-- length does not work for object 

const length = Object.keys(student).length

console.log(length)

let lengthCount = 0;
let keys = Object.keys(student);
for(const key of keys){
    lengthCount = lengthCount + 1;
}
console.log(keys)
console.log(lengthCount)