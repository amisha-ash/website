import "./App.css";

const links = ["Home", "About", "Skills", "Projects", "Contact"];
const skills = [
  ["</>", "Web Development"],
  ["💻", "Software Development"],
  ["📱", "Mobile App Development"],
  ["🔒", "Cybersecurity"],
];

export default function App() {
  return (
    <div className="page">
      <nav>
        <h2>✦ Ashwini</h2>
        <div className="links">
          {links.map((l) => (
            <a key={l} href="#" className={l === "About" ? "active" : ""}>{l}</a>
          ))}
        </div>
      </nav>

      <main>
        <img src="/profile.jpg" alt="Ashwini" />
        <section>
          <h1>About <span>Me</span></h1>
          <p>
            Hi, I'm Ashwini, a Computer Science Engineering student passionate
            about technology, web development, and learning new skills. I enjoy
            creating simple and creative digital experiences.
          </p>
          <div className="cards">
            {skills.map(([icon, name]) => (
              <div className="card" key={name}><h2>{icon}</h2>{name}</div>
            ))}
          </div>
        </section>
      </main>

      <footer>Dream • Learn • Build</footer>
    </div>
  );
}