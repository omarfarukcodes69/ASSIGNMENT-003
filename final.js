/** Problem -01 ( Divide the Asset ) */
var area = 2060;
//write your code here
var eachArea = area / 2;
console.log(eachArea);

/** Problem -02 ( Cycle or Laptop ) */
var money = 10000;
//write your code here
if(25000 <= money){
    console.log("Laptop");
}else if(10000 <= money){
    console.log("Cycle");
}else{
    console.log("Chocolate ");
}

/** Problem -03 ( Medicine Planner ) */
var lastDay = 11;
//write your code here
for (var r = 1; r <= lastDay; r++) {
    if (r % 3 === 0) {
        console.log(r,"- medicine");
    } else {
         console.log(r,"- rest");
    }
}

/** Problem 04 - (Delete / Store) */
var fileName= "pdfData.jpg";
//write your code here
if(fileName.startsWith("#") || fileName.endsWith(".pdf") || fileName.endsWith(".docx")){
    console.log("Store");
} else{
   console.log("Delete");
}

/** Problem 05 - ( PH Email Generator )  */
var student= { name: "jhankar" , roll: 1014 ,department: "cse" };
//write your code here
var email = student.name + student.roll + "." + student.department + "@ph.ac.bd";
console.log(email);

/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write your code here
for (let year = 1; year <= experience; year++) {
    var currentSalary = startingSalary + (startingSalary * 5 / 100);
    startingSalary = currentSalary;
}
console.log(currentSalary.toFixed(2));