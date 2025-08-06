var productContainer = document.getElementById("products")
var search = document.getElementById("Search")
var productlist = productContainer.querySelectorAll("div")


search.addEventListener("keyup",function (event) {
        var enteredValue = event.target.value.toUpperCase()

        for (count = 0; count < productlist.length; count = count + 1) {
            var productname = productlist[count].querySelector("p").textContent

            if (productname.toUpperCase().indexOf(enteredValue) < 0) {
                productlist[count].style.display = "none"
            }
            else {
                productlist[count].style.display = "block"
            }
        }
    })


    var sidenav = document.querySelector(".side-nav")

function showNav()
{
    sidenav.style.left="0"
}

function closeNav()
{
    sidenav.style.left="-60%"
}
