import React from 'react';
import { Gallery6D } from '@/components/layout/gallery6';
import Benefits from './WebProjects';

const Projects: React.FC = () => {
  return (
    <>
      <section id="projects" className="py-12">
        <div className="container mx-auto px-4">
          <Gallery6D />
        </div>
      </section>
      <Benefits />
    </>
  );
};

export default Projects;