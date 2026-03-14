import React from 'react';
import { Shield, MapPin, Code } from 'lucide-react';

export interface TeamMember {
  id: string;
  name: string;
  rhetoricalValue: string;
  description: string;
  color: string;
  icon: React.ReactNode;
  progress: number;
}

export class TeamService {
  private members: TeamMember[] = [
    {
      id: 'danny',
      name: 'Danny',
      rhetoricalValue: 'Ethos',
      description: 'El Nodo de Integridad: Respeto y Competencia',
      color: '#3b82f6', // Blue
      icon: React.createElement(Shield, { className: "w-8 h-8" }),
      progress: 100,
    },
    {
      id: 'joseph',
      name: 'Joseph',
      rhetoricalValue: 'Pathos',
      description: 'El Nodo de Innovación: Curiosidad Proactiva',
      color: '#10b981', // Green
      icon: React.createElement(MapPin, { className: "w-8 h-8" }),
      progress: 100,
    },
    {
      id: 'juanes',
      name: 'Juanes',
      rhetoricalValue: 'Logos',
      description: 'El Nodo Lógico: Pensamiento Crítico',
      color: '#f97316', // Orange
      icon: React.createElement(Code, { className: "w-8 h-8" }),
      progress: 100,
    },
  ];

  getAllMembers(): TeamMember[] {
    return this.members;
  }
}
