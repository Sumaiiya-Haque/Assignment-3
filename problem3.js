/** Problem -03 ( Medicine Planner ) */
var lastDay = 11;
//write your code here
for(var date = 1; date <= lastDay; date++){
    if(date % 3 === 0){
        console.log(`${date} - medicine`);
    }
    else{
        console.log(`${date} - rest`);
    }
};
