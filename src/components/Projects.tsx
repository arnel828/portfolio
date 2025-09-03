import React from 'react';
import { Gallery6D } from '@/components/layout/gallery6';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-12">
      <div className="container mx-auto px-4">
        {/* <h2 className="text-3xl font-bold text-center mb-8">My Projects</h2> */}
        <Gallery6D />
      </div>
    </section>
  );
};

export default Projects;