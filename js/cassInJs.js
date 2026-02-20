
// const section = document.getElementsByTagName("section");

// console.log(section)

const sections = document.querySelectorAll("section");

// for(const section of sections ) {
//     console.log(section)
//     section.style.backgroundColor = "green";
//     section.style.border = "15px  solid yellow";
//     section.style.marginBottom = "10px";
//     section.style.borderRadius = "10px" ;
//     section.style.padding = '10px'
// }


for (const section of sections) {
    section.classList.add("section-card")
}