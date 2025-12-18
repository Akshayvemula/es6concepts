//map

const employee = [
    {
    age : 22,
    name : "Akshay",
    role : "Fullstack"
},
{
    age : 30,
    name : "Adarsh",
    role : "Frontend"
},
{
    age : 22,
    name : "Anjana",
    role : "Frontend"
},
{
    age : 40,
    name : "Usha",
    role : "Backend"
},
]

const getAllNames = employee.map((singleEmployee,index )=>(
    singleEmployee.name
));

console.log(getAllNames);


const getAllRoles = employee.map((singleRole,index )=>(
    singleRole.role
));
console.log(getAllRoles);



// filter

const getAllFrontend = employee.filter((singleEmployee,index)=>(
    singleEmployee.role === "Frontend"
));
console.log(getAllFrontend);






