console.log("Portfolio Loaded Successfully");
emailjs.init("ZNFYwa8hTYi6LMNX8");

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const button = contactForm.querySelector("button");

    button.innerText = "Sending...";

    button.disabled = true;

    emailjs.sendForm(

        "service_5zlkd38",

        "template_yy81gl2",

        this

    )

    .then(() => {

        alert("Message sent successfully! ");

        contactForm.reset();

    })

    .catch((error) => {

    console.error("EmailJS Error:", error);

    alert(
        "Error: " +
        JSON.stringify(error)
    );

})

    .finally(() => {

        button.innerText = "Send Message";

        button.disabled = false;

    });

});