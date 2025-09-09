## 1️.Difference between `var`, `let`, and `const`

- **`var`**  
  - Old way to declare variables.  
  - Function-scoped (can be accessed outside blocks).  
  - Can be **redeclared** and **updated**.

- **`let`**  
  - Block-scoped (safer than `var`).  
  - Can be **updated** but **cannot be redeclared** in the same scope.

- **`const`**  
  - Block-scoped.  
  - Cannot be **redeclared** or **updated** (constant value).  
  - Great for values that shouldn’t change.

```javascript
var x = 10;
let y = 20;
const z = 30;
```
----------------------------------------


## 2.What is the difference between map(), forEach(), and filter()?


->**`forEach()`**>>>Loops through an array.
-Does not return anything (just executes a function for each element).

->**`map()`**>>>Loops through an array.
-Returns a new array with modified values.

->**`filter()`**>>>Loops through an array.
Returns a new array with only elements that match a condition.

```javascript
let numbers = [1, 2, 3, 4];

numbers.forEach(n => console.log(n));       
let doubled = numbers.map(n => n * 2);    
let evens = numbers.filter(n => n % 2 === 0);
```

----------------------------------------


## 3.What are arrow functions in ES6?

**Arrow Functions** in ES6->
 - Shorter and cleaner way to write functions.
 - Uses => instead of function.
 - Automatically keeps the value of this from its surrounding context.


```javascript
// Regular function
function add(a, b) {
  return a + b;
}

// Arrow function
const add = (a, b) => a + b;
```


----------------------------------------


## 4.How does destructuring assignment work in ES6?

**Destructuring** Assignment
- Allows you to unpack values from arrays or objects into variables.
- Makes code shorter and easier to read.

```javascript
// Array destructuring
let numbers = [1, 2, 3];
let [a, b] = numbers;  
// a = 1, b = 2

// Object destructuring
let person = {name: "Alice", age: 25};
let {name, age} = person;  
// name = "Alice", age = 25
```


----------------------------------------


## 5.Explain template literals in ES6. How are they different from string concatenation?
**Template Literals** in ES6
- Use backticks ` instead of quotes.
- Allows variable interpolation with ${}.
- Supports multi-line strings without extra symbols.
- Cleaner and easier than old string concatenation.

```javascript
let name = "Bob";

// Using template literal
let greeting = `Hello ${name}, welcome!`;
console.log(greeting); 
// Output: Hello Bob, welcome!
// Multi-line example
let multiLine = `This is line 1
This is line 2`;
```