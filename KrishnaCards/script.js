// var h = document.querySelector("h1");
// h.innerHTML = "GoodBye";

// var main = document.getElementById("main");
// main.innerHTML = "GoodBye";

// var main = document.getElementById("main");
// main.innerHTML = "<h1>GoodBye</h1>";

let main = document.getElementById("main");
let arr = ["https://i.pinimg.com/736x/3d/9b/b4/3d9bb4459bf80d2bad0e0410a6ecb7f1.jpg",
"https://i.pinimg.com/736x/0a/76/17/0a7617907794c86edae3da047e27a113.jpg",
"https://i.pinimg.com/736x/71/3d/e3/713de3241cf91cd217c90380b1f7b7bd.jpg",
"https://i.pinimg.com/736x/89/52/34/895234a63caa1e1ac61df2459fae0a9b.jpg",
"https://i.pinimg.com/736x/26/9d/e1/269de16301031bbae61435e937cd71d4.jpg"];
 let s = "";
 for(let i = 1; i <= 102; i++){
     let r = Math.floor(Math.random()*arr.length)
    s += `<div class="card"><img src = ${arr[r]}></div>`;
} 
main.innerHTML = s;


