import React from 'react';
import useTypewriter from '../hooks/useTypewriter';
import './Home.css';

const Home: React.FC = () => {
  const { displayText, isTyping } = useTypewriter({ 
    text: "Hi, My name is Cristian", 
    speed: 100 
  });

  return (
    <>
      <header id="home"> 
        <div className="inside-bg"></div>
        <div className="wrap">
          <h1 className={isTyping ? 'typewriter-cursor' : ''}>
            {displayText}
          </h1>
          <p className="subtitle">Full Stack Developer</p>
          <p className="lead">
            I create scalable and maintainable digital solutions that balance 
            simplicity, performance and long-term value.
          </p>
        </div>
      </header>

      <section id="about">
        <h2>About Me</h2>
        <div className="wrap grid about">
          <div>
            <p>
              I'm a fun, responsible, and realistic person, focused on processes and results. 
              I like things clear and simple. I feel comfortable working in multidisciplinary teams, 
              where I can learn and contribute from different perspectives. I'm curious, direct, 
              and have a genuine interest in continuous improvement.
            </p>
            <p>Main Stack: TypeScript, React, Node, NestJS, PostgreSQL, AWS.</p>
          </div>
          <div>
            <div className="skills">
              <div className="skill">TypeScript</div>
              <div className="skill">JavaScript</div>
              <div className="skill">Nest.js</div>
              <div className="skill">React</div>
              <div className="skill">Node.js</div>
              <div className="skill">PostgreSQL</div>
              <div className="skill">MongoDB</div>
              <div className="skill">CSS / Tailwind</div>
              <div className="skill">Docker</div>
              <div className="skill">AWS</div>
              <div className="skill">Github</div>
              <div className="skill">Solidity</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;