import React, { useState } from 'react';
import { FaPython } from "react-icons/fa";
import { MdPrivacyTip } from "react-icons/md";
import '../Styles/Certifications.css';

// Import certificate images
import pythonCert from "../certificates/python_certificate-1.png";
import cyberCert from "../certificates/cybersecurity_certificate-1.png";
import tamilTypeCert from "../certificates/tamil_type-1.png";
import internshipLetter from "../certificates/internship_letterpad-1.png";

const CertificationPage = () => {
  // State to store selected certificate
  const [selectedCert, setSelectedCert] = useState(null);

  // List of all certifications
  const certifications = [
    {
      id: 1,
      title: "Python",
      issuer: "Apollo Institute • 2024",
      icon: <FaPython />,
      image: pythonCert,
    },
    {
      id: 2,
      title: "Introduction to Cybersecurity",
      issuer: "Skill India • 2024",
      icon: <MdPrivacyTip />,
      image: cyberCert,
    },
    {
      id: 3,
      title: "Tamil Typewriting",
      issuer: "Govt. Exam Board",
      icon: <i class="bi bi-file-text"></i>,
      image: tamilTypeCert,
    },
    {
      id: 4,
      title: "English Typewriting",
      issuer: "Govt. Exam Board",
      icon: <i class="bi bi-file-text-fill"></i>,
      image: <img src="/certificates/english_type-1.png" alt="English Certificate" />,
    },
    {
      id: 7,
      title: "Internship Letter",
      issuer: "Nextskill Technologies • 2025",
      icon: <i class="bi bi-envelope-paper"></i>,
      image: internshipLetter,
    },
  ];
  

  return (
    <section className="certification-section" id="certifications">
      <div className="certification-container">
        <h2 className="section-title">My Certifications</h2>

        {/* Certification Cards */}
        <div className="certification-grid">
          {certifications.map(cert => (
            <div
              key={cert.id}
              className="certification-card"
              onClick={() => setSelectedCert(cert)}
            >
              <span>{cert.icon}</span>
              <h3>{cert.title}</h3>
              <p>{cert.issuer}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Modal (Dynamic for all certificates) */}
      {selectedCert && (
        <div className="modal-overlay" onClick={() => setSelectedCert(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedCert(null)}>X</button>
            <h3>{selectedCert.title} Certificate</h3>
            <img
              src={selectedCert.image}
              alt={selectedCert.title}
              className="certificate-image"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default CertificationPage;
