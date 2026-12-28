import React from 'react';
import {
  Code2,
  Globe,
  Smartphone,
  Cloud,
  ShieldCheck,
  BarChart3,
} from 'lucide-react';

const ICON_MAP = {
  Code2,
  Globe,
  Smartphone,
  Cloud,
  ShieldCheck,
  BarChart3,
};

export default function ServiceIcon({ name, className = 'w-5 h-5' }) {
  const Icon = ICON_MAP[name] || Code2;
  return <Icon className={className} strokeWidth={1.75} aria-hidden="true" />;
}
