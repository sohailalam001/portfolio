import About from '../components/About.jsx';
import Toolkit from '../components/Toolkit.jsx';
import GithubActivity from '../components/GithubActivity.jsx';
import FAQ from '../components/FAQ.jsx';
import PageIntro from './PageIntro.jsx';
import ScrollReveal from '../components/ScrollReveal.jsx';
import './DedicatedPage.css';
import './AboutPage.css';

function AboutPage() {
  return (
    <>
      <PageIntro
        description="I work across UI/UX design, frontend engineering, and backend architecture. My focus is building digital products that feel clear to use and stay dependable behind the interface."
        eyebrow="THE ENGINEER BEHIND THE CODE"
        title="SOHAIL ALAM."
      />
      <ScrollReveal><section aria-labelledby="about-story-heading" className="about-story-section">
        <div className="about-story-inner">
          <p className="about-story-index">01 / HOW I THINK ABOUT THE WORK</p>
          <h2 id="about-story-heading">GOOD SOFTWARE CONNECTS THE DETAILS.</h2>
          <div className="about-story-columns">
            <p>I enjoy the work that happens between a visual idea and a product people can use: understanding the workflow, deciding what belongs in the interface, and making the underlying system support it.</p>
            <p>That means moving comfortably between interaction design, React interfaces, API boundaries, data models, and the small loading and error states that make a product feel considered.</p>
          </div>
        </div>
      </section></ScrollReveal>
      <ScrollReveal><About /></ScrollReveal>
      <ScrollReveal><Toolkit /></ScrollReveal>
      <ScrollReveal><GithubActivity /></ScrollReveal>
      <ScrollReveal><FAQ /></ScrollReveal>
    </>
  );
}

export default AboutPage;
