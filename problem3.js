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
