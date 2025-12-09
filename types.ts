import React from 'react';

export interface SocialMediaOption {
  id: string;
  name: string;
  // Fix: Updated logo type to be more specific for SVG elements, allowing React.cloneElement to pass SVG props like width and height without type errors.
  logo: React.ReactElement<React.SVGProps<SVGSVGElement>>;
  color: string; // Brand color for styling
  votes: number;
}
