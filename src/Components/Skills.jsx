import React from 'react';
import '../Styles/Skills.css';

const Skills = () => {
    return (
        <section className="skills-section" id="skills">
            <div className="skills-container">
                <h2 className="section-title">My Skills</h2>

                <div className="skills-grid">
                    {/* Existing Skills */}
                    <div className="skill-card">
                        <span role="img" aria-label="Python">💻</span>
                        <h3>Python</h3>
                        <p>Strong knowledge in Python fundamentals and scripting.</p>
                    </div>

                    <div className="skill-card">
                        <span role="img" aria-label="Web">🌐</span>
                        <h3>Web Technologies</h3>
                        <p>HTML, CSS, JavaScript, and building responsive UIs.</p>
                    </div>

                    <div className="skill-card">
                        <span role="img" aria-label="Database">🗃️</span>
                        <h3>Databases</h3>
                        <p>Basic knowledge of SQL, MySQL, and data retrieval queries.</p>
                    </div>

                    <div className="skill-card">
                        <span role="img" aria-label="Responsive Design">📱</span>
                        <h3>Responsive Design</h3>
                        <p>Designing web interfaces that adapt to mobile and desktop screens.</p>
                    </div>

                    <div className="skill-card">
                        <span role="img" aria-label="VSCode">🧰</span>
                        <h3>VS Code</h3>
                        <p>Skilled at using VS Code extensions and debugging features.</p>
                    </div>

                    <div className="skill-card">
                        <span role="img" aria-label="Problem Solving">🧠</span>
                        <h3>Problem Solving</h3>
                        <p>Quick learner with good logic and debugging skills.</p>
                    </div>

                    {/* 🔥 New Skills */}
                    <div className="skill-card">
                        <span role="img" aria-label="React">⚛️</span>
                        <h3>React.js</h3>
                        <p>Experience in building interactive and dynamic single-page applications.</p>
                    </div>

                    <div className="skill-card">
                        <span role="img" aria-label="Node">🟩</span>
                        <h3>Node.js & Express</h3>
                        <p>Backend development, REST APIs, and server-side scripting.</p>
                    </div>

                    <div className="skill-card">
                        <span role="img" aria-label="Git">🔧</span>
                        <h3>Git & GitHub</h3>
                        <p>Version control, collaboration, and project management with GitHub.</p>
                    </div>

                    <div className="skill-card">
                        <span role="img" aria-label="Cloud">☁️</span>
                        <h3>Cloud & Deployment</h3>
                        <p>Basic experience with AWS, Firebase, and deploying apps on Netlify/Vercel.</p>
                    </div>

                    <div className="skill-card">
                        <span role="img" aria-label="Cybersecurity">🛡️</span>
                        <h3>Cybersecurity</h3>
                        <p>Understanding of basic security practices, authentication, and encryption.</p>
                    </div>

                    <div className="skill-card">
                        <span role="img" aria-label="Teamwork">🤝</span>
                        <h3>Teamwork & Communication</h3>
                        <p>Strong collaboration skills with the ability to work in agile teams.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
