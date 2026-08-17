//Q1

let fruits=['Apple','Orange','WaterMelon','Grape','peach'];

let fruitImages = ["images/Apple.jpg","images/Orange.jpg","images/Watermeloen.jpg","images/Grapes.jpg","images/Peach.jpg"];

let fruitsList = document.getElementById("fruitsList");

for (let i = 0; i < fruits.length; i++) {

    let fruitItem = document.createElement("li");

    let fruitImage = document.createElement("img");

    fruitImage.src=fruitImages[i];

    fruitImage.alt=fruits[i]

    fruitItem.appendChild(fruitImage);

    fruitsList.appendChild(fruitItem)
}


//Q2

function findNumber(arr, number) {

    for (let i = 0; i < arr.length; i++) {

        if (arr[i] === number) {

            return i;
        }
    }

    return -1;
}


let numbers = [10, 20, 30, 40, 50];

console.log(findNumber(numbers, 30));

console.log(findNumber(numbers, 70));
