const object1 = {
    id:1,
    description:"Apple watch 1",
    price:50000
}
const object2 = {
    id:3,
    description:"Apple watch 2",
    price:50000
}
const object3 = {
    id:3,
    description:"Apple watch 3",
    price:50000
}
const object4 = {
    id:4,
    description:"Apple watch 4",
    price:50000
}

const {id,price,description} = object1;
console.log(id,price,description)




// array


const array = [
    {
        id:1,
    description:"Apple phone 1",
    price:500000

    },
    {
        id:2,
    description:"Apple phone 2",
    price:500000
},
    {
    id:2,
    description:"Apple phone 2",
    price:500000
    }
]


const [firstarray,secondarray] = array;
const descriptions = firstarray.description;
const descriptions2 = secondarray.description;
console.log(descriptions,descriptions2)


const akshay = {
    occupation : "software engineer",
    age : 22
};


const {occupation} = akshay;
console.log(occupation)




