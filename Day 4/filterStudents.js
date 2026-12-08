const students = [
    {
        name: "Wakisa",
        interests: ["Anime", "Coding", "Music"]
    },
     {
        name: "Xeenque",
        interests: ["Football", "Gaming", "Music"]
    },
     {
        name: "Aisha",
        interests: ["Fashion", "Anime", "Photography"]
    },
     {
        name: "Chifuniro",
        interests: ["Coding", "Football", "Anime"]
    },
     {
        name: "Kaso",
        interests: ["Reading", "Cooking", "Music"]
    }
];

function filterStudentsByInterest ( students, interest){

    const matchingStudents = students.filter((match) => {
    return match.interests.includes(interest);

        });
        return matchingStudents;
    } 
    console.log(filterStudentsByInterest(students, "Anime")); 
