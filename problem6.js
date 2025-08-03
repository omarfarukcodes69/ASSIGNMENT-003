/** Problem 06 :  (Current Salary )  */
var experience = 40;
var startingSalary = 30000;
//write your code here
for (let year = 1; year <= experience; year++) {
    var currentSalary = startingSalary + (startingSalary * 5 / 100);
    startingSalary = currentSalary;
}
console.log(currentSalary.toFixed(2));