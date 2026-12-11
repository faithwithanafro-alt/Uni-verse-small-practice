import './App.css';
import minjuPic from "./images/cf2ceccf31c798eb56e659e617f9e7d3.jpg";
import jaehyunPic from "./images/edd7eb11fd4c68aa8c89c3ac4d88ebfc.jpg";
function App() {
  return (

  <div className='App'>
    <ProfileCard 
    profilePic={minjuPic}
    name="Min-ju" 
    course="Computer Science" 
    year="Year:2" 
    verification={true} 
    bio="I love coding,Fahion, Music and meeting people who enjoy trying new things"
    interests= {["Anime", "Fasion", "Coding", "K-drama"]} />


    <ProfileCard
    profilePic={jaehyunPic} 
    name="Jaehyun" 
    course="Public Administration" 
    year="Year:1" 
    verification={false} 
    bio="All I see is 9s and 10s on this app"
    interests= {["Conspiracies", "Fasion", "Gaming", "Skate boarding", "Painting"]} />

  </div>
 );

}
const ProfileCard = (props) => {
  return(
    <div>
      <img src={props.profilePic} className='profile-picture' />
      <span className='Bio-tag'>{props.bio}</span>
      <div className='student-info'><h1>{props.name}</h1>
      <h2>{props.course}</h2>
      <h2>{props.year}</h2>
      <span style= {{backgroundColor: props.verification ? "#003b20" : "#450a0a",
        color: props.verification ? "#22c55e": "#f87171",
        borderRadius: "30px",
        padding: "4px 15px"
    }}>
        {props.verification ? "Verfied student": "Not verfied"}</span></div>
      <div className='interests'>{props.interests.map((interest) => (
        <span className='interests-tag' key={interest}>{interest}</span>))}</div>
    </div>
    
  )
}

export default App;
