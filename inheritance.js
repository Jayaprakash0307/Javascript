class Animal{
    alive = true;
    eat(){
        console.log(`This ${this.name} is eating`);
    }
    sleep(){
        console.log(`This ${this.name}is sleeping`);
    }
}
class rabbit extends Animal{
   name = "rabbit";
}
const Rabbit = new rabbit();
 Rabbit.eat();
 Rabbit.sleep();