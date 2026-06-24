/*
 * This keywork in a regular function: "this" refers to the object that the value of a regular function is accessed on
 */

function getThis() {
  return this;
}

const obj1 = { name: "Object 1" };
const obj2 = { name: "Object 2" };
const obj3 = { name: "Object 3" };

/* 
  adding a property to an object:
  adding a property using the dot notation because we already know the value of the property 
*/

obj1.getThis = getThis;
obj2.getThis = getThis;

/* if the property name was stored in a variable or it has special characters, the we use the bracket notation */

const funcDefinition = "getThis";

obj3[funcDefinition] = getThis;

console.log("OBJ 1: ", obj1.getThis());
console.log("OBJ 2: ", obj2.getThis());
console.log("OBJ 3: ", obj3.getThis());

/*
 * The value of this is not the object that has the function as an own property but the object that is used to call the function like above. The below method proves this
 */

const obj4 = {
  __proto__: obj1,
  name: "obj4",
};

console.log(obj4.getThis()); // { name: 'obj4' }
