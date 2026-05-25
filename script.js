const listBox = document.querySelector(".list-box");
const navLists = document.querySelector(".nav-lists");


listBox.setAttribute("tabindex", "0");

listBox.addEventListener("focus", () => {
    navLists.classList.add("active");
});

listBox.addEventListener("blur", () => {
    navLists.classList.remove("active");
});



// // Function to show the modal
// function openModal() {
//   document.getElementById("fraudModal").style.display = "flex";
// }

// // Function to hide the modal
// function closeModal() {
//   document.getElementById("fraudModal").style.display = "none";
// }

// // Show the modal every time the page loads/refreshes
// window.addEventListener("DOMContentLoaded", () => {
//   openModal();
// });

// // Close the modal if the user clicks outside the white box
// window.addEventListener("click", (event) => {
//   const modal = document.getElementById("fraudModal");
//   if (event.target === modal) {
//     closeModal();
//   }
// });


// let ques = document.querySelectorAll(".ques");
// let ans  = document.querySelectorAll(".ans");

// for (let i = 0; i < ques.length; i++) {
//     ques[i].addEventListener("click", function () {
//         let icon = ques[i].querySelector("i"); 

//         if (ans[i].style.display === "none" ) {
//             ans[i].style.display = "flex";
//             ques[i].style.color = "#ff4201";
//             icon.classList.add("fa-minus");
//             icon.classList.remove("fa-plus");

//         } else {
//             ans[i].style.display = "none";
//             ques[i].style.color = "black";
//             icon.classList.add("fa-plus");
//             icon.classList.remove("fa-minus");
//         }
//     });
// }


let ques = document.querySelectorAll(".ques");
let ans  = document.querySelectorAll(".ans");

for (let i = 0; i < ques.length; i++) {
    ques[i].addEventListener("click", function () {
        let icon = ques[i].querySelector("i");

        if (!ans[i].classList.contains("open")) {
            ans[i].classList.add("open");  
            icon.classList.remove("fa-plus");
            icon.classList.add("fa-minus");
        } else {
            ans[i].classList.remove("open");
            icon.classList.remove("fa-minus");
            icon.classList.add("fa-plus");
        }
    });
}





