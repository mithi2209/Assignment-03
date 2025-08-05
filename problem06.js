/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write your code here
    var salary = startingSalary;

    for ( var i = 1 ; i <= experience ; i++){

       salary = salary + (salary*0.05 ) ;
    }

    console.log("Present Salary:" , salary.toFixed(2));


