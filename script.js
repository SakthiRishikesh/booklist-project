// var popupbox=document.querySelector(".popup-box");
// var addbtn=document.querySelector(".add-book");
// var popupo=document.querySelector(".popupo");


// addbtn.addEventListener("click",function(){
//     popupbox.style.display="block";
//      popupo.style.display="block";
// });

// var closebtn=document.getElementById("cancel-btn");
// closebtn.addEventListener("click",function(event){
//     event.preventDefault()
//     popupbox.style.display="none";
//      popupo.style.display="none";
// })


// var container=document.querySelector(" .container");
// var addbook=document.getElementById(".add-book-btn");
// var booktitleip=document.getElementById(".book-title-input");
// var booktitleat=document.getElementById(".book-author-input");
// var bookdescrip=document.getElementById(".book-description-input");

// addbook.addEventListener("click",function(event)
// {
//     event.preventDefault()
//     var div=document.createElement("div")
//     div.setAttribute("class","book-container")
//    div.innerHTML = `
// <h2>${booktitleip.value}</h2>
// <h5>${booktitleat.value}</h5>
// <p>${bookdescrip.value}</p>
// <button onclick="deletebook(event)">Delete</button>`;
//     container.append(div)
// })


// function deletebook(event)
// {
//     event.target.parentElement.remove()
// }

var popupbox=document.querySelector(".popup-box");
var addbtn=document.querySelector(".add-book");
var popupo=document.querySelector(".popupo");

addbtn.addEventListener("click",function(){
    popupbox.style.display="block";
    popupo.style.display="block";
});

var closebtn=document.getElementById("cancel-btn");

closebtn.addEventListener("click",function(event){
    event.preventDefault();
    popupbox.style.display="none";
    popupo.style.display="none";
});

var container=document.querySelector(".container");
var addbook=document.getElementById("add-book-btn");
var booktitleip=document.getElementById("book-title-input");
var booktitleat=document.getElementById("book-author-input");
var bookdescrip=document.getElementById("book-description-input");

addbook.addEventListener("click",function(event){

    event.preventDefault();

    var div=document.createElement("div");
    div.setAttribute("class","book-container");

    div.innerHTML=`
        <h2>${booktitleip.value}</h2>
        <h5>${booktitleat.value}</h5>
        <p>${bookdescrip.value}</p>
        <button onclick="deletebook(event)">Delete</button>
    `;

    container.append(div);
});

function deletebook(event)
{
    event.target.parentElement.remove();
}