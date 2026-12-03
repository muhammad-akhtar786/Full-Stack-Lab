import styles from "./AboutMe.module.css";

const todayDate = new Date().toLocaleDateString();
const currentHour = new Date().getHours();

function formatName(first, last) {
  return `${first} ${last}`;
}

function AboutMe() {
  const firstName = "Abdullah";
  const lastName = "Student";
  const department = "Computer Science";
  const semester = 5;
  const startYear = 2024;
  const isOpenToWork = true;
  const skills = [
    "Web Application Penetration Testing & Vulnerability Analysis (Burp Suite, Caido, SQLmap, ffuf, Gobuster)",
    "Network & Recon Scanning (Nmap, RustScan, Wireshark, tshark)",
    "Privilege Escalation (Linux & Windows), Binary/Firmware Analysis & Forensics (Binwalk, ExifTool, CyberChef)",
    "Password Cracking & Exploitation Frameworks (Hashcat, John the Ripper, Hydra, Metasploit)",
    "Security Baselines & Compliance (CIS Benchmarks, DISA STIGs, PCI-DSS)",
    "Python Scripting (venv), Full-Stack Web Basics (HTML, CSS, JavaScript), & PostgreSQL",
    "Linux Environments & Dev Tooling (Parrot Security 7.4 KDE Plasma/Wayland, Arch Linux, Kitty, Vim/Neovim, Git, GitHub CLI, Docker)",
  ];

  const highlightBoxStyle = {
    backgroundColor: "#eff6ff",
    borderRadius: "8px",
    padding: "0.75rem 1rem",
    marginTop: "0.75rem",
  };

  return (
    <>
      {/* About Me section demonstrating JSX expressions */}
      <section className={styles.section}>
        <div className={styles.card}>
          <h2 className={styles.title}>
            {currentHour < 12 ? "Good morning" : "Good afternoon"},{" "}
            {formatName(firstName, lastName)}
          </h2>
          <p className={styles.meta}>
            Department: {department} | Semester: {semester} | Expected Graduation:{" "}
            {startYear + 4}
          </p>
          <p className={styles.meta}>Today&apos;s Date: {todayDate}</p>

          {isOpenToWork && (
            <p style={{ color: "#15803d", fontWeight: 600, margin: "0.5rem 0" }}>
              Open to work
            </p>
          )}

          <div style={highlightBoxStyle}>
            <strong>Core Skills:</strong>
            <ul className={styles.skillsList}>
              {skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

export default AboutMe;
