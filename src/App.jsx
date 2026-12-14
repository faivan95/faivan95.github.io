import { MotionConfig } from 'framer-motion';
import Navigation from './components/Navigation.jsx';
import Hero from './components/Hero.jsx';
import Stack from './components/Stack.jsx';
import Experience from './components/Experience.jsx';
import Education from './components/Education.jsx';
import Projects from './components/Projects.jsx';
import Publications from './components/Publications.jsx';
import Contact from './components/Contact.jsx';

export default function App() {
  return (
    // Respect the OS "reduce motion" setting for every animation.
    <MotionConfig reducedMotion="user">
      <Navigation />
      <main>
        <Hero />
        <Stack />
        <Experience />
        <Education />
        <Projects />
        <Publications />
      </main>
      <Contact />
    </MotionConfig>
  );
}
