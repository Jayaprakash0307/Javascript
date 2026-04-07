//extract values from arrays and objects ,then assign them to variables in a convenient way
//  [] = to perform array destructing
 /*let colors = ["red","blue","orange"];
 [colors[0],colors[2]] = [colors[2],colors[0]];
 console.log(colors);
 const [firstcolor,secondcolor,thirdcolor]= colors;
 console.log(firstcolor);
 console.log(secondcolor);
 console.log(thirdcolor);*/
 const person1 = {
    firstname : "kola",
    lastname : "jaya prakash",
    age : 21,
 };
 const person2 = {
    firstname : "kasturi",
    lastname : "chandana",
    age : 24,
 };
 const {firstname, lastname, age} = person1;
 console.log(firstname);
 console.log(lastname);
 console.log(age);