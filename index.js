console.log("Hello, World!");
let row=5;
let column=5;
for(let i=1;i<=row;i++){
       let container=document.getElementById("main-layout");
   let rowofboxes=document.createElement("div");
   rowofboxes.className="row";
    for(let j=1;j<=column;j++){
        let box=document.createElement("div");
        box.className="rectangle";
     
        rowofboxes.appendChild(box);
        box.innerText=i+","+j;
         
    }
     container.appendChild(rowofboxes);

}