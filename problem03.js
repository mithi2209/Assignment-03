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

