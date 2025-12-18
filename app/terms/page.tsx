"use client";
import "../home.css";
import { useEffect } from "react";

export default function Terms() {
  useEffect(() => {
    // Set global styles for this page
    document.documentElement.style.backgroundColor = "#ffffff";
    document.body.style.backgroundColor = "#ffffff";
    
    // Cleanup on unmount
    return () => {
      document.documentElement.style.backgroundColor = "";
      document.body.style.backgroundColor = "";
    };
  }, []);

  return (
    <div style={{ 
      backgroundColor: "#ffffff", 
      minHeight: "100vh",
      width: "100%"
    }}>
      <header className="etihad-header">
        <div className="etihad-header-left">
          <img
            src="/assets/Etihad Logo 1.svg"
            alt="Etihad Logo"
            className="etihad-logo"
          />
        </div>
        <div className="etihad-header-right">
          <div className="profile-icon">
            <a href="/" style={{ textDecoration: "none" }}>
              <img
                src="/assets/companion.svg"
                alt="Home"
                className="profile-img"
                style={{ cursor: "pointer" }}
              />
            </a>
          </div>
        </div>
      </header>

      <main className="terms-container" style={{ 
        maxWidth: "800px", 
        margin: "0 auto", 
        padding: "40px 20px",
        color: "#111827",
        backgroundColor: "#ffffff",
        minHeight: "100vh"
      }}>
        <h1 style={{ 
          fontSize: "2.5rem", 
          fontWeight: "bold", 
          marginBottom: "2rem",
          textAlign: "center",
          color: "#111827"
        }}>
          AI Hackathon 2026 - Terms & Conditions
        </h1>

        <section style={{ marginBottom: "2rem" }}>
          <h2 style={{ 
            fontSize: "1.5rem", 
            fontWeight: "600", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            Purpose of the Hackathon
          </h2>
          <p style={{ 
            lineHeight: "1.6", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            The AI Hackathon 2026 is a DTI sponsored event, powered by our partners Microsoft, Google, AWS, Anthropic, Databricks and MBZUAI.
          </p>
          <p style={{ 
            lineHeight: "1.6", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            It is open to all Etihad employees and has been designed to encourage creative problem-solving, collaboration, and prototyping - leveraging different forms of AI - that support Etihad's strategic goals.
          </p>
          <p style={{ 
            lineHeight: "1.6", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            By participating, you agree to the following Terms and Conditions.
          </p>
        </section>

        <section style={{ marginBottom: "2rem" }}>
          <h2 style={{ 
            fontSize: "1.5rem", 
            fontWeight: "600", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            Eligibility
          </h2>
          <p style={{ 
            lineHeight: "1.6", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            Participation is voluntary but encouraged, and is limited to Etihad employees (with an @etihad.ae email address) and approved guests.
          </p>
          <p style={{ 
            lineHeight: "1.6", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            All participants must register using the official Hackathon companion application.
          </p>
          <p style={{ 
            lineHeight: "1.6", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            Etihad reserves the right to decline participation at its discretion.
          </p>
        </section>

        <section style={{ marginBottom: "2rem" }}>
          <h2 style={{ 
            fontSize: "1.5rem", 
            fontWeight: "600", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            Conduct & Participation Guidelines
          </h2>
          <p style={{ 
            lineHeight: "1.6", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            Treat all team members with respect and maintain a collaborative environment – always behaving ethically and professionally.
          </p>
          <p style={{ 
            lineHeight: "1.6", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            Do not engage in any activity that disrupts the Hackathon, jeopardizes safety, or violates Etihad policies.
          </p>
          <p style={{ 
            lineHeight: "1.6", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            Follow all instructions provided by the organizing team, mentors, &/or judges.
          </p>
        </section>

        <section style={{ marginBottom: "2rem" }}>
          <h2 style={{ 
            fontSize: "1.5rem", 
            fontWeight: "600", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            Use of Etihad Systems & Resources
          </h2>
          <p style={{ 
            lineHeight: "1.6", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            Participants may use Etihad devices, platforms, datasets, and APIs only for the purpose of the Hackathon.
          </p>
          <p style={{ 
            lineHeight: "1.6", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            Access to sensitive, confidential, or restricted systems beyond what is provided for the Hackathon is prohibited.
          </p>
          <p style={{ 
            lineHeight: "1.6", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            All use must comply with the company's Information Security and Acceptable Use policies.
          </p>
        </section>

        <section style={{ marginBottom: "2rem" }}>
          <h2 style={{ 
            fontSize: "1.5rem", 
            fontWeight: "600", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            Data Use & Privacy
          </h2>
          <p style={{ 
            lineHeight: "1.6", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            Any datasets provided during the Hackathon remain Etihad's property and must not be copied, shared, or used outside the event.
          </p>
          <p style={{ 
            lineHeight: "1.6", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            Participants may not use personal (PII), secret, confidential or sensitive data unless explicitly permitted and anonymized.
          </p>
          <p style={{ 
            lineHeight: "1.6", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            Teams and technology partners must adhere to Etihad's data protection and privacy standards.
          </p>
          <p style={{ 
            lineHeight: "1.6", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            Upon conclusion of the Hackathon, participants must delete any downloaded or locally stored data unless otherwise authorized.
          </p>
        </section>

        <section style={{ marginBottom: "2rem" }}>
          <h2 style={{ 
            fontSize: "1.5rem", 
            fontWeight: "600", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            Intellectual Property (IP)
          </h2>
          <p style={{ 
            lineHeight: "1.6", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            All inputs (code, tools, materials) and outputs (ideas, prototypes, code, designs, and materials) of the Hackathon remain Etihad's property.
          </p>
          <p style={{ 
            lineHeight: "1.6", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            Participants grant Etihad full rights to use, modify, commercialize, or discontinue any outputs.
          </p>
          <p style={{ 
            lineHeight: "1.6", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            Participants must comply with all licensing terms when using open-source libraries or external resources.
          </p>
        </section>

        <section style={{ marginBottom: "2rem" }}>
          <h2 style={{ 
            fontSize: "1.5rem", 
            fontWeight: "600", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            Confidentiality
          </h2>
          <p style={{ 
            lineHeight: "1.6", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            Participants may be exposed to internal strategies, technologies, or proprietary information.
          </p>
          <p style={{ 
            lineHeight: "1.6", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            All such information must be kept confidential and must not be shared further.
          </p>
          <p style={{ 
            lineHeight: "1.6", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            Public posting of code, screenshots, or solutions is not permitted unless the Etihad approves it.
          </p>
        </section>

        <section style={{ marginBottom: "2rem" }}>
          <h2 style={{ 
            fontSize: "1.5rem", 
            fontWeight: "600", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            Prizes & Recognition
          </h2>
          <p style={{ 
            lineHeight: "1.6", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            Prizes are awarded at the discretion of the judging panel based on criteria that will be shared ahead of time.
          </p>
          <p style={{ 
            lineHeight: "1.6", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            Etihad reserves the right to modify or withdraw prizes without prior notice.
          </p>
          <p style={{ 
            lineHeight: "1.6", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            Winning does not guarantee future product development, promotion, or additional compensation.
          </p>
        </section>

        <section style={{ marginBottom: "2rem" }}>
          <h2 style={{ 
            fontSize: "1.5rem", 
            fontWeight: "600", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            Health, Safety & Well-Being
          </h2>
          <p style={{ 
            lineHeight: "1.6", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            Participants are encouraged to take breaks and avoid unhealthy working patterns.
          </p>
          <p style={{ 
            lineHeight: "1.6", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            Etihad is not liable for any health issues resulting from voluntary overexertion during the Hackathon.
          </p>
        </section>

        <section style={{ marginBottom: "2rem" }}>
          <h2 style={{ 
            fontSize: "1.5rem", 
            fontWeight: "600", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            Liability & Responsibility
          </h2>
          <p style={{ 
            lineHeight: "1.6", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            Participants are responsible for their workstations, equipment, and conduct.
          </p>
          <p style={{ 
            lineHeight: "1.6", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            Etihad is not responsible for lost data, system outages, or technical interruptions.
          </p>
        </section>

        <section style={{ marginBottom: "2rem" }}>
          <h2 style={{ 
            fontSize: "1.5rem", 
            fontWeight: "600", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            Disqualification
          </h2>
          <p style={{ 
            lineHeight: "1.6", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            Etihad may disqualify participants or teams for: violating these Terms & Conditions, plagiarism or misuse of data, attempting to sabotage other teams, unethical behaviour or policy breaches.
          </p>
        </section>

        <section style={{ marginBottom: "2rem" }}>
          <h2 style={{ 
            fontSize: "1.5rem", 
            fontWeight: "600", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            Amendments
          </h2>
          <p style={{ 
            lineHeight: "1.6", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            Etihad may update, modify, or clarify these Terms & Conditions at any time. Participants will be notified of material changes.
          </p>
        </section>

        <section style={{ marginBottom: "3rem" }}>
          <h2 style={{ 
            fontSize: "1.5rem", 
            fontWeight: "600", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            Acceptance
          </h2>
          <p style={{ 
            lineHeight: "1.6", 
            marginBottom: "1rem",
            color: "#111827"
          }}>
            By registering for or participating in the Hackathon, you acknowledge that you have read, understood, and agree to these Terms and Conditions.
          </p>
        </section>

        <div style={{ 
          textAlign: "center", 
          marginTop: "3rem",
          paddingTop: "2rem",
          borderTop: "1px solid #e5e7eb"
        }}>
          <a 
            href="/" 
            style={{ 
              color: "#3B82F6",
              textDecoration: "none",
              fontSize: "1.1rem",
              fontWeight: "500"
            }}
          >
            ← Back to Home
          </a>
        </div>
      </main>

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
    </div>
  );
}