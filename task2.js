// Form Validation

document.getElementById("contactForm").addEventListener("submit", function(e){

    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let msg = document.getElementById("formMessage");

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(name === "" || email === ""){
        msg.innerHTML = "All fields are required";
        msg.style.color = "red";
        return;
    }

    if(!emailPattern.test(email)){
        msg.innerHTML = "Enter a valid email";
        msg.style.color = "red";
        return;
    }

    msg.innerHTML = "Form Submitted Successfully";
    msg.style.color = "green";

});


// Dynamic To-Do List

function addTask(){

    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if(task === ""){
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        ${task}
        <button class="remove-btn" onclick="this.parentElement.remove()">
            Remove
        </button>
    `;

    document.getElementById("taskList").appendChild(li);

    input.value = "";

}


