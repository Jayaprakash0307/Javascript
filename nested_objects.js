//nested_objects = objects inside of other object.allows you to represent more complex data structures child object is encolsed by a parent object
//      person{address{},hobbies{}}
const person ={
    fullname : "Kola Jaya Prakash",
    age : 21,
    isStudent : true,
    hobbies :["cooking","gym","learning"],
    address :{
        street : "tolgate",
        city : "kodur",
        country :"India",
    }
}
console.log(person.fullname);
console.log(person.age);
console.log(person.isStudent);
console.log(person.hobbies);
console.log(person.address.street);