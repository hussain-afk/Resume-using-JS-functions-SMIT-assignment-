// var img = document.createElement("img")
// var display = 0
// function newimg(){
//     if(display==0)
//         {
//         img.src = "./image/meri pic.jpg"
//         document.querySelector(".profile2").appendChild(img)
//         display=1
//     }
//     else{
//         document.querySelector(".profile2").removeChild(img)
//         display=0
//     }
// }


var imgSection = document.querySelector(".profile2")
var img = true

function showimg(){
   if(img){
       imgSection.style.display= "none"
       img=false
   }
   else{
    imgSection.style.display = "block"
    img = true
    // display = 0
   }
}





var detailSection = document.querySelector(".details")
var show = true
function showDetails(){
    if(show){
        detailSection.style.display = "none"
        show = false
    }
    else{
        detailSection.style.display = "block"
        show = true
        // display = 0
    }
}

var formSection = document.querySelector(".form")
var display = true

function showForm(){
   if(display){
       formSection.style.display= "none"
       display=false
   }
   else{
    formSection.style.display = "block"
    display = true
    // display = 0
   }
}



function checker(){
    var name = document.getElementById("name").value
    var email = document.getElementById("email").value
    var number = document.getElementById("number").value
    var age = document.getElementById("age").value
    if(name == ""){
      alert("Enter Your Name")
    }
    else if(email == ""){
      alert("Enter Your Email")
    }
    else if (!email.includes("@")) {
      alert("Please enter a valid email address")
    } 
    else if(number == ""){
      alert("Enter Your Number")
    }
    else if(age == ""){
      alert("Enter Your Age")
    }
    else{
      alert("Thank You for your Submisson We will contact you soon on " + email)
    }
}
