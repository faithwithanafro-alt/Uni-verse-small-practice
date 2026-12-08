const student1 = {
    name: 'Wakisa',
    interests: ['coding', 'k-pop', 'Anime']
};

const student2 = {
    name: 'Aisha',
    interests: ['football', 'Anime', 'gaming']
};

function shareInterest(student1, student2){

for(let interest of student1.interests){

    if(student2.interests.includes(interest)){ //includes checkes the interest array to see if there are are any matches
        console.log("Found a match:", interest); 

    }
}
}   
    shareInterest(student1, student2);

   