"use client";
import "./home.css";
import RegistrationModal from "../components/registration/RegistrationModal";
import { useState, useEffect } from "react";
import Head from "next/head";
import { oktaAuth } from "@/lib/okta";

export default function Home() {
  const [open, setOpen] = useState(false);
  // NEW: countdown state and effect
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  useEffect(() => {
    const milestones = [
      // new Date(2025, 11, 22, 0, 0, 0),
      new Date(2026, 0, 5, 0, 0, 0),
      new Date(2026, 0, 15, 0, 0, 0),
      new Date(2026, 0, 31, 0, 0, 0),
    ];

    let index = milestones.findIndex((d) => d.getTime() > Date.now());
    if (index === -1) index = milestones.length; // all milestones passed

    const update = () => {
      const pad = (n: number) => String(n).padStart(2, "0");

      // Advance through any milestones already reached
      while (
        index < milestones.length &&
        milestones[index].getTime() <= Date.now()
      ) {
        index++;
      }

      if (index >= milestones.length) {
        setTimeLeft({
          days: "00",
          hours: "00",
          minutes: "00",
          seconds: "00",
        } as unknown as typeof timeLeft);
        if (intervalId) clearInterval(intervalId);
        return;
      }

      const diff = milestones[index].getTime() - Date.now();
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setTimeLeft({
        days: pad(days),
        hours: pad(hours),
        minutes: pad(minutes),
        seconds: pad(seconds),
      } as unknown as typeof timeLeft);
    };

    let intervalId: ReturnType<typeof setInterval> | undefined;
    update();
    if (index < milestones.length) {
      intervalId = setInterval(update, 1000);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, []);
  async function logout() {
    await oktaAuth.signOut({
      postLogoutRedirectUri: "http://localhost:3000", // exact match!
    });
    oktaAuth.tokenManager.clear();
  }
  return (
    <>
      <Head>
        <meta name="robots" content="noindex" />
        <meta httpEquiv="X-Robots-Tag" content="noindex" />
      </Head>
      <header className="etihad-header">
        <div className="etihad-header-left">
          <img
            src="/assets/Etihad Logo 1.svg"
            alt="Etihad Logo"
            className="etihad-logo"
          />
        </div>

        <div className="etihad-header-right">
          <div
            className="profile-icon"
            onClick={async () => {
              await logout();
            }}
            style={{ cursor: "pointer" }}
          >
            <img
              src="/assets/companion.svg"
              alt="Profile"
              className="profile-img"
            />
          </div>
        </div>
      </header>
      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-bg-shapes"></div>

        <div className="hero-container">
          <div className="date-badge">Friday Jan 30 – Saturday Jan 31</div>

          <h1 className="hero-title">AI Hackathon 2026</h1>
          <p className="hero-subtitle">Prompt to product</p>

          <p className="hero-description">
            2 days of creative problem solving, collaboration and code-building,
            with bold prizes for winning and runner-up teams.
          </p>

          <p className="hero-description">
            {(() => {
              const now = new Date();
              const jan5 = new Date(2026, 0, 5, 0, 0, 0);
              const jan16 = new Date(2026, 0, 16, 0, 0, 0);
              const jan30 = new Date(2026, 0, 30, 0, 0, 0);

              if (now < jan5) return "Registration opens on Monday, January 5.";
              if (now < jan16)
                return "Registration closes on Friday, January 16.";
              if (now < jan30)
                return "Hackathon kicks off on Friday, January 30";
              return "Hackathon kicks off on Friday, January 30";
            })()}
          </p>

          <div className="countdown-wrapper">
            <div className="count-item">
              <div className="count-number">{timeLeft.days}</div>
              <div className="count-label">DAYS</div>
            </div>
            <div className="count-item">
              <div className="count-number">{timeLeft.hours}</div>
              <div className="count-label">HOURS</div>
            </div>
            <div className="count-item">
              <div className="count-number">{timeLeft.minutes}</div>
              <div className="count-label">MINUTES</div>
            </div>
            <div className="count-item">
              <div className="count-number">{timeLeft.seconds}</div>
              <div className="count-label">SECONDS</div>
            </div>
          </div>

          {/* <button
            onClick={() => {
              setOpen(true);
              document.body.style.overflow = "hidden";
            }}
            className="register-btn"
          >
            <div className="register-btn-text"> Register Now</div>
          </button> */}
        </div>
      </section>
      <RegistrationModal
        open={open}
        onClose={() => {
          setOpen(false);
          document.body.style.overflow = "";
        }}
      />
      {/* FEATURES */}
      <section className="features-section">
        <div className="features-container">
          <div className="feature-item">
            <div className="feature-icon">
              <img
                src="/assets/calendar.svg"
                alt="Clock icon"
                className="feature-icon-img"
              />
            </div>
            <div className="feature-title" style={{ color: "#111827" }}>
              48 Hours
            </div>
            <div className="feature-subtitle" style={{ color: "#111827" }}>
              Non-stop coding
            </div>
          </div>

          <div className="feature-item">
            <div className="feature-icon">
              <img
                src="/assets/companion.svg"
                alt="Participants icon"
                className="feature-icon-img"
              />
            </div>
            <div className="feature-title" style={{ color: "#111827" }}>
              500+ Participants
            </div>
            <div className="feature-subtitle" style={{ color: "#111827" }}>
              From around the world
            </div>
          </div>

          <div className="feature-item">
            <div className="feature-icon">
              <img
                src="/assets/location.svg"
                alt="Globe icon"
                className="feature-icon-img"
              />
            </div>
            <div className="feature-title" style={{ color: "#111827" }}>
              Hybrid Event
            </div>
            <div className="feature-subtitle" style={{ color: "#111827" }}>
              In-person &amp; virtual
            </div>
          </div>
        </div>
      </section>

      {/* PRIZES */}

      <section className="prizepool-section">
        <div className="container">
          <h2 className="section-title">Prize Pool</h2>
          <p className="section-sub">
            Stay tuned for more on the bold prizes for winning prototypes and
            team spirit!{" "}
          </p>

          <div className="prize-grid">
            {/* 2nd Place */}
            <div className="prize-card">
              <div className="prize-icon">
                <img src="/assets/loyalty.svg" alt="2nd place" />
              </div>
              <div className="prize-rank">2nd Place</div>
              <div className="prize-amount">
                {/* <span className="currency">$</span>
                <span className="amount">1,500</span> */}
                <span className="amount">SILVER</span>
              </div>
            </div>

            {/* 1st Place - Center Card */}
            <div className="prize-card center">
              <div className="grand-badge">Grand Prize</div>

              <div className="prize-icon">
                <img src="/assets/star.svg" alt="1st place" />
              </div>
              <div className="prize-rank">1st Place</div>
              <div className="prize-amount">
                {/* <span className="currency">$</span>
                <span className="amount">2,000</span> */}
                <span className="amount">GOLD</span>
              </div>
            </div>

            {/* 3rd Place */}
            <div className="prize-card">
              <div className="prize-icon">
                <img src="/assets/loyalty.svg" alt="3rd place" />
              </div>
              <div className="prize-rank">3rd Place</div>
              <div className="prize-amount">
                  {/* <span className="currency">$</span>
                  <span className="amount">1,000</span> */}
                  <span className="amount">BRONZE</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="registration-section">
        <h2 className="section-title" style={{ color: "#111827" }}>
          Registration Process
        </h2>
        <div className="section-subtitle" style={{ color: "#111827" }}>
          General Guidelines:
          <ul style={{ color: "#111827", margin: 0, paddingLeft: "1.25rem" }}>
            <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
              Teams can be between 2–7 people.
            </li>
            <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
              Each team must have at least one technically savvy member.
            </li>
            <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
              Team Leads can register themselves and their team members.
            </li>
            <li style={{ listStyleType: "disc", listStylePosition: "outside" }}>
              Recommendation: Form your team and refine the idea before
              registering.
            </li>
          </ul>
        </div>

        <div
          className="registration-steps"
          style={{
            display: "flex",
            alignItems: "stretch",
            gap: "16px",
            flexWrap: "nowrap",
          }}
        >
          <div
            className="step-card"
            style={{
              flex: "1 1 0",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              minHeight: 200,
              padding: "16px",
            }}
          >
            <div className="step-icon">
              <img
                src="/assets/team_registration.svg"
                alt="Team announcement"
                className="feature-icon-img"
              />
            </div>
            <h3 className="step-title" style={{ color: "#111827" }}>
              Team Registration
            </h3>
            <p className="step-desc" style={{ color: "#111827" }}>
              Complete the registration form with team leader details and add
              your team members (upto 8)
            </p>
          </div>

          <span
            className="step-arrow"
            style={{
              alignSelf: "center",
              flex: "0 0 auto",
            }}
          >
            <img
              src="/assets/right-arrow-icon.png"
              alt="Next step"
              className="feature-icon-img"
            />
          </span>

          <div
            className="step-card"
            style={{
              flex: "1 1 0",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              minHeight: 200,
              padding: "16px",
            }}
          >
            <div className="step-icon">
              <img
                src="/assets/member Autho.svg"
                alt="Team Member Validation"
                className="feature-icon-img"
              />
            </div>
            <h3 className="step-title" style={{ color: "#111827" }}>
              Team Member Validation
            </h3>
            <p className="step-desc" style={{ color: "#111827" }}>
              Verify all team member information and ensure everyone has
              confirmed their participation.
            </p>
          </div>

          <span
            className="step-arrow"
            style={{
              alignSelf: "center",
              flex: "0 0 auto",
            }}
          >
            <img
              src="/assets/right-arrow-icon.png"
              alt="Next step"
              className="feature-icon-img"
            />
          </span>

          <div
            className="step-card"
            style={{
              flex: "1 1 0",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              minHeight: 200,
              padding: "16px",
            }}
          >
            <div className="step-icon">
              <img
                src="/assets/idea_submission.svg"
                alt="Idea definition"
                className="feature-icon-img"
              />
            </div>
            <h3 className="step-title" style={{ color: "#111827" }}>
              Idea definition
            </h3>
            <p className="step-desc" style={{ color: "#111827" }}>
              Choose your hackathon challenge from AI/ML, Web3, Sustainability
              or Health Tech categories
            </p>
          </div>

          <span
            className="step-arrow"
            style={{
              alignSelf: "center",
              flex: "0 0 auto",
            }}
          >
            <img
              src="/assets/right-arrow-icon.png"
              alt="Next step"
              className="feature-icon-img"
            />
          </span>

          <div
            className="step-card"
            style={{
              flex: "1 1 0",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              minHeight: 200,
              padding: "16px",
            }}
          >
            <div className="step-icon">
              <div className="step-icon">
                <img
                  src="/assets/Team_announcement.svg"
                  alt="Team announcement"
                  className="feature-icon-img"
                />
              </div>
            </div>
            <h3 className="step-title" style={{ color: "#111827" }}>
              Final Team Announcement
            </h3>
            <p className="step-desc" style={{ color: "#111827" }}>
              Finalize and publish your team profile to participate in Etihad AI
              Hackathon 2026.
            </p>
          </div>
        </div>
      </section>

      <section className="about-section">
        <h2 className="section-title" style={{ color: "#111827" }}>
          About AI Hackathon
        </h2>
        {/* <p className="about-desc" style={{ color: "#111827" }}>
          Could you please confirm the following for the image below: Do we need
          to remove the text “How to Register”? For “General Guidelines”, should
          this be added in place of “How to Register”, or is there any other
          change required?
        </p> */}
        <p className="section-subtitle" style={{ color: "#111827" }}>
          What’s in it for you?
        </p>
        <div className="about-features">
          <div className="about-card">
            <div className="about-icon">
              <img
                src="/assets/lock-icon.svg"
                alt="Lock icon"
                className="feature-icon-img"
              />
            </div>
            <h3 className="about-title" style={{ color: "#111827" }}>
              Learn &amp; Build Skills
            </h3>
            <p className="about-text" style={{ color: "#111827" }}>
              We’re bringing you:
            </p>
            <ul
              className="about-text"
              style={{ color: "#111827", margin: 0, paddingLeft: "1.25rem" }}
            >
              <li
                style={{ listStyleType: "disc", listStylePosition: "outside" }}
              >
                Hands-on exposure to new tools and technologies.
              </li>
              <li
                style={{ listStyleType: "disc", listStylePosition: "outside" }}
              >
                An opportunity to experiment outside of your day-to-day.
              </li>
              <li
                style={{ listStyleType: "disc", listStylePosition: "outside" }}
              >
                Accelerated learning via our partner mentors and coaches.
              </li>
            </ul>
          </div>

          <div className="about-card">
            <div className="about-icon">
              <img
                src="/assets/Icon.png"
                alt="Innovation icon"
                className="feature-icon-img"
              />
            </div>
            <h3 className="about-title" style={{ color: "#111827" }}>
              Build Your Profile
            </h3>
            <p className="about-text" style={{ color: "#111827" }}>
              Use the opportunity to:
            </p>
            <ul
              className="about-text"
              style={{ color: "#111827", margin: 0, paddingLeft: "1.25rem" }}
            >
              <li
                style={{ listStyleType: "disc", listStylePosition: "outside" }}
              >
                Position yourself as a creative problem solver and contributor.
              </li>
              <li
                style={{ listStyleType: "disc", listStylePosition: "outside" }}
              >
                Build your visibility with our leadership team.
              </li>
            </ul>
          </div>

          <div className="about-card">
            <div className="about-icon">
              <img
                src="/assets/top-arrow.png"
                alt="Compete icon"
                className="feature-icon-img"
              />
            </div>
            <h3 className="about-title" style={{ color: "#111827" }}>
              Create Real Value
            </h3>
            <p className="about-text" style={{ color: "#111827" }}>
              Maintain focus on outcomes:
            </p>
            <ul
              className="about-text"
              style={{ color: "#111827", margin: 0, paddingLeft: "1.25rem" }}
            >
              <li
                style={{ listStyleType: "disc", listStylePosition: "outside" }}
              >
                Work on a problem that matters to you.
              </li>
              <li
                style={{ listStyleType: "disc", listStylePosition: "outside" }}
              >
                Convert your idea from concept to prototype.
              </li>
              <li
                style={{ listStyleType: "disc", listStylePosition: "outside" }}
              >
                Take a first step in influencing and shaping what’s next for us.
              </li>
            </ul>
          </div>

          <div className="about-card">
            <div className="about-icon">
              <img
                src="/assets/network.svg"
                alt="Network icon"
                className="feature-icon-img"
              />
            </div>
            <h3 className="about-title" style={{ color: "#111827" }}>
              Connect &amp; Collaborate
            </h3>
            <p className="about-text" style={{ color: "#111827" }}>
              Build your network:
            </p>
            <ul
              className="about-text"
              style={{ color: "#111827", margin: 0, paddingLeft: "1.25rem" }}
            >
              <li
                style={{ listStyleType: "disc", listStylePosition: "outside" }}
              >
                Connect with people you wouldn’t normally work with.
              </li>
              <li
                style={{ listStyleType: "disc", listStylePosition: "outside" }}
              >
                Some of the strongest bonds are formed when coming together to
                solve a common challenge.
              </li>
              <li
                style={{ listStyleType: "disc", listStylePosition: "outside" }}
              >
                Strengthen your sense of belonging.
              </li>
            </ul>
          </div>
        </div>
      </section>
      {/* <section className="event-schedule">
        <h2 className="schedule-title">Event Schedule</h2>
        <p className="schedule-subtitle">A day in the life of a participant</p>

        <div className="schedule-grid">
          <div className="schedule-day">
            <h3 className="schedule-heading">Day 1 - January 30</h3>
            <ul className="schedule-list">
              <li>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "flex-start",
                  }}
                >
                  <img
                    src="/assets/icon/time.svg"
                    alt="Time icon"
                    className="time-icon"
                    style={{
                      width: 24,
                      height: 24,
                      margin: "4px 8px 8px 0",
                      verticalAlign: "middle",
                    }}
                  />
                  <div>
                    <span className="time">9.00 AM</span>
                    <strong className="sub-head">
                      Registration & Check-in
                    </strong>
                    <p className="lower-sub-head">
                      Collect your badge and swag
                    </p>
                  </div>
                </div>
              </li>
              <li>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "flex-start",
                  }}
                >
                  <img
                    src="/assets/icon/time.svg"
                    alt="Time icon"
                    className="time-icon"
                    style={{
                      width: 24,
                      height: 24,
                      margin: "4px 8px 8px 0",
                      verticalAlign: "middle",
                    }}
                  />
                  <div>
                    <span className="time">10.00 AM</span>
                    <strong className="sub-head">Opening Ceremony</strong>
                    <p className="lower-sub-head">
                      Welcome and hackathon kickoff
                    </p>
                  </div>
                </div>
              </li>
              <li>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "flex-start",
                  }}
                >
                  <img
                    src="/assets/icon/time.svg"
                    alt="Time icon"
                    className="time-icon"
                    style={{
                      width: 24,
                      height: 24,
                      margin: "4px 8px 8px 0",
                      verticalAlign: "middle",
                    }}
                  />
                  <div>
                    <span className="time">11.00 AM</span>
                    <strong className="sub-head">Hacking Begins!</strong>
                    <p className="lower-sub-head">
                      Start building your dream project
                    </p>
                  </div>
                </div>
              </li>
              <li>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "flex-start",
                  }}
                >
                  <img
                    src="/assets/icon/time.svg"
                    alt="Time icon"
                    className="time-icon"
                    style={{
                      width: 24,
                      height: 24,
                      margin: "4px 8px 8px 0",
                      verticalAlign: "middle",
                    }}
                  />
                  <div>
                    <span className="time">1.00 PM</span>
                    <strong className="sub-head">Lunch Break</strong>
                    <p className="lower-sub-head">
                      Networking and meals provided
                    </p>
                  </div>
                </div>
              </li>
              <li>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "flex-start",
                  }}
                >
                  <img
                    src="/assets/icon/time.svg"
                    alt="Time icon"
                    className="time-icon"
                    style={{
                      width: 24,
                      height: 24,
                      margin: "4px 8px 8px 0",
                      verticalAlign: "middle",
                    }}
                  />
                  <div>
                    <span className="time">3.00 PM</span>
                    <strong className="sub-head">Workshop: AI/ML Basics</strong>
                    <p className="lower-sub-head">
                      Learn from industry experts
                    </p>
                  </div>
                </div>
              </li>
            </ul>
          </div>

          <div className="schedule-day">
            <h3 className="schedule-heading">Day 2 - January 31</h3>

            <ul className="schedule-list">
              <li>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "flex-start",
                  }}
                >
                  <img
                    src="/assets/icon/time.svg"
                    alt="Time icon"
                    className="time-icon"
                    style={{
                      width: 24,
                      height: 24,
                      margin: "4px 8px 8px 0",
                      verticalAlign: "middle",
                    }}
                  />
                  <div>
                    <span className="time">9.00 AM</span>
                    <strong className="sub-head">
                      Registration & Check-in
                    </strong>
                    <p className="lower-sub-head">
                      Collect your badge and swag
                    </p>
                  </div>
                </div>
              </li>
              <li>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "flex-start",
                  }}
                >
                  <img
                    src="/assets/icon/time.svg"
                    alt="Time icon"
                    className="time-icon"
                    style={{
                      width: 24,
                      height: 24,
                      margin: "4px 8px 8px 0",
                      verticalAlign: "middle",
                    }}
                  />
                  <div>
                    <span className="time">10.00 AM</span>
                    <strong className="sub-head">Opening Ceremony</strong>
                    <p className="lower-sub-head">
                      Welcome and hackathon kickoff
                    </p>
                  </div>
                </div>
              </li>
              <li>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "flex-start",
                  }}
                >
                  <img
                    src="/assets/icon/time.svg"
                    alt="Time icon"
                    className="time-icon"
                    style={{
                      width: 24,
                      height: 24,
                      margin: "4px 8px 8px 0",
                      verticalAlign: "middle",
                    }}
                  />
                  <div>
                    <span className="time">11.00 AM</span>
                    <strong className="sub-head">Hacking Begins!</strong>
                    <p className="lower-sub-head">
                      Start building your dream project
                    </p>
                  </div>
                </div>
              </li>
              <li>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "flex-start",
                  }}
                >
                  <img
                    src="/assets/icon/time.svg"
                    alt="Time icon"
                    className="time-icon"
                    style={{
                      width: 24,
                      height: 24,
                      margin: "4px 8px 8px 0",
                      verticalAlign: "middle",
                    }}
                  />
                  <div>
                    <span className="time">1.00 PM</span>
                    <strong className="sub-head">Lunch Break</strong>
                    <p className="lower-sub-head">
                      Networking and meals provided
                    </p>
                  </div>
                </div>
              </li>
              <li>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "flex-start",
                  }}
                >
                  <img
                    src="/assets/icon/time.svg"
                    alt="Time icon"
                    className="time-icon"
                    style={{
                      width: 24,
                      height: 24,
                      margin: "4px 8px 8px 0",
                      verticalAlign: "middle",
                    }}
                  />
                  <div>
                    <span className="time">3.00 PM</span>
                    <strong className="sub-head">Workshop: AI/ML Basics</strong>
                    <p className="lower-sub-head">
                      Learn from industry experts
                    </p>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section> */}
      <footer className="footer">
        <div className="footer-text">
          <div className="links">
            <a href="/terms">Terms and Conditions</a>
          </div>
          <div className="copyright">
            &copy; 2025 Etihad Airways. All rights reserved.
          </div>
        </div>
        <div className="social">
          <a
            href="https://www.linkedin.com/company/etihadairways"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <img
              src="https://www.etihad.com/content/dam/eag/etihadairways/etihadcom/2025/global/icons/social/footer-linkedin.svg"
              alt="LinkedIn"
              style={{ display: "inline-block" }}
            />
          </a>
          <a
            href="https://www.facebook.com/etihad"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
          >
            <img
              src="https://www.etihad.com/content/dam/eag/etihadairways/etihadcom/2025/global/icons/social/footer-fb.svg"
              alt="Facebook"
              style={{ display: "inline-block" }}
            />
          </a>
          <a
            href="https://www.instagram.com/etihad"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <img
              src="https://www.etihad.com/content/dam/eag/etihadairways/etihadcom/2025/global/icons/social/footer-insta.svg"
              alt="Instagram"
              style={{ display: "inline-block" }}
            />
          </a>
          <a
            href="https://x.com/etihad"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter"
          >
            <img
              src="https://www.etihad.com/content/dam/eag/etihadairways/etihadcom/2025/global/icons/social/footer-twitter.svg"
              alt="Twitter"
              style={{ display: "inline-block" }}
            />
          </a>
          <a
            href="https://www.youtube.com/EtihadAirways"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
          >
            <img
              src="https://www.etihad.com/content/dam/eag/etihadairways/etihadcom/2025/global/icons/social/footer-youtube.svg"
              alt="YouTube"
              style={{ display: "inline-block" }}
            />
          </a>
        </div>
      </footer>
    </>
  );
}
