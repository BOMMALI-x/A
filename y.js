const inc = document.getElementById("inc");
const re = document.getElementById("re");
const dec = document.getElementById("dec");
const cout = document.getElementById("x");
let count = 0;


inc.onclick = function(){
    count++;
    cout.textContent = count;
}
re.onclick = function(){
    count = 0;
    cout.textContent = count;
}
dec.onclick = function(){
    count--;
    cout.textContent = count;
}
 