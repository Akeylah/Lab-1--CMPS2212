//Exercise 1:
function calculateArea(length, width) {
    return length * width;
}

console.log(calculateArea(5, 10)); 
console.log(calculateArea(7, 3)); 
console.log(calculateArea(4, 4)); 


//Exercise 2:
const calculatePerimeter= function(length, width){
    return  (2 * length + 2 * width);
}

console.log(calculatePerimeter(5, 10)); // Expected: 30
console.log(calculatePerimeter(7, 3)); // Expected: 20
console.log(calculatePerimeter(4, 4)); // Expected: 16