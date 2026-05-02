// myscript.js

function displayTitle() {
    // 1. Fetch the value from the Page Title node
    var myTitle = document.title;

    // 2. Assign that value to the first paragraph node
    document.getElementById("first_para").innerHTML = "First : " + myTitle;

    // 3. Assign the same value to the second paragraph node
    document.getElementById("second_para").innerHTML = "Second : " + myTitle;
}