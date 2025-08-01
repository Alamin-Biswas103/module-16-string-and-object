const student = {
    name: "Hamim Sakep",
    id: 5421,
    physics: {
        subject: "HSC Physics",
        author: "Shahjahan Tapan",
        marks: 30
    }
};

let marks = student["physics"]["marks"];
let marks2 = student.physics.marks
console.log(marks, marks2)