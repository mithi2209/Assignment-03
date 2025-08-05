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
