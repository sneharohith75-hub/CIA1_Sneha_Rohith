const jsonText = '{"name":"Sneha","age":21,"department":"Information Technology"}';

const student = JSON.parse(jsonText);

console.log(student);
console.log(`Name: ${student.name}`);
