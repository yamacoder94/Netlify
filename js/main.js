// FAQ Accordion
document.addEventListener("DOMContentLoaded", () => {
  const faqContainer = document.querySelector(".faq-content");

  faqContainer.addEventListener("click", (e) => {
    //alert(1);
    //console.log(e.target);
    const groupHeader = e.target.closest(".faq-group-header");

    if (!groupHeader) return; //it would work only if we click on the header

    const group = groupHeader.parentElement;
    const groupBody = group.querySelector(".faq-group-body");
    const icon = groupHeader.querySelector("i");

    //Toggle icon
    icon.classList.toggle("fa-plus"); // this allows me to change the icon of the question
    icon.classList.toggle("fa-minus");

    //Toggle visibility of body
    groupBody.classList.toggle("open"); //This allows me to toggle the content of the question

    // Close other open FAQ bodies
    const otherGroups = faqContainer.querySelectorAll(".faq-group");
    //console.log(otherGroups);

    otherGroups.forEach((otherGroup) => {
      //condition to update other FAQs. It wont do anything on the selected one
      if (otherGroup !== group) {
        const otherGroupBody = otherGroup.querySelector(".faq-group-body");
        const otherIcon = otherGroup.querySelector(".faq-group-header i");

        otherGroupBody.classList.remove("open"); // this will remove the open class from any other FAQ question
        otherIcon.classList.remove("fa-minus");
        otherIcon.classList.add("fa-plus");
      }
    });

    //console.log(groupHeader);
  });
});

//Mobile Menu
document.addEventListener("DOMContentLoaded", () => {
  const hamburgerButton = document.querySelector(".hamburger-button");
  const mobileMenu = document.querySelector(".mobile-menu");

  hamburgerButton.addEventListener("click", () =>
    mobileMenu.classList.toggle("active")
  );
});
