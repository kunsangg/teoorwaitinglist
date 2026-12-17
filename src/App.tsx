import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Cursor } from './components/Cursor';
import { Credentials } from './components/Credentials';
import { initMotion, lockScroll, scrollToTarget } from './lib/motion';
import { Hero } from './components/Hero';
import { WorkSection, WorkflowItem } from './components/WorkSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { PlayerModal } from './components/PlayerModal';

export default function App() {
  const [selectedWorkflow, setSelectedWorkflow] = useState<WorkflowItem | null>(null);

  useEffect(() => initMotion(), []);

  useEffect(() => {
    lockScroll(!!selectedWorkflow);
  }, [selectedWorkflow]);

  const handleScrollTo = (id: string) => scrollToTarget(id);

  const handleApplyPilotFromModal = () => {
    setSelectedWorkflow(null);
    setTimeout(() => {
      handleScrollTo('s-contact');
    }, 150);
  };

  return (
    <div className="a-main" id="a-main">
      {/* Intro curtain: lifts once the page is ready */}
      <div className="page-curtain" aria-hidden="true">
        <span>teoor</span>
      </div>
      <Cursor />

      {/* Floating Navigation: Work & Apply Now */}
      <Navbar onScrollTo={handleScrollTo} />

      {/* Main Page Content */}
      <main id="a-scroll">
        <Hero />
        <Credentials />
        <WorkSection onSelectWorkflow={(item) => setSelectedWorkflow(item)} />
        <ContactSection />
        <Footer />
      </main>

      {/* Fullscreen Workflow Detail Modal */}
      {selectedWorkflow && (
        <PlayerModal
          workflow={selectedWorkflow}
          onClose={() => setSelectedWorkflow(null)}
          onApplyPilot={handleApplyPilotFromModal}
        />
      )}
    </div>
  );
}
