import "./Profile.css";
import Section from "./Section";
import InfoCard from "./InfoCard";

function Profile() {
  return (
    <div className="container">
      <h1 className="title">My Personal Profile</h1>

      <Section title="👤 Personal Details">
        <InfoCard label="Name" value="Stef" />
        <InfoCard label="Age" value="25" />
        <InfoCard label="Motto" value="Keep learning, keep growing!" />
      </Section>

      <Section title="🎓 Education">
        <p>BS Information Technology</p>
        <p>College: UST Angelicum College</p>
      </Section>

      <Section title="💼 Work Experience">
        <p>Intern - Web Developer</p>
        <p>Freelance Projects</p>
      </Section>

      <Section title="🎵 Favorites">
        <p>Favorite Artist: Bruno Mars, Ed Sheeran and Lisa Manoban</p>
        <p>Favorite Hobby/ies: Coding & Gaming</p>
        <p>Favorite Countries: Russia, Kyrgyzstan, Kazakhstan and Philippines</p>
        <p>Favorite Cuisine: Russian, Filipino and Korean</p>
        <p>Favorite Car: Bugatti</p>
        <p>Favorite Language: Russian</p>
      </Section>
    </div>
  );
}

export default Profile;