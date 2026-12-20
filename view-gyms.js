
let image,place,names,types,price;
const gym = JSON.parse(localStorage.getItem("selectedGym"));
names=gym.names;
image1=gym.image1;
place=gym.place;
types=gym.types;
price=gym.price;



let lblbox=document.getElementById("lblbox");
lblbox.innerHTML=`<a href="find-gym.html" id="backlink">&larr; Back to Find Gyms</a>
            <label id="lblHome">${names}</label>
            <label id="lblcom">${place}</label>`;


let gallery=document.getElementById("gallery");
gallery.innerHTML=` <img id="mainphoto" src=${image}>
            <div id="thumbs">
                <img src="https://picsum.photos/seed/gym2/600/300" alt="Photo 1">
                <img src="https://picsum.photos/seed/gym3/600/300" alt="Photo 2">
                <img src="https://picsum.photos/seed/gym4/600/300" alt="Photo 3">
            </div>`;
let aboutbox=document.getElementById("aboutbox");
aboutbox.innerHTML=`<h2>About this gym</h2>
            <p id="desc">A modern, well-equipped gym with friendly trainers, clean facilities and a motivating community atmosphere.</p>

            <div class="row">
                <span class="key">Monthly fee</span>
                <span class="val">${price} taka</span>
            </div>
            <div class="row">
                <span class="key">Opening hours</span>
                <span class="val">6:00 AM – 10:00 PM</span>
            </div>
            <div class="row">
                <span class="key">Address</span>
                <span class="val">${place}, Dhaka</span>
            </div>
            <div class="row">
                <span class="key">Facilities</span>
                <span class="val">${types}</span>
            </div>
            <div class="row">
                <span class="key">Trainers</span>
                <span class="val">08</span>
            </div>`;