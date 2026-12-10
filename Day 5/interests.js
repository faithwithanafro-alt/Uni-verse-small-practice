const interests = [
    "Gaming",
    "Coding",
    "Anime",
    "Fashion",
    "Football",
    "Music",
    "Photography",
    "Artifical intelligence"

];

const interestsContainer = 
document.getElementById("interests-container");

const countDisplay = document.getElementById("count");

let selectedInterests =[];

interests.forEach((interest) => { // goes through every item in the interests array

    const button = document.createElement("button") //creates a new HTML button

    button.textContent = interest; // puts each interest name into the button   

    button.addEventListener( "click", () => {
        if ( selectedInterests.includes(interest)) //checks whether interest exists in the array
        {
            selectedInterests = selectedInterests.filter((item) =>{ //removes an interest that is clicked
                return item !== interest; //so a new array is created without the clicked interest
            });
        }
        else{
            selectedInterests.push(interest);
        }

        if (selectedInterests.includes(interest))
        {
            button.style.backgroundColor = "purple";
            button.style.color = "white";
        }
        else{
            button.style.backgroundColor = ""; //no change
            button.style.color = "";
        }

        countDisplay.textContent = selectedInterests.length;

        console.log(selectedInterests);
    });


    interestsContainer.appendChild( button); // makes the button visible on the webpage

});