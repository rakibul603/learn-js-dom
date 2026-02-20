// console.log('append child')

const mainContainer = document.getElementById("main-container");
// console.log(mainContainer)

const placesSection = document.createElement("section");

// created tags

const h1 = document.createElement("h1");

h1.innerText = "Places I want to visit";

placesSection.appendChild(h1)

const ul = document.createElement('ul');

const li1 = document.createElement ('li');

li1.innerText = "Bandorbon";


ul.appendChild(li1);

placesSection.appendChild(ul)



const li2 = document.createElement('li');
li2.innerText = "soundorbon";

ul.appendChild(li2);


mainContainer.appendChild(placesSection);



// easier to create html 

const books = document.createElement('section');


books.innerHTML = `
    <h1>Books I need to read </h1>
    <ul>
        <li>Bangla</li>
        <li>English</li>
    </ul>
`


mainContainer.appendChild(books)