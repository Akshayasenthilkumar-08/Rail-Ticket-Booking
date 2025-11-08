btn.addEventListener("click", () => {
    var input = document.getElementById("input").value.trim();

    if (input == "") {
        alert("Enter any contact (email/username/phone)");
    } else {
        const token = Math.random().toString(36).substring(2, 15);

        const resetLink = `https://yourdomain.com/reset-password.html?token=${token}&user=${encodeURIComponent(input)}`;

        const linkDisplay = document.createElement('p');
        var container=document.getElementById("container");
        container.style.display="none";
        linkDisplay.innerHTML = `
            Reset link generated successfully!<br>
            <a href="${resetLink}" target="_blank">${resetLink}</a>
        `;
        document.body.appendChild(linkDisplay);
    }
});

var h3=document.getElementById("one")
h3.style.fontSize="25px"
h3.style.color="blue"

var h5=document.getElementById("two")
h5.style.fontSize="15px"
h5.style.width="70%"
h5.style.textAlign="center"
h5.style.lineHeight="25px"

var head=document.getElementById("head")
head.addEventListener("click",()=>{
    window.location.href="button.html"
})