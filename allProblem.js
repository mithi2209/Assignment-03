/** Problem -01 ( Divide the Asset ) */
var area = 800;
//write your code here
    var dividedAsset = area / 2;
    console.log("Divided Assets:", dividedAsset);


/** Problem -02 ( Cycle or Laptop ) */
var money = 10000;
//write your code here
    if(money >= 25000){
        console.log("Laptop");
    }
    else 
        if(money >= 10000){
            console.log("Cycle");
        }

    else{
        console.log("Chocolate");
    }


/** Problem -03 ( Medicine Planner ) */
var lastDay = 11;
//write your code here
    for ( var medDay = 1; medDay <= lastDay ; medDay++){
        if(medDay % 3 === 0){
            console.log(`${medDay} - medicine`);
        }

        else{
            console.log(`${medDay} - rest`);
        }
}


/** Problem 04 - (Delete / Store) */
var fileName = "pdfData.jpg";
//write your code here

    if (fileName[0] === "#"  || 
        fileName.includes(".pdf") || 
        fileName.includes(".docx") ){

        console.log("Store");
    }

    else{
        console.log("Delete");
 
   }


/** Problem 05 - ( PH Email Generator )  */
var student = {
    name: "jhankar",
    roll: 1014,
    department: "cse"
};
//write your code here

    var emailName   = student.name ;
    var emailNum    = student.roll ;
    var department  = student.department ;

    var phEmail = emailName.concat(emailNum).concat(".").concat(department).concat("@ph.ac.bd");

    console.log("Email:" , phEmail);



/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write your code here
    var salary = startingSalary;

    for ( var i = 1 ; i <= experience ; i++){

       salary = salary + (salary*0.05 ) ;
    }

    console.log("Present Salary:" , salary.toFixed(2));
