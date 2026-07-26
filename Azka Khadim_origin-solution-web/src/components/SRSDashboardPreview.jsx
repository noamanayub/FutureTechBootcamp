import React, { useState } from 'react';
import { 
  Sliders, Grid, CheckCircle, FileText, Download, Lock, RefreshCw, 
  Layers, Database, Shield, Activity, Terminal, ArrowUpRight, Sun, Moon, UploadCloud, Bell
} from 'lucide-react';

export default function SRSDashboardPreview({ onOpenAuth }) {
  const [activeTab, setActiveTab] = useState('asset-engine');
  
  // State for FR-1.2 & FR-1.3 (Asset Engine)
  const [showGridOverlay, setShowGridOverlay] = useState(true);
  const [assetPreviewTheme, setAssetPreviewTheme] = useState('dark');
  const [selectedAsset, setSelectedAsset] = useState('Primary Logo Mark (g↗)');

  // State for FR-2.1 & FR-2.2 (Project Tracker)
  const [projectMilestones, setProjectMilestones] = useState([
    { id: 1, name: 'Brand Identity & UI Kit Finalization', category: 'Branding', pct: 100, status: 'Approved', date: 'July 2026' },
    { id: 2, name: 'High-Contrast Design System Components', category: 'UI/UX', pct: 92, status: 'In Review', date: 'July 2026' },
    { id: 3, name: 'Core Microservices API & Auth Engine', category: 'Backend', pct: 78, status: 'In Progress', date: 'Q3 2026' },
    { id: 4, name: 'Client Portal & Dashboard Launch', category: 'Deployment', pct: 45, status: 'Scheduled', date: 'Q4 2026' }
  ]);

  const [notificationLogs, setNotificationLogs] = useState([
    { time: '10:42 AM', text: 'Brand Asset Engine validated SVG vector clear space margins [FR-1.2].', type: 'info' },
    { time: '09:15 AM', text: 'Milestone #1 "Brand Identity" approved by System Admin.', type: 'success' },
    { time: 'Yesterday', text: 'Automated TLS 1.3 security scan completed with 0 vulnerabilities.', type: 'security' }
  ]);

  // State for FR-4.3 (PDF Spec Generator)
  const [isCompilingPDF, setIsCompilingPDF] = useState(false);
  const [pdfCompiled, setPdfCompiled] = useState(false);

  // Milestone Approval Action (FR-2.2)
  const handleApproveMilestone = (id) => {
    setProjectMilestones(prev =>
      prev.map(m => m.id === id ? { ...m, pct: 100, status: 'Approved' } : m)
    );
    const item = projectMilestones.find(m => m.id === id);
    setNotificationLogs(prev => [
      { time: 'Just now', text: `Milestone "${item?.name}" marked as Approved [FR-2.2].`, type: 'success' },
      ...prev
    ]);
  };

  // PDF Generation Action (FR-4.3)
  const handleCompilePDF = () => {
    setIsCompilingPDF(true);
    setPdfCompiled(false);
    setTimeout(() => {
      setIsCompilingPDF(false);
      setPdfCompiled(true);
      setNotificationLogs(prev => [
        { time: 'Just now', text: 'ExportDocument() compiled crisp monochrome PDF specification report.', type: 'info' },
        ...prev
      ]);
    }, 1200);
  };

  return (
    <section id="srs-platform" className="py-24 bg-origin-dark relative border-t border-origin-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-origin-cyan/10 border border-origin-cyan/30 text-origin-cyan text-xs font-mono uppercase tracking-widest mb-3">
              03. SYSTEM FEATURES &amp; SRS SPECIFICATION
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Enterprise Digital Platform Preview
            </h2>
            <p className="text-slate-400 mt-2 max-w-2xl text-sm leading-relaxed">
              Interactive demo of the core functional modules specified in Section 3 &amp; 4 of SRS Document <span className="text-origin-cyan font-mono">SRS-OS-2026-V1.0</span>.
            </p>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs text-slate-400 bg-origin-card p-2 rounded-xl border border-origin-border">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
            <span>RESTful / gRPC / S3 Live Simulation</span>
          </div>
        </div>

        {/* Console Container */}
        <div className="glass-panel rounded-2xl border border-origin-border overflow-hidden shadow-2xl">
          
          {/* Navigation Bar / Tabs */}
          <div className="flex flex-wrap items-center justify-between bg-origin-black/80 border-b border-origin-border px-4 py-3 gap-4">
            
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setActiveTab('asset-engine')}
                className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all ${
                  activeTab === 'asset-engine'
                    ? 'bg-origin-cyan text-origin-black font-extrabold shadow-glow-cyan'
                    : 'text-slate-400 hover:text-white bg-origin-card/50'
                }`}
              >
                <Sliders className="w-3.5 h-3.5" />
                Brand Asset Engine (FR-1.0)
              </button>

              <button
                onClick={() => setActiveTab('project-tracker')}
                className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all ${
                  activeTab === 'project-tracker'
                    ? 'bg-origin-cyan text-origin-black font-extrabold shadow-glow-cyan'
                    : 'text-slate-400 hover:text-white bg-origin-card/50'
                }`}
              >
                <Activity className="w-3.5 h-3.5" />
                Execution Tracker (FR-2.0)
              </button>

              <button
                onClick={() => setActiveTab('doc-generator')}
                className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all ${
                  activeTab === 'doc-generator'
                    ? 'bg-origin-cyan text-origin-black font-extrabold shadow-glow-cyan'
                    : 'text-slate-400 hover:text-white bg-origin-card/50'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                PDF Spec Engine (FR-4.3)
              </button>

              <button
                onClick={() => setActiveTab('architecture')}
                className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all ${
                  activeTab === 'architecture'
                    ? 'bg-origin-cyan text-origin-black font-extrabold shadow-glow-cyan'
                    : 'text-slate-400 hover:text-white bg-origin-card/50'
                }`}
              >
                <Database className="w-3.5 h-3.5" />
                API &amp; Data Model
              </button>
            </div>

            <button
              onClick={onOpenAuth}
              className="text-xs font-mono text-origin-cyan hover:underline flex items-center gap-1"
            >
              <Lock className="w-3.5 h-3.5" />
              Portal Access: OAuth 2.0
            </button>
          </div>

          {/* Tab Body Content */}
          <div className="p-6 md:p-8">
            
            {/* TAB 1: Brand Asset Management & Vector Renderer (FR-1.1, FR-1.2, FR-1.3) */}
            {activeTab === 'asset-engine' && (
              <div className="grid lg:grid-cols-12 gap-8 items-center">
                
                {/* Left Controls */}
                <div className="lg:col-span-5 space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Vector Asset Renderer</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      FR-1.1 validates SVG/EPS vector formats. FR-1.2 auto-generates clear space grid indicators ('X' margins). FR-1.3 provides instant theme preview toggles.
                    </p>
                  </div>

                  <div className="space-y-4">
                    {/* Selected Asset Selector */}
                    <div>
                      <label className="text-xs font-mono text-slate-400 block mb-1.5">Select Vector Asset</label>
                      <select
                        value={selectedAsset}
                        onChange={(e) => setSelectedAsset(e.target.value)}
                        className="w-full bg-origin-card border border-origin-border rounded-lg px-3 py-2 text-xs text-white focus:border-origin-cyan outline-none"
                      >
                        <option>Primary Logo Mark (g↗)</option>
                        <option>Horizontal Wordmark (origin↗ SOLUTIONS)</option>
                        <option>Standalone App Icon (1024x1024)</option>
                      </select>
                    </div>

                    {/* Toggle Controls */}
                    <div className="flex flex-wrap items-center gap-4 pt-2">
                      <button
                        onClick={() => setShowGridOverlay(!showGridOverlay)}
                        className={`px-3 py-2 rounded-lg text-xs font-mono flex items-center gap-2 border ${
                          showGridOverlay
                            ? 'bg-origin-cyan/20 border-origin-cyan text-origin-cyan'
                            : 'bg-origin-card border-origin-border text-slate-400'
                        }`}
                      >
                        <Grid className="w-4 h-4" />
                        {showGridOverlay ? 'Grid Indicators: ON' : 'Grid Overlay: OFF'}
                      </button>

                      <div className="flex items-center gap-1 bg-origin-card p-1 rounded-lg border border-origin-border">
                        <button
                          onClick={() => setAssetPreviewTheme('dark')}
                          className={`p-1.5 rounded ${assetPreviewTheme === 'dark' ? 'bg-origin-cyan text-origin-black font-bold' : 'text-slate-400'}`}
                        >
                          <Moon className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setAssetPreviewTheme('light')}
                          className={`p-1.5 rounded ${assetPreviewTheme === 'light' ? 'bg-origin-cyan text-origin-black font-bold' : 'text-slate-400'}`}
                        >
                          <Sun className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Upload Simulation Box */}
                  <div className="p-4 rounded-xl border border-dashed border-origin-border bg-origin-dark/50 flex items-center justify-between text-xs text-slate-400">
                    <div className="flex items-center gap-3">
                      <UploadCloud className="w-5 h-5 text-origin-cyan" />
                      <span>Drag &amp; Drop SVG / EPS Vector Asset</span>
                    </div>
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                      FR-1.1 Validated
                    </span>
                  </div>
                </div>

                {/* Right Interactive Canvas */}
                <div className="lg:col-span-7">
                  <div
                    className={`rounded-2xl p-12 border flex flex-col items-center justify-center transition-all min-h-[300px] relative ${
                      assetPreviewTheme === 'dark'
                        ? 'bg-origin-black border-origin-border text-white'
                        : 'bg-white border-slate-300 text-black'
                    } ${showGridOverlay ? 'safe-space-grid' : ''}`}
                  >
                    <div className="relative">
                      {selectedAsset === 'Primary Logo Mark (g↗)' && (
                        <div className="flex items-center gap-4">
                          <div className={`w-20 h-20 rounded-2xl flex items-center justify-center relative border ${
                            assetPreviewTheme === 'dark' ? 'bg-origin-card border-origin-cyan' : 'bg-slate-100 border-slate-400'
                          }`}>
                            <span className={`font-black text-5xl ${assetPreviewTheme === 'dark' ? 'text-white' : 'text-black'}`}>g</span>
                            <ArrowUpRight className="w-8 h-8 text-origin-cyan absolute top-2 right-2" />
                          </div>
                          <div>
                            <div className="flex items-center gap-1">
                              <span className={`font-black text-4xl tracking-tight ${assetPreviewTheme === 'dark' ? 'text-white' : 'text-black'}`}>origin</span>
                              <span className="text-origin-cyan font-black text-4xl">↗</span>
                            </div>
                            <div className={`text-xs font-bold tracking-[0.3em] uppercase ${assetPreviewTheme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                              SOLUTIONS
                            </div>
                          </div>
                        </div>
                      )}

                      {selectedAsset === 'Horizontal Wordmark (origin↗ SOLUTIONS)' && (
                        <div className="flex items-center gap-2">
                          <span className={`font-black text-5xl tracking-tight ${assetPreviewTheme === 'dark' ? 'text-white' : 'text-black'}`}>origin</span>
                          <span className="text-origin-cyan font-black text-5xl">↗</span>
                          <span className={`text-sm font-semibold tracking-[0.25em] uppercase ml-4 ${assetPreviewTheme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                            SOLUTIONS
                          </span>
                        </div>
                      )}

                      {selectedAsset === 'Standalone App Icon (1024x1024)' && (
                        <div className="w-24 h-24 rounded-2xl bg-origin-dark border-2 border-origin-cyan flex items-center justify-center relative shadow-glow-cyan">
                          <span className="font-black text-6xl text-white">g</span>
                          <ArrowUpRight className="w-8 h-8 text-origin-cyan absolute top-2 right-2" />
                        </div>
                      )}

                      {/* Safe Spacing Labels */}
                      {showGridOverlay && (
                        <div className="absolute -inset-6 border border-dashed border-origin-cyan/60 pointer-events-none flex justify-between items-center px-1">
                          <span className="text-[10px] font-mono text-origin-cyan bg-origin-black/80 px-1">X-Spacing</span>
                          <span className="text-[10px] font-mono text-origin-cyan bg-origin-black/80 px-1">Clear Margin</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* TAB 2: Interactive Project Execution Dashboard (FR-2.1, FR-2.2) */}
            {activeTab === 'project-tracker' && (
              <div className="grid lg:grid-cols-12 gap-8">
                
                {/* Milestones Progress Bars (FR-2.1) */}
                <div className="lg:col-span-7 space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">Project Execution Tracker</h3>
                    <p className="text-xs text-slate-400">
                      FR-2.1 progress monitoring across website dev, branding, and digital growth milestones.
                    </p>
                  </div>

                  <div className="space-y-4">
                    {projectMilestones.map((m) => (
                      <div key={m.id} className="p-4 rounded-xl bg-origin-card border border-origin-border space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-white">{m.name}</span>
                            <span className="px-2 py-0.5 rounded bg-origin-dark text-[10px] text-slate-400 font-mono border border-origin-border">
                              {m.category}
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="font-mono text-origin-cyan font-bold">{m.pct}%</span>
                            {m.pct < 100 && (
                              <button
                                onClick={() => handleApproveMilestone(m.id)}
                                className="px-2.5 py-1 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 rounded text-[10px] font-semibold border border-emerald-500/30 transition-colors"
                              >
                                Approve Milestone
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Progress Bar */}
                        <div className="w-full h-2 rounded-full bg-origin-dark overflow-hidden p-0.5 border border-origin-border">
                          <div
                            className="h-full bg-gradient-to-r from-origin-cyan to-origin-electric rounded-full transition-all duration-700"
                            style={{ width: `${m.pct}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Real-time Notification Logs (FR-2.2) */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-mono text-slate-400 uppercase tracking-wider flex items-center gap-2">
                      <Bell className="w-4 h-4 text-origin-cyan" />
                      Milestone Event Logs (FR-2.2)
                    </h4>
                    <span className="text-[10px] font-mono text-origin-cyan">Realtime Feed</span>
                  </div>

                  <div className="bg-origin-black/90 p-4 rounded-xl border border-origin-border space-y-3 font-mono text-xs max-h-[300px] overflow-y-auto">
                    {notificationLogs.map((log, idx) => (
                      <div key={idx} className="pb-3 border-b border-slate-800 last:border-0 last:pb-0 space-y-1">
                        <div className="flex justify-between text-[10px] text-slate-500">
                          <span>{log.time}</span>
                          <span className="text-emerald-400 font-semibold">[EVENT LOGged]</span>
                        </div>
                        <p className="text-slate-300 leading-snug">{log.text}</p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* TAB 3: Automated Documentation Engine (FR-4.3) */}
            {activeTab === 'doc-generator' && (
              <div className="grid lg:grid-cols-12 gap-8 items-center">
                
                <div className="lg:col-span-6 space-y-6">
                  <div>
                    <div className="text-xs font-mono text-origin-cyan uppercase mb-1">FR-4.3 Documentation Engine</div>
                    <h3 className="text-2xl font-bold text-white">Automated PDF Specification Generator</h3>
                    <p className="text-xs text-slate-400 leading-relaxed mt-2">
                      Executes pseudocode function <span className="font-mono text-origin-cyan">ExportDocument(project_id, template_type)</span>. Fetches database records, applies WCAG AAA monochrome CSS stylesheet, and compiles PDF streams in under 3.0 seconds.
                    </p>
                  </div>

                  {/* Code snippet display */}
                  <div className="bg-origin-black p-4 rounded-xl border border-slate-800 font-mono text-xs space-y-1 text-slate-300">
                    <div className="text-slate-500">// SRS Pseudocode Function (FR-4.3)</div>
                    <div><span className="text-purple-400">FUNCTION</span> <span className="text-origin-cyan">ExportDocument</span>(project_id, template_type)</div>
                    <div className="pl-4">FETCH project_data FROM Database</div>
                    <div className="pl-4">APPLY Monochrome_CSS_StyleSheet</div>
                    <div className="pl-4">COMPILE PDF_Stream</div>
                    <div className="pl-4"><span className="text-emerald-400">RETURN</span> Download_URL</div>
                    <div><span className="text-purple-400">END FUNCTION</span></div>
                  </div>

                  <button
                    onClick={handleCompilePDF}
                    disabled={isCompilingPDF}
                    className="px-6 py-3 rounded-xl bg-origin-cyan hover:bg-cyan-400 text-origin-black font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 transition-all shadow-glow-cyan"
                  >
                    {isCompilingPDF ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        Compiling PDF Stream...
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4" />
                        Generate SRS PDF Document
                      </>
                    )}
                  </button>
                </div>

                {/* Simulated Document Preview Paper Sheet */}
                <div className="lg:col-span-6">
                  <div className="bg-white text-black p-6 rounded-xl shadow-2xl space-y-4 font-sans text-xs border border-slate-300">
                    <div className="flex justify-between items-center border-b pb-3 border-slate-200">
                      <div>
                        <div className="font-black text-base uppercase tracking-tight">ORIGIN SOLUTIONS</div>
                        <div className="text-[10px] text-slate-500">DOCUMENT ID: SRS-OS-2026-V1.0</div>
                      </div>
                      <span className="px-2 py-0.5 bg-black text-white text-[9px] font-mono rounded">OFFICIAL SPEC</span>
                    </div>

                    <div className="space-y-2">
                      <div className="font-bold text-sm">Software Requirements Specification (SRS)</div>
                      <p className="text-[11px] text-slate-600 leading-snug">
                        Enterprise Digital Platform &amp; Client Portal architecture baseline specification. Prepared for Origin Solutions Global Clients &amp; Engineering Team.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-[10px] font-mono bg-slate-100 p-3 rounded">
                      <div><span className="text-slate-500">Security:</span> TLS 1.3 / AES-256</div>
                      <div><span className="text-slate-500">SLA:</span> 99.9% Uptime</div>
                      <div><span className="text-slate-500">Latency:</span> &lt; 800ms Query</div>
                      <div><span className="text-slate-500">Theme:</span> High-Contrast</div>
                    </div>

                    {pdfCompiled && (
                      <div className="p-3 bg-emerald-100 text-emerald-800 rounded font-semibold text-[11px] flex items-center gap-2 animate-bounce">
                        <CheckCircle className="w-4 h-4 text-emerald-600" />
                        PDF Document Compiled Successfully! Ready for Client Download.
                      </div>
                    )}
                  </div>
                </div>

              </div>
            )}

            {/* TAB 4: API & Data Model Architecture */}
            {activeTab === 'architecture' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-white">System Data Model &amp; API Specifications</h3>
                  <p className="text-xs text-slate-400">
                    SRS Section 3.3 &amp; Section 5 entity relationships and microservices endpoints.
                  </p>
                </div>

                {/* API Endpoint Table */}
                <div className="overflow-x-auto rounded-xl border border-origin-border bg-origin-black/60">
                  <table className="w-full text-left border-collapse text-xs font-mono">
                    <thead>
                      <tr className="bg-origin-card border-b border-origin-border text-origin-cyan">
                        <th className="p-3">ENDPOINT / SERVICE</th>
                        <th className="p-3">PROTOCOL</th>
                        <th className="p-3">DATA FORMAT</th>
                        <th className="p-3">PURPOSE</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800 text-slate-300">
                      <tr>
                        <td className="p-3 text-white font-bold">Auth Service</td>
                        <td className="p-3 text-origin-cyan">OAuth 2.0 / JWT</td>
                        <td className="p-3">JSON</td>
                        <td className="p-3">Secure enterprise login &amp; SSO integration</td>
                      </tr>
                      <tr>
                        <td className="p-3 text-white font-bold">Asset Management API</td>
                        <td className="p-3 text-origin-cyan">RESTful / S3 SDK</td>
                        <td className="p-3">Multipart / SVG / PNG</td>
                        <td className="p-3">High-res logo &amp; guideline vector storage [FR-1.1]</td>
                      </tr>
                      <tr>
                        <td className="p-3 text-white font-bold">Reporting Pipeline</td>
                        <td className="p-3 text-origin-cyan">gRPC / HTML-PDF</td>
                        <td className="p-3">Binary / PDF</td>
                        <td className="p-3">Generating SRS &amp; compliance documentation [FR-4.3]</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Entity Schema Overview */}
                <div className="grid sm:grid-cols-4 gap-4 pt-2">
                  <div className="p-3 rounded-lg bg-origin-card border border-origin-border text-xs space-y-1">
                    <div className="font-bold text-origin-cyan font-mono">Organization</div>
                    <div className="text-[10px] text-slate-400">PK: org_id</div>
                    <div className="text-[10px] text-slate-500">Attributes: name, domain, brand_colors</div>
                  </div>
                  <div className="p-3 rounded-lg bg-origin-card border border-origin-border text-xs space-y-1">
                    <div className="font-bold text-origin-cyan font-mono">User (RBAC)</div>
                    <div className="text-[10px] text-slate-400">PK: user_id</div>
                    <div className="text-[10px] text-slate-500">Attributes: email, password_hash, role</div>
                  </div>
                  <div className="p-3 rounded-lg bg-origin-card border border-origin-border text-xs space-y-1">
                    <div className="font-bold text-origin-cyan font-mono">Project</div>
                    <div className="text-[10px] text-slate-400">PK: project_id</div>
                    <div className="text-[10px] text-slate-500">Attributes: title, service_type, pct</div>
                  </div>
                  <div className="p-3 rounded-lg bg-origin-card border border-origin-border text-xs space-y-1">
                    <div className="font-bold text-origin-cyan font-mono">BrandAsset</div>
                    <div className="text-[10px] text-slate-400">PK: asset_id</div>
                    <div className="text-[10px] text-slate-500">Attributes: file_path, clear_space_px</div>
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>
      </div>
    </section>
  );
}
