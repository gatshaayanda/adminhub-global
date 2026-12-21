import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Ministry OS | A Government Service & Operations Platform",
  description:
    "A Ministry OS demonstration by Admin Hub Global: connected digital experiences for citizens, staff and administrators.",
  openGraph: {
    title: "Ministry OS — Admin Hub Global",
    description:
      "A connected digital-service and operations concept for the Ministry of Labour and Home Affairs.",
    type: "website",
    url: "https://www.adminhub-global.com/ministry",
  },
};

const WHATSAPP_NUMBER = "26772971852";
const message =
  "Hello Admin Hub Global. I would like to arrange a presentation of the Ministry OS demonstration.";
const presentationLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const audiences = [
  {
    number: "01",
    title: "Citizens",
    subtitle: "Public services · Citizen Account",
    description:
      "A clear public front door where people can find service information, understand what to do next and manage their enquiries in one place.",
    points: [
      "Browse and understand public services",
      "Find guidance using everyday language",
      "Prepare and follow up on enquiries",
      "Return to a personal Citizen Account",
    ],
  },
  {
    number: "02",
    title: "Staff",
    subtitle: "Operational Briefcase",
    description:
      "A connected workspace intended to help staff organise incoming work, coordinate service activity and keep operational tasks visible.",
    points: [
      "Review and organise incoming work",
      "Coordinate tasks and service processes",
      "Keep relevant operational information together",
      "Support more consistent day-to-day delivery",
    ],
  },
  {
    number: "03",
    title: "Administrators",
    subtitle: "Management · Oversight",
    description:
      "A management view designed to make service activity and operational performance easier to understand across the organisation.",
    points: [
      "Maintain visibility of operational activity",
      "Review service and workflow progress",
      "Identify areas that need attention",
      "Support informed management decisions",
    ],
  },
];

export default function MinistryPage() {
  return (
    <main className="ministry-page">
      <style>{styles}</style>

      <section className="ministry-hero">
        <div className="ministry-wrap">
          <div className="ministry-overline">
            <span className="ministry-mark">M</span>
            <span>ADMIN HUB GLOBAL <i>/</i> PUBLIC-SECTOR DIGITAL SYSTEMS</span>
          </div>

          <p className="ministry-kicker">A connected service &amp; operations concept</p>
          <h1>Ministry<br /><em>OS.</em></h1>
          <p className="ministry-lead">
            One connected digital environment for the people who use public
            services, the staff who deliver them and the administrators who
            oversee them.
          </p>

          <div className="ministry-hero-actions">
            <a className="ministry-button ministry-button-dark" href="#the-system">
              Explore the system <span aria-hidden="true">↓</span>
            </a>
            <a className="ministry-text-link" href={presentationLink} target="_blank" rel="noopener noreferrer">
              Arrange a presentation <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="ministry-hero-note">
            <span>MINISTRY OF LABOUR &amp; HOME AFFAIRS</span>
            <span>BOTSWANA · CONCEPT DEMONSTRATION</span>
          </div>
        </div>
      </section>

      <section className="ministry-intro">
        <div className="ministry-wrap ministry-intro-grid">
          <p className="ministry-section-label">THE OPPORTUNITY <span>01 / 04</span></p>
          <div>
            <h2>Make public services easier to access — and easier to operate.</h2>
            <p>
              Digital services work best when the public experience and the
              work behind it are considered together. Ministry OS explores
              that connection: clearer information for citizens, more
              organised workflows for staff and better visibility for
              management.
            </p>
            <p>
              The concept is intended to complement wider digital-government
              initiatives by focusing on the Ministry’s service information,
              citizen interactions and internal operational coordination.
            </p>
          </div>
        </div>
      </section>

      <section className="ministry-system" id="the-system">
        <div className="ministry-wrap">
          <div className="ministry-section-heading">
            <p className="ministry-section-label">ONE SYSTEM · THREE EXPERIENCES <span>02 / 04</span></p>
            <h2>Different responsibilities.<br /><em>One connected picture.</em></h2>
            <p>
              Each experience is shaped around the people using it, while
              contributing to a more connected service environment.
            </p>
          </div>

          <div className="ministry-audience-list">
            {audiences.map((item) => (
              <article className="ministry-audience" key={item.number}>
                <div className="ministry-audience-number">{item.number}</div>
                <div className="ministry-audience-main">
                  <p className="ministry-audience-subtitle">{item.subtitle}</p>
                  <h3>{item.title}</h3>
                  <p className="ministry-audience-description">{item.description}</p>
                </div>
                <ul>
                  {item.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ministry-principles">
        <div className="ministry-wrap ministry-principles-grid">
          <div>
            <p className="ministry-section-label">DESIGNED AROUND REAL USE <span>03 / 04</span></p>
            <h2>Technology should make the next step <em>clear.</em></h2>
          </div>
          <div className="ministry-principle-list">
            <article>
              <span>01</span>
              <div><h3>Accessible</h3><p>Plain language, readable interfaces and mobile-first journeys that work for everyday users.</p></div>
            </article>
            <article>
              <span>02</span>
              <div><h3>Coordinated</h3><p>Public enquiries and internal work are treated as connected parts of service delivery.</p></div>
            </article>
            <article>
              <span>03</span>
              <div><h3>Visible</h3><p>Operational information can support clearer follow-up, accountability and management oversight.</p></div>
            </article>
            <article>
              <span>04</span>
              <div><h3>Adaptable</h3><p>The system can be evaluated against the Ministry’s actual processes, policies and technical environment.</p></div>
            </article>
          </div>
        </div>
      </section>

      <section className="ministry-demo">
        <div className="ministry-wrap ministry-demo-grid">
          <p className="ministry-section-label">ABOUT THE DEMONSTRATION <span>04 / 04</span></p>
          <div>
            <p className="ministry-demo-tag">WORKING SOFTWARE · FOR DISCUSSION</p>
            <h2>A practical demonstration, not just a proposal.</h2>
            <p>
              Ministry OS has been developed as working software to make the
              concept tangible and allow its journeys and interfaces to be
              explored. A presentation can walk through the citizen-facing
              experience, the staff workspace and the management perspective.
            </p>
            <div className="ministry-demo-caveat">
              <strong>Important distinction</strong>
              <p>
                This is an independently developed concept demonstration by
                Admin Hub Global. It is not an official government platform
                or a statement of Ministry adoption. Demonstration content
                uses sample information; it does not process official
                government applications, payments or transactions, and it
                does not replace 1Gov or existing government systems.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="ministry-closing">
        <div className="ministry-wrap">
          <p className="ministry-section-label">ADMIN HUB GLOBAL · BOTSWANA</p>
          <h2>Let’s put the system<br /><em>in the room.</em></h2>
          <p>
            An opportunity to demonstrate the working software, discuss the
            Ministry’s priorities and explore where a carefully scoped pilot
            could add value.
          </p>
          <div className="ministry-hero-actions">
            <a className="ministry-button ministry-button-light" href={presentationLink} target="_blank" rel="noopener noreferrer">
              Arrange a presentation <span aria-hidden="true">↗</span>
            </a>
            <Link className="ministry-back-link" href="/">Back to Admin Hub <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="ministry-closing-footer">
            <span>MINISTRY OS</span>
            <span>DESIGNED &amp; DEVELOPED BY ADMIN HUB GLOBAL</span>
          </div>
        </div>
      </section>
    </main>
  );
}

const styles = `
.ministry-page{--m-ink:#171a20;--m-copy:#4e535b;--m-muted:#6d727a;--m-line:#d9dcd9;--m-paper:#f7f8f5;--m-white:#fff;--m-blue:#2458e8;background:var(--m-paper);color:var(--m-ink);font-family:var(--font-sans),Arial,sans-serif}
.ministry-page *{box-sizing:border-box}
.ministry-page p{color:inherit}
.ministry-wrap{width:min(1200px,100%);margin:0 auto;padding-left:clamp(20px,5vw,48px);padding-right:clamp(20px,5vw,48px)}
.ministry-hero{background:#fff;border-bottom:1px solid var(--m-line)}
.ministry-hero .ministry-wrap{padding-top:34px;padding-bottom:30px}
.ministry-overline{display:flex;align-items:center;gap:12px;color:#555b64;font:800 10px/1.2 var(--font-mono),monospace;letter-spacing:.13em}
.ministry-mark{display:grid;place-items:center;width:34px;height:34px;border:1px solid #202b3c;border-radius:50%;color:#202b3c;font:800 16px/1 var(--font-display),sans-serif;letter-spacing:0}
.ministry-overline i{font-style:normal;color:#9ba0a7;padding:0 5px}
.ministry-kicker{margin-top:clamp(66px,10vw,126px);color:var(--m-blue)!important;font:800 10px/1.2 var(--font-mono),monospace;letter-spacing:.15em;text-transform:uppercase}
.ministry-hero h1{margin:22px 0 0;color:var(--m-ink);font:750 clamp(76px,13vw,166px)/.78 var(--font-display),Arial,sans-serif;letter-spacing:-.085em}
.ministry-hero h1 em,.ministry-section-heading h2 em,.ministry-principles h2 em,.ministry-closing h2 em{font-style:normal;color:var(--m-blue)}
.ministry-lead{max-width:760px;margin-top:36px;color:#343941!important;font-size:clamp(20px,2.5vw,30px);line-height:1.2;letter-spacing:-.035em}
.ministry-hero-actions{display:flex;align-items:center;flex-wrap:wrap;gap:22px;margin-top:34px}
.ministry-button{display:inline-flex;align-items:center;justify-content:space-between;gap:32px;min-height:52px;padding:0 20px;border:1px solid transparent;border-radius:999px;font-size:13px;font-weight:800}
.ministry-button-dark{background:var(--m-ink);color:#fff!important}
.ministry-button-dark:hover{background:#303640;color:#fff!important}
.ministry-button-light{background:#fff;color:var(--m-ink)!important}
.ministry-button-light:hover{background:#e9edf7;color:var(--m-ink)!important}
.ministry-text-link,.ministry-back-link{color:var(--m-ink)!important;font-size:13px;font-weight:800;text-decoration:underline;text-underline-offset:5px}
.ministry-hero-note,.ministry-closing-footer{display:flex;justify-content:space-between;gap:18px;margin-top:clamp(74px,10vw,122px);padding-top:17px;border-top:1px solid var(--m-line);color:var(--m-muted);font:800 9px/1.4 var(--font-mono),monospace;letter-spacing:.1em}
.ministry-intro,.ministry-system,.ministry-principles,.ministry-demo{border-bottom:1px solid var(--m-line)}
.ministry-intro-grid,.ministry-principles-grid,.ministry-demo-grid{display:grid;grid-template-columns:.62fr 1.38fr;gap:8vw;padding-top:clamp(76px,10vw,130px);padding-bottom:clamp(76px,10vw,130px)}
.ministry-section-label{display:flex;flex-direction:column;gap:10px;color:var(--m-muted)!important;font:800 10px/1.4 var(--font-mono),monospace;letter-spacing:.11em;text-transform:uppercase}
.ministry-section-label span{color:#9a9fa6;font-size:9px}
.ministry-intro h2,.ministry-demo h2{max-width:820px;color:var(--m-ink);font:700 clamp(38px,6vw,72px)/.98 var(--font-display),Arial,sans-serif;letter-spacing:-.065em}
.ministry-intro-grid>div>p:not(.ministry-section-label),.ministry-demo-grid>div>p:not(.ministry-demo-tag){max-width:720px;margin-top:24px;color:var(--m-copy);font-size:16px;line-height:1.75}
.ministry-system{background:#fff;padding-top:clamp(76px,10vw,126px);padding-bottom:clamp(76px,10vw,126px)}
.ministry-section-heading{display:grid;grid-template-columns:.62fr 1.38fr;gap:8vw;align-items:start}
.ministry-section-heading>.ministry-section-label{grid-column:1}
.ministry-section-heading h2{grid-column:2;margin:0;color:var(--m-ink);font:700 clamp(42px,6.5vw,78px)/.95 var(--font-display),Arial,sans-serif;letter-spacing:-.065em}
.ministry-section-heading>p:last-child{grid-column:2;max-width:650px;margin-top:18px;color:var(--m-copy);font-size:16px;line-height:1.65}
.ministry-audience-list{margin-top:68px;border-top:1px solid var(--m-line)}
.ministry-audience{display:grid;grid-template-columns:64px 1fr 1fr;gap:28px;padding:32px 0;border-bottom:1px solid var(--m-line)}
.ministry-audience-number{color:var(--m-blue);font:800 12px/1.4 var(--font-mono),monospace}
.ministry-audience-subtitle{color:var(--m-muted)!important;font:800 9px/1.4 var(--font-mono),monospace;letter-spacing:.1em;text-transform:uppercase}
.ministry-audience h3{margin-top:9px;color:var(--m-ink);font:700 clamp(28px,3vw,38px)/1 var(--font-display),Arial,sans-serif;letter-spacing:-.045em}
.ministry-audience-description{max-width:490px;margin-top:14px;color:var(--m-copy)!important;font-size:14px;line-height:1.7}
.ministry-audience ul{display:grid;align-content:start;gap:10px;margin:0;padding:0;list-style:none}
.ministry-audience li{position:relative;padding-left:18px;color:#343941;font-size:13px;line-height:1.55}
.ministry-audience li:before{content:"";position:absolute;left:0;top:.62em;width:6px;height:6px;border-radius:50%;background:var(--m-blue)}
.ministry-principles{background:#eef1f5}
.ministry-principles h2{max-width:600px;color:var(--m-ink);font:700 clamp(42px,6vw,72px)/.98 var(--font-display),Arial,sans-serif;letter-spacing:-.065em}
.ministry-principle-list{border-top:1px solid #cbd0d7}
.ministry-principle-list article{display:grid;grid-template-columns:42px 1fr;gap:18px;padding:22px 0;border-bottom:1px solid #cbd0d7}
.ministry-principle-list article>span{color:var(--m-blue);font:800 10px/1.6 var(--font-mono),monospace}
.ministry-principle-list h3{color:var(--m-ink);font-size:18px;font-weight:800}
.ministry-principle-list p{max-width:560px;margin-top:6px;color:var(--m-copy)!important;font-size:14px;line-height:1.65}
.ministry-demo{background:#fff}
.ministry-demo-tag{color:var(--m-blue)!important;font:800 10px/1.4 var(--font-mono),monospace;letter-spacing:.13em}
.ministry-demo h2{margin-top:14px}
.ministry-demo-caveat{margin-top:30px;padding:22px 24px;border-left:3px solid var(--m-blue);background:#f1f3f6}
.ministry-demo-caveat strong{color:var(--m-ink);font-size:13px}
.ministry-demo-caveat p{margin-top:8px;color:#454a52!important;font-size:13px;line-height:1.7}
.ministry-closing{background:#202b3c;color:#fff}
.ministry-closing .ministry-wrap{padding-top:clamp(82px,11vw,142px);padding-bottom:32px}
.ministry-closing .ministry-section-label{color:#c2cbd8!important}
.ministry-closing h2{margin-top:28px;color:#fff;font:700 clamp(58px,9vw,108px)/.88 var(--font-display),Arial,sans-serif;letter-spacing:-.075em}
.ministry-closing h2 em{color:#91adff}
.ministry-closing .ministry-wrap>p:not(.ministry-section-label){max-width:650px;margin-top:24px;color:#e1e6ee;font-size:16px;line-height:1.7}
.ministry-closing .ministry-hero-actions{margin-top:32px}
.ministry-closing-footer{margin-top:clamp(74px,10vw,120px);border-color:#526071;color:#c2cbd8}
.ministry-page a:focus-visible{outline:3px solid #2458e8;outline-offset:4px}
@media(max-width:760px){.ministry-intro-grid,.ministry-principles-grid,.ministry-demo-grid,.ministry-section-heading{grid-template-columns:1fr;gap:28px}.ministry-section-heading>.ministry-section-label,.ministry-section-heading h2,.ministry-section-heading>p:last-child{grid-column:1}.ministry-audience{grid-template-columns:34px 1fr;gap:14px 18px}.ministry-audience ul{grid-column:2}.ministry-hero-note,.ministry-closing-footer{flex-direction:column;gap:8px}.ministry-hero h1{font-size:clamp(76px,20vw,132px)}}
@media(max-width:420px){.ministry-overline{font-size:8px;letter-spacing:.08em}.ministry-mark{width:30px;height:30px}.ministry-lead{font-size:20px}.ministry-audience{padding:25px 0}.ministry-button{width:100%}.ministry-hero-actions{align-items:stretch;flex-direction:column;gap:18px}.ministry-text-link{align-self:flex-start}}
@media(prefers-reduced-motion:reduce){.ministry-page *{scroll-behavior:auto!important;transition:none!important}}
`;
