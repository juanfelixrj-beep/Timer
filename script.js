const btn_actions = document.querySelector("#actions");
const btn_reset = document.querySelector("#reset");
const counter = document.querySelector("#counting");

let interval = null;
let counting = false;
let count = 0.00;

function render_count(){
    counter.textContent = count.toString();
}

function make_count(){
    if(!counting){return}
    count+=0.01;
    counter.textContent = count.toFixed(2).toString();
    setTimeout(make_count, 10)
}

btn_actions.addEventListener("click", () => {
    let content = ""
    if (!counting){
        counting = true
        make_count()
        content = '<i class="bi bi-stop-fill"></i> Stop';
    }else{
        counting = false
        content = '<i class="bi bi-play-fill"></i> Start';
    }
    btn_actions.innerHTML = content;
})

btn_reset.addEventListener("click", () => {
    counting = false;
    count = 0.00;
    counter.textContent = count.toFixed(2).toString();
})