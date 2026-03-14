'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Shield, MapPin, Code, Terminal, X, Power, Activity, CheckCircle2, Lock, Cpu, AlertCircle, Zap } from 'lucide-react';
import { TeamService, TeamMember } from '@/lib/team-service';
import NeuralNetwork from '@/components/NeuralNetwork';

// --- PRESENTATION LAYER (React Components) ---

type SystemStatus = 'loading' | 'idle' | 'syncing' | 'ready' | 'booting' | 'active';

export default function BrandOSPage() {
  const teamService = useMemo(() => new TeamService(), []);
  const members = teamService.getAllMembers();
  
  const [showModal, setShowModal] = useState(false);
  const [systemStatus, setSystemStatus] = useState<SystemStatus>('loading');
  const [syncedNodes, setSyncedNodes] = useState<string[]>([]);
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);
  const [currentTypingLog, setCurrentTypingLog] = useState("");
  const [brandLogo, setBrandLogo] = useState<string | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const [introLogs, setIntroLogs] = useState<string[]>([]);
  const [showFinalReveal, setShowFinalReveal] = useState(false);

  // Initialize Logo and Loading
  useEffect(() => {
    const init = async () => {
      // Use a static local logo instead of generating one
      setBrandLogo('/logo.png');
      
      // Intro Sequence (0:00 - 0:30)
      const introLines = [
        "> Initializing Team_Protocol...",
        "> Loading Nodes [3/3]",
        "> System ready. Waiting for operator input."
      ];
      
      for (const line of introLines) {
        setIntroLogs(prev => [...prev, line]);
        await new Promise(resolve => setTimeout(resolve, 800));
      }
      
      setSystemStatus('idle');
    };
    init();
  }, []);

  const typeLog = async (text: string) => {
    setIsTyping(true);
    let currentText = "";
    for (let i = 0; i < text.length; i++) {
      currentText += text[i];
      setCurrentTypingLog(currentText);
      await new Promise(resolve => setTimeout(resolve, 30));
    }
    setTerminalLogs(prev => [...prev, text]);
    setCurrentTypingLog("");
    setIsTyping(false);
  };

  const toggleNodeSync = async (id: string) => {
    if (systemStatus === 'active' || systemStatus === 'booting' || isTyping) return;
    if (syncedNodes.includes(id)) return;

    const member = members.find(m => m.id === id);
    if (!member) return;

    const newSynced = [...syncedNodes, id];
    setSyncedNodes(newSynced);
    
    let scriptText = "";
    if (id === 'danny') {
      scriptText = "Danny: Hola, un gusto saludarlos. En este equipo creemos que la competencia nos impulsa a ser mejores, pero es el respeto mutuo lo que nos asegura el éxito. Mi función es cimentar nuestra landing con valores sólidos para que el usuario siempre se sienta en un entorno ético y confiable.";
    } else if (id === 'joseph') {
      scriptText = "Joseph: ¡Hola! ¿Alguna vez se han preguntado qué hay más allá de lo convencional? Mi motor es la curiosidad y la actualización constante. Estoy aquí para buscar soluciones proactivas, asegurando que nuestra landing no solo funcione, sino que siempre esté un paso adelante en innovación.";
    } else if (id === 'juanes') {
      scriptText = "Juanes: ¡Y aquí entra la verdadera magia técnica! Donde ven caos, yo aplico un pensamiento crítico para estructurar algoritmos eficientes. Mi rol es decodificar la complejidad de forma extrovertida y directa, para que cada clic en nuestra página sea una respuesta lógica y perfecta.";
    }

    await typeLog(scriptText);

    if (newSynced.length === 3) {
      setSystemStatus('ready');
      await typeLog("Protocolo Landing Page: COMPLETO.");
      await typeLog("Sincronizando redes neuronales finales...");
      setSystemStatus('active');
      setTimeout(() => setShowFinalReveal(true), 1000);
    }
  };

  if (systemStatus === 'loading') {
    return (
      <div className="fixed inset-0 z-[200] bg-black flex flex-col items-center justify-center p-8">
        <div className="w-full max-w-lg font-monospace text-emerald-500">
          {introLogs.map((log, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="mb-2"
            >
              {log}
            </motion.div>
          ))}
          <motion.div 
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 0.8, repeat: Infinity }}
            className="w-2 h-5 bg-emerald-500 inline-block align-middle"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-full bg-slate-950 overflow-hidden flex flex-col relative">
      {/* Background Neural Network */}
      <NeuralNetwork 
        activeNodesCount={syncedNodes.length} 
        isSystemActive={systemStatus === 'active'} 
      />

      {/* Main Dashboard */}
      <main className="flex-1 container py-6 flex flex-col lg:flex-row gap-6 relative z-10 overflow-hidden">
        
        {/* Left Section: Nodes and Logo */}
        <div className="lg:w-1/2 flex flex-col items-center justify-between gap-6 py-4">
          <div className="w-full flex flex-col items-center gap-12">
            <div className="flex flex-wrap justify-center items-center gap-6 w-full">
              {members.map((member, index) => {
                const isSynced = syncedNodes.includes(member.id);
                return (
                  <motion.div 
                    key={member.id}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.2 }}
                    onClick={() => toggleNodeSync(member.id)}
                    className={`relative group cursor-pointer transition-all duration-500 ${
                      isSynced ? 'scale-110' : 'hover:scale-105 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <div 
                      className="w-20 h-20 rounded-2xl flex items-center justify-center shadow-xl transition-all duration-500"
                      style={{ 
                        backgroundColor: isSynced ? member.color : `${member.color}15`,
                        boxShadow: isSynced ? `0 0 30px ${member.color}40` : 'none',
                        border: `1px solid ${isSynced ? member.color : 'rgba(255,255,255,0.1)'}`
                      }}
                    >
                      {isSynced ? <CheckCircle2 className="text-white w-8 h-8" /> : member.icon}
                    </div>
                    <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] font-bold tracking-widest uppercase text-slate-500">
                      {member.name}
                    </div>
                    {isSynced && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap bg-slate-900/80 border border-white/10 px-2 py-1 rounded text-[7px] font-monospace text-emerald-500"
                      >
                        {member.id === 'danny' && "INTEGRIDAD: 100%"}
                        {member.id === 'joseph' && "INNOVACION: 100%"}
                        {member.id === 'juanes' && "LOGICA: 100%"}
                      </motion.div>
                    )}
                  </motion.div>
                );
              })}
            </div>

            {/* Central Logo */}
            <motion.div 
              className="relative w-56 h-56 lg:w-72 lg:h-72"
              animate={systemStatus === 'active' ? { scale: 1.05 } : {}}
            >
              <motion.div 
                animate={{ 
                  scale: [1, 1.05, 1],
                  opacity: [0.2, 0.3, 0.2],
                  boxShadow: [
                    `0 0 40px rgba(16, 185, 129, ${0.1 + (syncedNodes.length * 0.2)})`,
                    `0 0 80px rgba(16, 185, 129, ${0.3 + (syncedNodes.length * 0.2)})`,
                    `0 0 40px rgba(16, 185, 129, ${0.1 + (syncedNodes.length * 0.2)})`
                  ]
                }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute inset-0 rounded-full bg-emerald-500/10 blur-3xl"
              />
              <div className="relative z-20 w-full h-full">
                {brandLogo ? (
                  <Image 
                    src={brandLogo} 
                    alt="Brand OS Logo" 
                    width={288} 
                    height={288} 
                    className={`w-full h-full object-contain rounded-3xl transition-all duration-1000 ${
                      syncedNodes.length > 0 ? 'drop-shadow-[0_0_20px_rgba(16,185,129,0.5)]' : 'grayscale opacity-20'
                    } ${systemStatus === 'active' ? 'drop-shadow-[0_0_40px_rgba(16,185,129,0.8)]' : ''}`} 
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-full h-full bg-slate-900 rounded-3xl flex items-center justify-center border border-white/5">
                    <Cpu className="w-20 h-20 text-emerald-500/10" />
                  </div>
                )}
              </div>
            </motion.div>
          </div>

          {/* QR Action at the bottom of left column */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowModal(true)}
            className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-8 py-3 rounded-full font-bold tracking-widest uppercase flex items-center gap-3 shadow-lg shadow-emerald-500/20 transition-all"
          >
            <Code size={20} />
            Portfolio QR
          </motion.button>
        </div>

        {/* Right Section: Vertical Console */}
        <div className="lg:w-1/2 flex flex-col min-h-0 h-full">
          <div className="terminal-window glass-dark flex-1 flex flex-col shadow-2xl border border-white/5 overflow-hidden">
            <div className="terminal-header d-flex align-items-center px-3 py-2 bg-slate-900/50 border-b border-white/5">
              <div className="d-flex gap-2">
                <div className="dot red"></div>
                <div className="dot yellow"></div>
                <div className="dot green"></div>
              </div>
              <div className="ms-4 terminal-title font-monospace uppercase">System Core Console</div>
            </div>
            
            <div className="flex-1 relative bg-slate-950/90 p-6 font-monospace text-sm overflow-hidden">
              <AnimatePresence>
                {showFinalReveal && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 z-50 bg-slate-950 flex flex-col items-center justify-center text-center p-8"
                  >
                    <motion.div
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: "spring", damping: 12 }}
                      className="mb-8"
                    >
                      {brandLogo && (
                        <Image 
                          src={brandLogo} 
                          alt="Official Logo" 
                          width={160} 
                          height={160} 
                          className="rounded-3xl shadow-[0_0_50px_rgba(16,185,129,0.4)]"
                        />
                      )}
                    </motion.div>
                    <motion.h2 
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      className="text-3xl font-bold text-white mb-4 tracking-tighter"
                    >
                      BRAND OS
                    </motion.h2>
                    <motion.p 
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.5 }}
                      className="text-emerald-500 tracking-[0.2em] uppercase text-[10px] font-bold"
                    >
                      &quot;Codigo con proposito, talento con impacto&quot;
                    </motion.p>
                    
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 1 }}
                      className="mt-8 flex gap-4"
                    >
                      <div className="flex flex-col items-center">
                        <div className="w-2 h-2 rounded-full bg-blue-500 mb-1 shadow-[0_0_10px_#3b82f6]" />
                        <span className="text-[6px] text-slate-500">ETHOS</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 mb-1 shadow-[0_0_10px_#10b981]" />
                        <span className="text-[6px] text-slate-500">PATHOS</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <div className="w-2 h-2 rounded-full bg-orange-500 mb-1 shadow-[0_0_10px_#f97316]" />
                        <span className="text-[6px] text-slate-500">LOGOS</span>
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="h-full overflow-y-auto custom-scrollbar pr-2">
                {terminalLogs.map((log, i) => (
                  <div key={i} className="text-emerald-500/80 mb-2 flex flex-col gap-1">
                    <span className="text-slate-700 text-[10px]">[{new Date().toLocaleTimeString()}]</span>
                    <span className="leading-relaxed">{log}</span>
                  </div>
                ))}
                {currentTypingLog && (
                  <div className="text-emerald-500 mb-2 flex flex-col gap-1">
                    <span className="text-slate-700 text-[10px]">[{new Date().toLocaleTimeString()}]</span>
                    <span className="leading-relaxed">{currentTypingLog}<span className="animate-pulse">_</span></span>
                  </div>
                )}
                {!isTyping && !currentTypingLog && systemStatus !== 'active' && (
                  <div className="text-slate-600 animate-pulse mt-2 text-xs">Waiting for node synchronization...</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* QR Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              className="absolute inset-0 bg-slate-950/90 backdrop-blur-xl"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative bg-slate-900 border border-white/10 rounded-3xl shadow-2xl p-8 max-w-md w-full text-center"
            >
              <button 
                onClick={() => setShowModal(false)}
                className="absolute top-6 right-6 text-slate-500 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>
              <h3 className="text-2xl font-bold mb-2 text-white">System Portfolio</h3>
              <p className="text-slate-400 mb-8 text-sm">Escanea para acceder al portafolio completo del equipo.</p>
              <div className="bg-slate-950 p-6 rounded-2xl mb-6 border border-white/5 inline-block">
                <Image 
                  src="https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=https://brand-os.tech&color=10b981&bgcolor=020617" 
                  alt="QR Code" 
                  width={200}
                  height={200}
                  className="rounded-xl shadow-sm"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="text-emerald-500 font-monospace text-xs tracking-widest bg-emerald-500/5 py-2 rounded-full border border-emerald-500/10">
                VIRTUAL_PORTFOLIO_LINK
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .glass-dark {
          background: rgba(2, 6, 23, 0.8);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.05);
        }
        .terminal-window {
          border-radius: 16px;
        }
        .dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
        }
        .dot.red { background: #ef4444; }
        .dot.yellow { background: #f59e0b; }
        .dot.green { background: #10b981; }
        .terminal-title {
          font-size: 0.6rem;
          color: #475569;
          letter-spacing: 2px;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(16, 185, 129, 0.2);
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
}
