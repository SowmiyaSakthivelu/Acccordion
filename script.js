addEventListener("DOMContentLoaded", function () {
    let accordion = document.querySelectorAll(".accordion-button");
    accordion.forEach(function (button) {
        button.addEventListener("click", function(){
            let content=this.nextElementSibling;
            this.classList.toggle("active");
            if(content.style.maxHeight){
            content.style.maxHeight = null;
        }
            else {
            content.style.maxHeight = content.scrollHeight + "px";
        }
    });
});
});