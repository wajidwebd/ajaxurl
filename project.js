let formtag = document.getElementById("formtag");
let inputtag = document.getElementById("myname");
let myageinputtag = document.getElementById("myage");

let datadisplay = document.getElementById("datadisplay");
formtag.addEventListener("submit",function crud(e) {
    e.preventDefault();
    let newdivcreate = document.createElement("div");
    console.log(newdivcreate);
    datadisplay.appendChild(newdivcreate);

    let inputtagcreate = document.createElement("input");
    inputtagcreate.value = inputtag.value;
    inputtagcreate.setAttribute("readonly","readonly")
    newdivcreate.appendChild(inputtagcreate)


    let againinputtagcreate = document.createElement("input");
    againinputtagcreate.value = myageinputtag.value;
    againinputtagcreate.setAttribute("readonly","readonly")
    newdivcreate.appendChild(againinputtagcreate)


    let editbutton = document.createElement("button");
    editbutton.innerText = 'Edit'
    newdivcreate.appendChild(editbutton);

    editbutton.addEventListener("click",function editfunction() {
          inputtagcreate.removeAttribute("readonly","readonly")
      againinputtagcreate.removeAttribute("readonly","readonly")

    })


    let savebutton = document.createElement("button");
    savebutton.innerText = 'Save'
    newdivcreate.appendChild(savebutton);

    savebutton.addEventListener("click",function savefunction() {
          inputtagcreate.setAttribute("readonly","readonly")
      againinputtagcreate.setAttribute("readonly","readonly")

    })


    let deletebutton = document.createElement("button");
    deletebutton.innerText = 'Delete'
    newdivcreate.appendChild(deletebutton);

    deletebutton.addEventListener("click",function deletefunction() {
        //   newdivcreate.style.display = "none"
        newdivcreate.classList.add("display");
    })

})