import Header from "./components/Header";
import AboutMe from "./components/AboutMe";
import ProfileList from "./components/ProfileList";
import Footer from "./components/Footer";
import profiles from "./data/profiles";

function App() {
  function handleContact(name) {
    alert(`Contacting ${name}`);
  }

  return (
    <>
      <Header />
      <main>
        <AboutMe />
        <ProfileList profiles={profiles} onContact={handleContact} />
      </main>
      <Footer />
    </>
  );
}

export default App;
