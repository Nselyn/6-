"use strict";

document.addEventListener("DOMContentLoaded", function () {
    const serviceRadios =
        document.querySelectorAll("input[name='serviceType']");
    const optionsBlock = document.getElementById("optionsBlock");
    const optionsSelect = document.getElementById("options");
    const propertyBlock = document.getElementById("propertyBlock");
    const propertyCheckbox = document.getElementById("property");
    const quantityInput = document.getElementById("quantity");
    const totalSpan = document.getElementById("total");

    const BASE_PRICES = {
        basic: 100,
        withOptions: 200,
        withProperty: 300
    };
    const PROPERTY_PRICE = 80;
    const DIGITS_ONLY = /^[0-9]+$/;

    function getSelectedType() {
        let selected = "basic";
        serviceRadios.forEach(function (radio) {
            if (radio.checked) {
                selected = radio.value;
            }
        });
        return selected;
    }

    function updateVisibility(type) {
        optionsBlock.hidden = (type !== "withOptions");
        propertyBlock.hidden = (type !== "withProperty");
    }

    function calculate() {
        const type = getSelectedType();
        const quantityValue = quantityInput.value;

        if (!DIGITS_ONLY.test(quantityValue)) {
            totalSpan.textContent = "—";
            return;
        }

        const quantity = parseInt(quantityValue, 10);
        let pricePerUnit = BASE_PRICES[type];

        if (type === "withOptions") {
            pricePerUnit += parseInt(optionsSelect.value, 10);
        } else if (type === "withProperty" && propertyCheckbox.checked) {
            pricePerUnit += PROPERTY_PRICE;
        }

        totalSpan.textContent = pricePerUnit * quantity;
    }

    function handleTypeChange() {
        updateVisibility(getSelectedType());
        calculate();
    }

    serviceRadios.forEach(function (radio) {
        radio.addEventListener("change", handleTypeChange);
    });
    optionsSelect.addEventListener("change", calculate);
    propertyCheckbox.addEventListener("change", calculate);
    quantityInput.addEventListener("input", calculate);

    handleTypeChange();
});
