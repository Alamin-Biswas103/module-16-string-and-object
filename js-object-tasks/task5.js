let myObject = {

    name: 'John Doe',
    age: 25,
    city: 'Example City',
    isStudent: true

};

let keys = Object.keys(myObject);

for(let key of keys){
    let type = typeof myObject[key];
    // console.log(type)
    console.log("key :", key, "| type: ", type )
}
// console.log(keys)
