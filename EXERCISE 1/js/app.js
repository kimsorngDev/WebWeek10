let container1 = document.getElementById("container1");
let container2 = document.getElementById("container2");
let container3 = document.getElementById("container3");

//  1- Move the item 3 to the second container
// YOUR CODE !!

container2.appendChild(document.getElementById("item3"));

//  2- Remove item 4
// YOUR CODE !!
 container2.removeChild(document.getElementById("item4"));       

   
// 3- Create a new item 10 and add it to container 3
// YOUR CODE !!
 let newItem = document.createElement("div");    
newItem.id = "item10";
newItem.className = "item";
newItem.textContent = "10";
container3.appendChild(newItem);

//  4- Set all items located in a blue container to red
// YOUR CODE !!
let blueContainerItems = document.getElementsByClassName("item");
blueContainerItems[0].style.color = "red";
blueContainerItems[1].style.color = "red";
blueContainerItems[6].style.color = "red";
blueContainerItems[7].style.color = "red";
blueContainerItems[8].style.color = "red";
blueContainerItems[5].style.color = "red";

