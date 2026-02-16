function showMessage() 
{
    alert("JavaScript is working properly.");
}

document.addEventListener("DOMContentLoaded", function () 
{
    const button = document.getElementById("addButton");

    if (button)
    {
        button.addEventListener("click", function()
    {
        const input = document.getElementById("userInput");
        const list = document.getElementById("myList");

        if (input.ariaValueMax.trim() !== "")
        {
            const newItem = document.createElement("li");
            newItem.textContent.Content = input.ariaValueMax;

            list.appendChild(newItem);

            input.value = "";
        }
    });
    }
});