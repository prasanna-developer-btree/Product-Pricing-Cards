
const billingToggle = document.getElementById("billingToggle");

const amounts = document.querySelectorAll(".amount");
const subtexts = document.querySelectorAll(".subtext");

const monthlyLabel = document.getElementById("monthlyLabel");
const yearlyLabel = document.getElementById("yearlyLabel");

billingToggle.addEventListener("change", function () {

    const isYearly = billingToggle.checked;

    amounts.forEach((amount, index) => {

        amount.style.opacity = "0";

        setTimeout(() => {

            if (isYearly) {
                amount.textContent = amount.dataset.yearly;
                subtexts[index].textContent = "Billed annually";
            } else {
                amount.textContent = amount.dataset.monthly;
                subtexts[index].textContent = "Billed monthly";
            }

            amount.style.opacity = "1";

        }, 200);

    });

    if (isYearly) {
        yearlyLabel.classList.add("active");
        monthlyLabel.classList.remove("active");
    } else {
        monthlyLabel.classList.add("active");
        yearlyLabel.classList.remove("active");
    }

});
