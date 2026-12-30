import React, { useRef, useEffect, useState } from 'react';
import { FaGithub, FaLinkedin, FaEye, FaEnvelope } from 'react-icons/fa';
import { IconType } from 'react-icons';
import './App.css';
import SnakeBackground from './SnakeBackground';

const profilePic = '/imgs/bio-photo.jpeg'; // Placeholder, replace with your own image if desired

type Social = {
  href: string;
  icon: IconType;
  label: string;
};

const socials: Social[] = [
  { href: 'https://github.com/grungy', icon: FaGithub, label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/joshmarks/', icon: FaLinkedin, label: 'LinkedIn' },
  { href: 'https://joshmarks.substack.com', icon: FaEye, label: 'Substack' },
  { href: 'mailto:jmarks@udel.edu', icon: FaEnvelope, label: 'Email' },
];

const tagline =
  'Research Scientist / ML Systems Engineer — AI for Chip Design, VLSI/ASIC Systems, Efficient ML, Hardware/Software Co-Design';

const summary = [
  'Research scientist and ML systems engineer focused on reliable and efficient model behavior under deployment uncertainty. Experienced in fine-tuning vision-language models, building calibration and evaluation pipelines, generating synthetic training data, improving model routing, and shipping production ML infrastructure. Prior background in embedded systems, GPU/OpenCL, firmware, and hardware/software co-design; currently contributing to open-source efficient-training research through Sutro Group.',
  'Target roles: research engineer or applied research scientist in model evaluations, multimodal reliability, post-training, AI safety, efficient training, or ML systems.',
];

const skills = [
  {
    label: 'ML / Research',
    items:
      'PyTorch, transformers, vision-language models, SigLIP/CLIP-style encoders, metric learning, calibration, open-set recognition, selective prediction, synthetic data generation, model evaluation, GNNs, CNNs',
  },
  {
    label: 'Efficient ML / Systems',
    items:
      'C++, CUDA/OpenCL, GPU performance, embedded inference, hardware/software co-design, training and inference optimization, profiling, deployment-constrained model design',
  },
  {
    label: 'Programming',
    items: 'Python, C/C++, Go, SQL',
  },
  {
    label: 'Infrastructure',
    items: 'AWS, Kubernetes, Docker, Terraform, Helm, Redis, Postgres, FastAPI, Git',
  },
  {
    label: 'Experimentation',
    items:
      'Pandas, NumPy, scikit-learn, pytest, reliability diagrams, risk-coverage curves, evaluation pipelines, technical design documentation',
  },
];

const history = [
  {
    years: 'Jul 2025–Present',
    title: 'Research Scientist',
    org: 'Syntiant',
    desc: [
      'Fine-tuned SigLIP2-based image encoders with metric-learning objectives for open-world object recognition, improving embedding quality for automated object recognition under deployment uncertainty.',
      'Designing calibration and evaluation tooling for similarity-based classifiers, measuring reliability, selective prediction, unknown-class rejection, and distribution-shift behavior.',
      'Developed modular Python/PyTorch training infrastructure for complex dataset management, reproducible experiments, unit-tested training workflows, and technical design documentation.',
      'Engineered core components of a proprietary C++ training framework and inference runtime, enabling portable model execution across heterogeneous hardware targets.',
      'Partnered with research and engineering stakeholders to convert ambiguous model-reliability problems into measurable evaluation plans and deployable system improvements.',
    ],
  },
  {
    years: 'Jan 2025–Jul 2025',
    title: 'Principal AI Engineer (contract)',
    org: 'InFactory',
    desc: [
      'Improved LLM-agent generation accuracy from <10% to >60% by fine-tuning a Qwen3 classifier for routing in a modular, multi-expert generation system.',
      'Built a GPT-4 synthetic-data pipeline to generate diverse analytical questions from tabular schemas, bootstrapping classifier training from approximately 200 human-labeled examples.',
      'Designed an evaluation pipeline for data-analysis agents, systematically testing generated code against tabular datasets and measuring correctness across query families.',
      'Developed a function-generalization method that mapped user requests to reusable Polars-based DSL functions, reducing custom code generation, token cost, and API latency.',
      'Shipped production-facing Python/FastAPI services with pytest coverage for AI-agent workflows.',
    ],
  },
  {
    years: '2023–2025',
    title: 'Principal AI Engineer',
    org: 'Istari Digital',
    desc: [
      'Developed ML models for 3D mesh generation and object classification using graph neural networks and transformers, including implementation of MeshGPT-style approaches for aerospace component classification.',
      'Designed privacy-preserving federated-learning methods across intellectual-property boundaries, resulting in a core patent application.',
      'Reduced platform deployment time from weeks to approximately 2 hours by authoring Terraform infrastructure for networking, DNS, TLS, EC2 instances, and Kubernetes clusters.',
      'Improved software development velocity by approximately 30% by configuring Grafana, Loki, OpenTelemetry for logging, monitoring, and telemetry.',
      'Mentored two direct reports and authored technical design documents to align research, engineering, and stakeholder teams.',
    ],
  },
  {
    years: '2022–2022',
    title: 'Staff Electrical Engineer',
    org: 'Tesla',
    desc: [
      'Built Python/Django internal engineering tools for datasheet generation, creating the organization’s first internal datasheets and improving technical communication across powertrain teams.',
      'Designed and tested firmware for Cybertruck differential systems under reliability and deployment constraints.',
      'Performed system-level modeling of Tesla Model S Plaid systems to root-cause field battery-cable failures and identify solution balancing safety, mechanical, electrical, and regulatory requirements.',
      'Led cross-functional debugging of critical Tesla Semi issues, saving $1M+ and supporting contractual delivery goals.',
    ],
  },
  {
    years: '2019–2022',
    title: 'Digital Service Expert',
    org: 'Defense Digital Service',
    desc: [
      'Developed a Golang command-and-control framework for distributed RF sensors operating under high-security requirements.',
      'Performed signal processing on sensor data to detect and alert on signals of interest.',
      'Designed and manufactured an RF sensor product at scale, spanning circuit design, PCB design, firmware, design for manufacturing, and environmental testing.',
    ],
  },
  {
    years: '2011–2019',
    title: 'Principal Engineer',
    org: 'Chip Design Systems',
    desc: [
      'Designed custom ASIC circuits for IRLED display and infrared scene-projection systems, including transistor-level design, pixel-cell development, and full-custom layout in 0.5 µm CMOS process.',
      'Developed and characterized CMOS Read-In Integrated Circuit (RIIC) pixel architectures for high-resolution IRLED displays, including current-drive pixel circuitry, X-Y addressing, pixel-write timing, and wafer-level validation.',
      'Performed substantial analog/mixed-signal layout and circuit implementation for display-driver and RIIC-related systems, bridging transistor-level design, pixel-array behavior, firmware control, and electro-optical system performance.',
      'Validated RIIC and pixel-cell behavior through wafer-level measurements, strong / weak drive transistor I-V sweeps, bad-pixel mapping, yield analysis, and debugging of power, leakage, and standby-current failure modes.',
      'Built SPICE and signal-integrity models for high-speed analog drive electronics, including DAC buffering, capacitive RIIC loads, transmission-line effects, and settling-time / rise-time constraints.',
      'Implemented Python and OpenCL GPU pipelines for real-time per-pixel non-uniformity correction and image-quality analysis, connecting ASIC/display characterization with hardware-accelerated imaging software.',
    ],
  },
];

const education = [
  {
    years: '2011–2019',
    degree: 'Ph.D. Electrical and Computer Engineering',
    school: 'University of Delaware',
    desc: [
      'Ph.D. Dissertation: Abutted IRLED Infrared Scene Projector Design and Characterization',
      'Focus Area: Electro-optics and Embedded Systems.',
    ],
  },
  {
    years: '2007–2011',
    degree: 'Bachelor of Electrical Engineering B.E.E.',
    school: 'University of Delaware',
    desc: [],
  },
];

const patents = [
  'Generative Artificial Intelligence (AI) for Digital Engineering. Patent Pending.',
  'Machine Learning Engine for Workflow Enhancement in Digital Engineering. Patent Pending.',
];

const hobbies =
  'Rock climbing, running, ballroom dancing, foreign languages, mountaineering, Linux, hobbyist car mechanic.';

function App() {
  // Refs for hero elements
  const profileRef = useRef<HTMLImageElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLHeadingElement>(null);
  const socialsRef = useRef<HTMLDivElement>(null);
  const heroSectionRef = useRef<HTMLElement>(null);
  const [obstacles, setObstacles] = useState<{x: number, y: number, width: number, height: number}[]>([]);

  useEffect(() => {
    function updateObstacles() {
      if (!heroSectionRef.current) return;
      const canvasWidth = 576; // match SnakeBackground canvas width
      const canvasHeight = 324; // match SnakeBackground canvas height
      const heroRect = heroSectionRef.current.getBoundingClientRect();
      function mapRectToCanvas(domRect: DOMRect | undefined) {
        if (!domRect) return null;
        // Map DOM coordinates to canvas coordinates (relative to hero section)
        const x = ((domRect.left - heroRect.left) / heroRect.width) * canvasWidth;
        const y = ((domRect.top - heroRect.top) / heroRect.height) * canvasHeight;
        const width = (domRect.width / heroRect.width) * canvasWidth;
        const height = (domRect.height / heroRect.height) * canvasHeight;
        return { x, y, width, height };
      }
      const rects = [
        mapRectToCanvas(profileRef.current?.getBoundingClientRect()),
        mapRectToCanvas(nameRef.current?.getBoundingClientRect()),
        mapRectToCanvas(subtitleRef.current?.getBoundingClientRect()),
        mapRectToCanvas(socialsRef.current?.getBoundingClientRect()),
      ].filter(Boolean) as {x: number, y: number, width: number, height: number}[];
      setObstacles(rects);
    }
    updateObstacles();
    window.addEventListener('resize', updateObstacles);
    return () => window.removeEventListener('resize', updateObstacles);
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section
        ref={heroSectionRef}
        className="hero-section"
        style={{
          position: 'relative',
          padding: '3.5rem 0 2.5rem 0',
          textAlign: 'center',
          borderBottom: '1px solid #ddeef8',
          marginBottom: '2.5rem',
          overflow: 'hidden',
          background: 'linear-gradient(120deg, hsl(200, 70%, 78%) 0%, hsl(200, 70%, 70%) 100%)',
          minHeight: '456px',
        }}
      >
        {/* RL Agent as hero background (moved below SVGs) */}
        {/* SVG Backgrounds from Josh Comeau's site (exact copy) */}
        <svg
          width="100%"
          height="456"
          viewBox="0 0 5120 456"
          fill="none"
          preserveAspectRatio="none"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '456px',
            zIndex: 0,
          }}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill="hsl(200, 80%, 83%)"
            d="M2467 198C2478.93 198 2508.5 148.5 2692.3 167C2855.77 183.454 2890 275.92 2940.45 271C2978.5 267.29 3025.5 66.1073 3208.04 55.5002C3364.5 46.408 3407.37 123 3419.5 123.5C3431.63 124 3448.89 83.0002 3564.32 83.0002C3728 83.0002 3767.67 198.501 3779.08 198C3790.5 197.5 3808 45.0002 4044.68 45.0002C4238.5 45.0002 4245.32 120.5 4256.5 116.5C4267.69 112.5 4277 13.5002 4417.9 13.5002C4567 13.5002 4590.74 115.5 4608.5 116.5C4626.26 117.5 4640.5 13.5007 4795 13.5004C4946 13.5002 4954.43 76.5003 4970.51 76.5003C4986.6 76.5003 4983 8.5 5077 8.5C5147.13 8.5 5148.62 62.7657 5148.14 74.3437C5148.08 75.8075 5148 77.2344 5148 78.6994V360V361.5C5148 383.592 5130.09 401.5 5108 401.5H9C-13.0914 401.5 -31 383.592 -31 361.5V133.5V76.0021V76.0002C-31 75.9604 -30.9925 -7.80104e-05 24 0C103.747 0.000113126 132.617 67.9717 143.069 117.186C148.413 142.347 172.927 161.481 197.99 155.7L478.5 91C598.5 64.5 646 110.5 659 110.5C672 110.5 714 31 856 33.5C998 36 996.5 76 1008.5 73.5C1020.5 71 1014.28 28.0329 1174.5 31C1309.5 33.5 1298.5 110.5 1327.5 110.5C1366.31 110.5 1378.25 109.457 1388 110.5C1406.69 112.5 1429.5 27 1615 27C1743.74 27 1771.09 161.183 1855.16 167C1930.28 172.198 1914.5 85 2032.05 90.0002C2108.93 93.2702 2132.33 148 2146.16 148C2160 148 2184 81.6655 2318.08 102.5C2440.5 121.524 2455.07 198 2467 198Z"
          />
          <path
            fill="hsl(200, 68%, 92%)"
            d="M2617 234C2496.99 229.765 2429.72 276.108 2400.53 303.732C2388.43 315.177 2372.83 323.5 2356.18 323.5H2135.62C2111.05 323.5 2089.95 305.704 2082.79 282.198C2061.56 212.504 2001.53 78.3592 1852.75 71.0003C1691 63 1645 185 1622 186.5C1599 188 1587 88.5 1368.5 88.5C1211 88.5 1180 157.5 1158.4 161.5C1136.8 165.501 1074.33 111 931 129.5C787.671 148 789.676 214.5 770 214C750.324 213.5 736.5 129.5 535.029 142.5C416.863 150.125 382.163 211.07 373.669 260.166C368.141 292.123 343.421 323.5 310.99 323.5H280.024C249.079 323.5 225.052 295.503 224.331 264.567C222.732 195.98 200.305 92 79 92C17.4738 92 3.47982 128.37 0.653094 139.38C0.122368 141.447 0 143.571 0 145.705V398C0 412.36 11.6404 424 25.9998 424H5100C5127.61 424 5150 401.615 5150 374V365V181.851C5150 149.381 5119.54 125.514 5087.89 132.773C5054.67 140.392 5019.02 148.008 5011.31 147.5C4996.11 146.501 4966.41 99.9071 4859.43 95.5003C4731 90.2096 4684 213.5 4663 213.5H4531.84C4513.48 213.5 4496.63 203.435 4485.66 188.715C4451.8 143.286 4365.08 52.9127 4220.67 71.0003C4061 91.0002 4023.5 150.5 4006.5 150.5C3989.5 150.5 3925.6 96.5092 3797.5 100.5C3637 105.5 3599 235.5 3589 231.5C3563.12 221.148 3430.32 192.596 3405.38 180.145C3382.96 168.954 3354.61 161.5 3318.87 161.5C3175.43 161.5 3129.73 224 3116.87 224C3104 224 3073.62 179.5 2953.5 179.5C2782 179.5 2771.92 286 2756 284.5C2740.08 283 2721.1 237.674 2617 234Z"
          />
        </svg>
        {/* SnakeBackground above SVGs */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div style={{ width: '100%', height: '100%' }}>
            <SnakeBackground obstacles={obstacles} />
          </div>
        </div>
        {/* Main hero content (profile, name, RL agent, etc.) */}
        <div style={{ position: 'relative', zIndex: 2, maxWidth: 900, margin: '0 auto', padding: '0 1rem' }}>
          {/* Profile Photo */}
          <img
            ref={profileRef}
            src={profilePic}
            alt="Profile"
            style={{
              width: 220,
              height: 220,
              borderRadius: '50%',
              objectFit: 'cover',
              border: '4px solid #fff',
              boxShadow: '0 2px 12px rgba(64,149,191,0.10)',
              marginBottom: '1.5rem',
              background: '#eee',
            }}
          />
          <h1 ref={nameRef} style={{ fontSize: '2.7rem', fontWeight: 700, margin: 0, color: '#4242fa', letterSpacing: '-1px' }}>
            Josh Marks
          </h1>
          <h2 ref={subtitleRef} style={{ fontSize: '1.15rem', fontWeight: 400, color: '#6c7693', margin: '0.7rem auto 1.2rem auto', maxWidth: 760, lineHeight: 1.5 }}>
            {tagline}
          </h2>
          <div
            ref={socialsRef}
            className="socials"
            style={{ marginBottom: '1.5rem', marginTop: '-1.0rem' }}
          >
            {socials.map((s, i) => (
              <a key={i} href={s.href} target="_blank" rel="noopener noreferrer" style={{ margin: '0 0.7rem', color: 'inherit', textDecoration: 'none', fontSize: '1.3em' }} title={s.label}>
                <s.icon />
              </a>
            ))}
          </div>
        </div>
      </section>
      <div className="karpathy-style">
        {/* Header (now just profile pic, if desired) */}
        {/* <div className="container header-section">
          <div className="header-row">
            <div className="profile-pic">
              <img src={profilePic} alt="Profile" className="ppic" />
            </div>
            <div className="header-desc">
              <h1>Josh Marks</h1>
              <h2>I like to build and test cool hardware and software 🧠🤖💡</h2>
              <div className="socials">
                {socials.map((s, i) => (
                  <a key={i} href={s.href} target="_blank" rel="noopener noreferrer" title={s.label} className="social-icon">{s.icon}</a>
                ))}
              </div>
            </div>
          </div>
          RL Environment Frame
          <div className="rl-frame">
            <SpaceshipRLBackground />
          </div>
        </div> */}
        <hr />
        {/* Summary */}
        <div className="container history-section">
          <h2 style={{ fontSize: '1.3rem', color: '#0074d9', margin: '32px 0 20px 0' }}>Summary</h2>
          {summary.map((p, i) => (
            <p key={i} style={{ lineHeight: 1.6, margin: '0 0 1rem 0' }}>{p}</p>
          ))}
        </div>
        {/* Technical Skills */}
        <div className="container history-section">
          <h2 style={{ fontSize: '1.3rem', color: '#0074d9', margin: '32px 0 20px 0' }}>Technical Skills</h2>
          <ul className="entry-detail" style={{ listStyle: 'none', paddingLeft: 0 }}>
            {skills.map((s, i) => (
              <li key={i} style={{ marginBottom: '0.75rem', lineHeight: 1.6 }}>
                <strong>{s.label}:</strong> {s.items}
              </li>
            ))}
          </ul>
        </div>
        {/* Timeline/History */}
        <div className="container history-section">
          <h2 style={{ fontSize: '1.3rem', color: '#0074d9', margin: '32px 0 20px 0' }}>Experience</h2>
          {history.map((item, i) => (
            <div className="entry-row" key={i}>
              <div className="entry-years">{item.years}</div>
              <div className="entry-dot"></div>
              <div className="entry-desc">
                <strong>{item.title}</strong> @ {item.org}
                <ul className="entry-detail">
                  {item.desc.map((d, j) => (
                    <li key={j}>{d}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
        {/* Education Section */}
        <div className="container history-section">
          <h2 style={{ fontSize: '1.3rem', color: '#0074d9', margin: '32px 0 20px 0' }}>Education</h2>
          {education.map((item, i) => (
            <div className="entry-row" key={i}>
              <div className="entry-years">{item.years}</div>
              <div className="entry-dot"></div>
              <div className="entry-desc">
                <strong>{item.degree}</strong> @ {item.school}
                {item.desc.length > 0 && (
                  <ul className="entry-detail">
                    {item.desc.map((d, j) => (
                      <li key={j}>{d}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
        {/* Patents Section */}
        <div className="container history-section">
          <h2 style={{ fontSize: '1.3rem', color: '#0074d9', margin: '32px 0 20px 0' }}>Patents</h2>
          <ul className="entry-detail">
            {patents.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>
        </div>
        {/* Hobbies Section */}
        <div className="container history-section">
          <h2 style={{ fontSize: '1.3rem', color: '#0074d9', margin: '32px 0 20px 0' }}>Hobbies</h2>
          <p style={{ lineHeight: 1.6 }}>{hobbies}</p>
        </div>
      </div>
      {/* Footer */}
      <footer style={{
        background: 'var(--color-bg-alt, #e8f1fc)',
        borderTop: '1px solid var(--color-border, #ddeef8)',
        marginTop: '3rem',
        padding: '2rem 0 1.5rem 0',
        textAlign: 'center',
        fontSize: '1rem',
        color: 'var(--color-muted, #6c7693)',
      }}>
        <div style={{ marginBottom: '0.5rem' }}>
          <a href="https://github.com/grungy" target="_blank" rel="noopener noreferrer" style={{ margin: '0 0.7rem', color: 'inherit', textDecoration: 'none', fontSize: '1.3em' }} title="GitHub">💻</a>
          <a href="https://www.linkedin.com/in/joshmarks/" target="_blank" rel="noopener noreferrer" style={{ margin: '0 0.7rem', color: 'inherit', textDecoration: 'none', fontSize: '1.3em' }} title="LinkedIn">👔</a>
          <a href="https://joshmarks.substack.com" target="_blank" rel="noopener noreferrer" style={{ margin: '0 0.7rem', color: 'inherit', textDecoration: 'none', fontSize: '1.3em' }} title="Substack">👀</a>
          <a href="mailto:jmarks@udel.edu" style={{ margin: '0 0.7rem', color: 'inherit', textDecoration: 'none', fontSize: '1.3em' }} title="Email">✉️</a>
        </div>
        <div style={{ fontSize: '0.95em' }}>
          © {new Date().getFullYear()} Josh Marks. All Rights Reserved.
        </div>
      </footer>
    </>
  );
}

export default App;
