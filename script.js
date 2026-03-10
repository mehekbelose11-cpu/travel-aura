var images=[
"https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
"https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
"https://images.unsplash.com/photo-1506744038136-46273834b3fb"
];

var i=0;

function slider(){

var slide=document.getElementById("slide");

if(slide){

slide.src=images[i];

i++;

if(i==images.length)
{
i=0;
}

}

}

setInterval(slider,3000);


function filterDest(category){

var cards=document.querySelectorAll(".card");

cards.forEach(function(card){

if(category=="all" || card.classList.contains(category))
{
card.style.display="block";
}
else
{
card.style.display="none";
}

});

}


function book(){

alert("Booking request sent successfully!");

}


function validateForm(){

var name=document.getElementById("name").value;

if(name==""){
alert("Name cannot be empty");
return false;
}

alert("Message Sent Successfully");
return true;

}


function planTrip(){

var days=document.getElementById("days").value;

document.getElementById("result").innerHTML=
"Suggested itinerary for "+days+" solo trip generated.";

}