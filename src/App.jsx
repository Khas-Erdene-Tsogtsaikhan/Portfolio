import { useEffect, useState } from "react";
import TopBar from "./components/TopBar";
import SectionLabel from './components/SectionLabel';
import GlassCard from './components/GlassCard';
import TimelineRow from './components/TimelineRow';
import NowPlayingCard from './components/NowPlayingCard';

const experiences = [
  {
    id: "afterquery",
    date: "Nov 2025 - PRESENT",
    title: "Curio AI",
    role: "SOFTWARE ENGINEERING INTERN",
    description:
      "Built Curio AI’s Supabase backend (SQL schema, auth, RLS) powering an anti-algorithmic recommendation engine, CMS, and community features for 1k+ content items. Shipped with diversity-first, cross-topic discovery and collaborative “learning journeys” with sub-300ms queries.",
  },
  {
    id: "bloxshield",
    date: "May. 2025 - AUG. 2025",
    title: "ZAP MN",
    role: "SOFTWARE ENGINEERING INTERN",
    description: "Built 5+ client automation systems using n8n, Zapier, and Python, streamlining CRM, order processing, and marketing workflows to automate 500+ tasks/week for small businesses. Generated $1.5k+ in revenue for ZapMN by delivering reliable, scalable integrations across APIs, databases, and internal tools.",
  },
  {
    id: "uber",
    date: "AUG. 2024 - FEB. 2025",
    title: "JTM Mongolia",
    role: "SOFTWARE ENGINEERING INTERN",
    description: "Built Meta Graph API–driven Instagram chatbot (Python) that automated product Q&A and resolved ~80% of all support DMs without human intervention. Drove a 43% increase in sales inquiries and enabled $800+/mo revenue lift through automated upsell triggers and lifecycle messaging systems. ",
  },
  {
    id: "ego",
    date: "APRIL. 2024 - JUNE. 2024",
    title: "DreamWardrobe Collection",
    role: "SOFTWARE ENGINEERING INTERN",
    description: "Developed an MVP frontend in TypeScript with Figma-driven design, building modular reactive components and client-side routing. Integrated TDB, KhanBank, and QPay via REST APIs to enable real-time payments with <300 ms end-to-end latency.",
  },
  {
    id: "sjsu-college",
    date: "SEPT. 2025 - DEC. 2025",
    title: "IEEE Berkeley",
    role: "Undergraduate Software Researcher",
    description: "Selected for graduate-mentored research with the IEEE TechOps team, developing system-level software for a sequestered encryption unit on RISC-V, including cryptography, secure control flow, and key management for isolated execution.",
  },
  
];

const hackathons = [
  {
    id: "sfhacks",
    date: "FEB 2026",
    title: "SFHACKS",
    description: "Upcoming",

  },
  {
    id: "dahacks",
    date: "NOV. 2025",
    title: "CALHACKS 12.0 👑",
    description: "Built PM.AI, a real-time collaborative AI-driven dashboard, recognized with Honorable Mention at CalHacks 12.0 (2,000+ hackers)",
    sourceUrl: "https://devpost.com/software/pm-ai?_gl=1*16cy0vq*_gcl_au*OTgzNzMwNzQ1LjE3NTkxMzM4NDY.*_ga*MTE1MDI2NDg2Mi4xNzU5MTMzODQ2*_ga_0YHJK3Y10M*czE3NjE1MzA2MzEkbzMkZzEkdDE3NjE1MzA2ODQkajckbDAkaDA.",
  },
  {
    id: "calhacks",
    date: "OCT. 2025",
    title: "BERKELEY URM HACKATHON 👑",
    description: "Built a real-time 60 FPS web design with a custom JavaScript physics engine simulating airflow, collision detection, and cursor motion, placing 2nd at Berkeley URM Hackathon",
    sourceUrl: "https://github.com/Khas-Erdene221/Fan-Board",
  },
  {
    id: "hackmit",
    date: "PROJECT",
    title: "UBFoods AI",
    description: "Full-stack modern cross-platform application that generates Mongolian recipes using AI based on available ingredients and dietary restrictions.",
    sourceUrl: "https://github.com/Khas-Erdene221/UBFoodsAI",
  },
  {
    id: "treehacks",
    date: "PROJECT",
    title: "Web Scraping ML Engine",
    description: "Built a Python web-scraping pipeline using BeautifulSoup to extract grocery prices & images from websites, then trained an ML model on the dataset to generate predictions and insights.",

  },
];

function App() {
  const [selectedExpId, setSelectedExpId] = useState("afterquery");
  const [selectedHackId, setSelectedHackId] = useState(null);
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved === "light" ? "light" : "dark";
  });

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleExp = (id) => {
    setSelectedExpId((cur) => (cur === id ? null : id));
  };

  const toggleHack = (id) => {
    setSelectedHackId((cur) => (cur === id ? null : id));
  };

  // Add your actual URLs here
  const linkedinUrl = "https://www.linkedin.com/in/khas-erdene-tsogtsaikhan/";
  const githubUrl = "https://github.com/Khas-Erdene221";
  const resumeUrl = "https://docs.google.com/document/d/1a1jHE3EUGmP8whCG7vLvhDjgYzAbcRQNSnpYTmgP_E8/edit?usp=sharing";
  const nowPlayingUrl = "https://open.spotify.com/track/3azJifCSqg9fRij2yKIbWz"; // Replace with your Spotify/Apple Music link

  return (
    <div className="page" data-theme={theme}>
      <TopBar
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
        linkedinUrl={linkedinUrl}
        githubUrl={githubUrl}
        resumeUrl={resumeUrl}
      />
      <div className="container py-6">
        <div className="grid">
          {/* Left Column */}
          <div>
            <h1 className="name">Khas-Erdene</h1>
            <p className="subtitle">EECS @ UCB</p>

            <SectionLabel>EDUCATION</SectionLabel>
            <div className="mb-8">
              <p className="edu-grad">EXPECTED GRADUATION: MAY 2028</p>
              <p className="edu-uni">University of California, Berkeley</p>
              <p className="edu-degree">BACHELOR OF SCIENCE IN ELECTRICAL ENGINEERING AND COMPUTER SCIENCES</p>
            </div>

            <SectionLabel>ORGANIZATIONS & ACTIVITIES</SectionLabel>
            <div className="mb-8">
              <p className="org-item">— Mobile Devs @ Berkeley, DS Consulting, CSUA</p>
            </div>

            <SectionLabel>NOW PLAYING</SectionLabel>
            <NowPlayingCard url={nowPlayingUrl} />
          </div>

          {/* Right Column */}
          <div>
            <SectionLabel>WORK EXPERIENCE <span className="section-subtitle">(click for more info)</span></SectionLabel>
            <GlassCard className="mb-12">
              {experiences.map((e) => {
                const isOpen = e.id === selectedExpId;
                return (
                  <div key={e.id} className="exp-item">
                    <TimelineRow
                      id={e.id}
                      date={e.date}
                      title={e.title}
                      selected={isOpen}
                      onSelect={toggleExp}
                    />
                    <div className={`exp-inline-details ${isOpen ? 'open' : ''}`}>
                      <div className="exp-inline-inner">
                        <div className="exp-role">{e.role}</div>
                        <p className="exp-desc">{e.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </GlassCard>

            <SectionLabel>HACKATHONS/PROJECTS</SectionLabel>
            <GlassCard>
              {hackathons.map((h) => {
                const isOpen = h.id === selectedHackId;
                return (
                  <div key={h.id} className="exp-item">
                    <TimelineRow
                      id={h.id}
                      date={h.date}
                      title={h.title}
                      selected={isOpen}
                      onSelect={toggleHack}
                    />
                    <div className={`exp-inline-details ${isOpen ? 'open' : ''}`}>
                      <div className="exp-inline-inner">
                        <p className="exp-desc">{h.description}</p>
                        {h.sourceUrl && (
                          <p className="exp-desc">
                            <a href={h.sourceUrl} style={{ textDecoration: 'underline', color: 'white' }} target="_blank" rel="noopener noreferrer">source</a>
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;