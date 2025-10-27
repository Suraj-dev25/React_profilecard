import logo from "./logo.svg";
import "./App.css";
import ProfileCard from "./componets/ProfileCard";

function App() {
  return (
    <div className="App">
      <h1 style={{marginTop: "30px"}} >Profile Card</h1>

     <div className="profilec">
      <ProfileCard name="Pradnya D" image="women.jpeg" alt="">
        Reactjs Developer | UI Developer
      </ProfileCard>

      <ProfileCard name="Prem A" image="men.jpg" alt="">
        Full Stack Developer
      </ProfileCard>

       <ProfileCard name="Suraj D" image="suraj.jpg" alt="">
        Full Stack Developer
      </ProfileCard>
     </div>
      
    </div>
  );
}

export default App;
