function addMovie() {
    const title = document.getElementById("title").value;
    if (title == "") {
        alert("Movie title is required");
        return;
    }
    const year = document.getElementById("year").value;
    if (year == "") {
        alert("Movie year is required");
        return;
    }
    const actor = document.getElementById("actor").value;
    if (actor == "") {
        alert("Movie actor is required");
        return;
    }

    var li = document.createElement("li");
    li.innerHTML = "<input type='checkbox'> " + title + ", " + year + ", " + actor + "</input>";
    document.getElementById("movieList").appendChild(li);

    alert("Dodaje film " + title + " " + year + " " + actor);
    console.log("Dodałem film");

    clearForm();
}

function clearForm() {
    document.getElementById("title").value = "";
    document.getElementById("year").value = "";
    document.getElementById("actor").value = "";
}