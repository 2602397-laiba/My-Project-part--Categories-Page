function showRegion(region) {
    var pakistan = document.getElementById("pakistan");
    var india = document.getElementById("india");
    var america = document.getElementById("america");

    if (region == "all") {
        pakistan.style.display = "block";
        india.style.display = "block";
        america.style.display = "block";
        document.getElementById("selected").innerHTML = "All";
    } else {
        pakistan.style.display = "none";
        india.style.display = "none";
        america.style.display = "none";
        document.getElementById(region).style.display = "block";
        document.getElementById("selected").innerHTML = region;
    }
}
