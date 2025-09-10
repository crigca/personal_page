import React from 'react';
import useMatrixNotification from '../hooks/useMatrixNotification';
import './Resume.css';

const Resume: React.FC = () => {
  const { showNotification } = useMatrixNotification();

  const handleDownload = () => {
    showNotification('SUCCESS', 'CV accessed successfully');
    console.log('CV downloaded by user');
  };

  return (
    <>
      <header id="home" className="page-header">
        <div className="inside-bg"></div>
        <div className="wrap">
          <h1>Resume</h1>
          <div className="btns" aria-label="Acciones">
            <a 
              className="btn download" 
              href="/assets/cv/Resume-Cristian.Calvo.pdf" 
              download
              onClick={handleDownload}
            >
              ⬇ Download PDF
            </a>
          </div>
        </div>
      </header>

      <section id="about">
        <h2>Resume Summary</h2>
        <div className="wrap grid about">
          <div>
            <p>
              Full Stack Developer with experience in object-oriented programming, design patterns, and backend development with TypeScript. I have practical experience building and deploying web applications.
            </p>
            <p>
              I specialize in JavaScript, TypeScript, Node.js, and React, with knowledge in RESTful API development, NestJS, and databases. Familiar with agile methodologies (Scrum), SOLID principles, and tools like Docker, Linux, and GitHub.
            </p>
            <p>
              I've developed notable projects such as a CRUD application for check management using NestJS and PostgreSQL. Currently training in soft skills like complex problem solving, while also self-studying Solidity for blockchain development.
            </p>
            <p>
              I'm a proactive person with a problem-solving mindset, capable of working independently and under pressure. I have a genuine interest in blockchain, financial markets, and continuous learning.
            </p>
          </div>
          <div>
            
          </div>
        </div>
      </section>
    </>
  );
};

export default Resume;