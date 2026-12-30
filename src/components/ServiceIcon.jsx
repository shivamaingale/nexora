import React from 'react';
import {
  Globe,
  Code2,
  Smartphone,
  PenTool,
  Compass,
  Cloud,
  Lightbulb,
  ShieldCheck,
  Users,
  Layers,
} from 'lucide-react';

const ICON_MAP = {
  Globe,
  Code2,
  Smartphone,
  PenTool,
  Compass,
  Cloud,
  Lightbulb,
  ShieldCheck,
  Users,
  Layers,
};

export function ServiceIcon({ name, className = 'h-6 w-6' }) {
  const IconComponent = ICON_MAP[name] || Globe;
  return <IconComponent className={className} aria-hidden="true" />;
}
