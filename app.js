
// Question no 1

function clicker(e) {
    alert("Button clicked!")
}








// Question no 2



function purchasePhone() {
    alert("Thanks for purchasing a phone from us")
}






// Question no 3

function removeStd(e) {
    e.parentElement.parentElement.remove();
}





// <!-- Question no 4 -->

function changeimg(e) {
    e.src = "img/m3.jpeg";
}

function primg(r) {
    r.src = "img/download.jpeg";
}


// <!-- Question no 5 -->

function increaseNum() {
    let inc = document.getElementById("counter").innerHTML;
    inc++;
    document.getElementById("counter").innerText = inc
}
function decreaseNum() {
    let dce = document.getElementById("counter").innerText;
    dce--;
    document.getElementById("counter").innerText = dce
}