import Chat from "./components/Chat";
import { useState } from "react";
import {
  Activity,
  Bot,
  LayoutDashboard,
  MessageSquare,
  Mic,
  Settings,
  Cpu,
  Zap,
  Globe,
  ShieldCheck,
  Clock3,
  Terminal,
  ChevronRight,
  Circle,
} from "lucide-react";
import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  const navigation = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Chat", icon: MessageSquare },
    { name: "Voice", icon: Mic },
    { name: "Activity", icon: Activity },
    { name: "Settings", icon: Settings },
  ];

  return (
    <div className="jarvis-app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <Bot size={27} />
          </div>
          <div>
            <h1>J.A.R.V.I.S.</h1>
            <span>PERSONAL AI SYSTEM</span>
          </div>
        </div>

        <div className="nav-label">MAIN MENU</div>

        <nav className="navigation">
  {navigation.map((item) => {
    const Icon = item.icon;

    return (
      <button
        key={item.name}
        className={`nav-item ${
          activePage === item.name ? "active" : ""
        }`}
        onClick={() => setActivePage(item.name)}
      >
        <Icon size={19} />
        <span>{item.name}</span>

        {activePage === item.name && (
          <ChevronRight size={16} className="nav-arrow" />
        )}
      </button>
    );
  })}
</nav>

        <div className="sidebar-bottom">
          <div className="connection-card">
            <div className="connection-heading">
              <Circle size={9} fill="#39e6a1" color="#39e6a1" />
              <span>SYSTEM ONLINE</span>
            </div>
            <p>JARVIS core initialized.</p>
            <div className="connection-line" />
            <span className="version">VERSION 0.2.0</span>
          </div>
          <div className="profile">
            <div className="profile-avatar">A</div>
            <div>
              <strong>Administrator</strong>
              <span>System Owner</span>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb">
            SYSTEM <span>/</span> {activePage.toUpperCase()}
          </div>
          <div className="topbar-right">
            <span className="live-indicator">
              <Circle size={8} fill="currentColor" />
              LOCAL SYSTEM
            </span>
            <div className="topbar-divider" />
            <span className="topbar-time">JARVIS v0.2.0</span>
          </div>
        </header>

        <section className="content">
          <div className="welcome-row">
            <div>
              <div className="eyebrow">
                <span /> PERSONAL INTELLIGENCE SYSTEM
              </div>
              <h2>
                Good day, <span>Sir.</span>
              </h2>
              <p className="welcome-description">
                All systems are standing by. How may I assist you today?
              </p>
            </div>
            <div className="date-display">
              <Clock3 size={16} />
              <span>JARVIS COMMAND CENTRE</span>
            </div>
          </div>

          {activePage === "Dashboard" && (
            <>
              <div className="status-grid">
                <StatusCard
                  icon={ShieldCheck}
                  label="SYSTEM STATUS"
                  value="Operational"
                  detail="Core services initialized"
                  color="green"
                />
                <StatusCard
                  icon={Cpu}
                  label="AI MODEL"
                  value="Qwen 3 · 1.7B"
                  detail="Running locally via Ollama"
                  color="blue"
                />
                <StatusCard
                  icon={Zap}
                  label="AI ENGINE"
                  value="Ollama"
                  detail="Local inference engine"
                  color="purple"
                />
                <StatusCard
                  icon={Globe}
                  label="NETWORK"
                  value="Localhost"
                  detail="127.0.0.1:8000"
                  color="cyan"
                />
              </div>

              <div className="dashboard-grid">
                <div className="panel core-panel">
                  <div className="panel-heading">
                    <div>
                      <span className="panel-kicker">CENTRAL PROCESSING</span>
                      <h3>JARVIS Core</h3>
                    </div>
                    <span className="online-tag">
                      <Circle size={7} fill="currentColor" />
                      ACTIVE
                    </span>
                  </div>

                  <div className="reactor">
                    <div className="reactor-ring ring-one" />
                    <div className="reactor-ring ring-two" />
                    <div className="reactor-ring ring-three" />
                    <div className="reactor-core">
                      <Bot size={48} />
                    </div>
                  </div>

                  <div className="core-caption">
                    <strong>Artificial Intelligence System</strong>
                    <span>Awaiting your instructions.</span>
                  </div>

                  <button
                    className="primary-button"
                    onClick={() => setActivePage("Chat")}
                  >
                    <MessageSquare size={17} />
                    INITIATE COMMUNICATION
                    <ChevronRight size={16} />
                  </button>
                </div>

                <div className="right-panels">
                  <div className="panel quick-panel">
                    <div className="panel-heading">
                      <div>
                        <span className="panel-kicker">COMMAND INTERFACE</span>
                        <h3>Quick Actions</h3>
                      </div>
                    </div>

                    <QuickAction
                      icon={MessageSquare}
                      title="Start a conversation"
                      description="Communicate with JARVIS"
                      onClick={() => setActivePage("Chat")}
                    />
                    <QuickAction
                      icon={Mic}
                      title="Voice interface"
                      description="Explore voice controls"
                      onClick={() => setActivePage("Voice")}
                    />
                    <QuickAction
                      icon={Terminal}
                      title="System activity"
                      description="View system information"
                      onClick={() => setActivePage("Activity")}
                    />
                  </div>

                  <div className="panel activity-panel">
                    <div className="panel-heading">
                      <div>
                        <span className="panel-kicker">SYSTEM LOG</span>
                        <h3>Recent Activity</h3>
                      </div>
                      <Activity size={18} className="muted-icon" />
                    </div>

                    <ActivityItem title="JARVIS core initialized" time="SESSION" />
                    <ActivityItem title="Ollama model detected" time="READY" />
                    <ActivityItem title="API connection configured" time="READY" />
                    <ActivityItem title="Desktop interface launched" time="NOW" />
                  </div>
                </div>
              </div>
            </>
          )}

         {/* CHAT MODULE */}
{activePage === "Chat" && <Chat />}

{/* OTHER MODULES */}
{["Voice", "Activity", "Settings"].includes(activePage) && (
  <div className="panel placeholder-panel">
    <div className="placeholder-icon">
      {activePage === "Voice" && <Mic size={32} />}
      {activePage === "Activity" && <Activity size={32} />}
      {activePage === "Settings" && <Settings size={32} />}
    </div>

    <span className="panel-kicker">JARVIS MODULE</span>
    <h3>{activePage}</h3>

    <p>
      This module is being prepared. Its functionality will be
      implemented in the next development stages.
    </p>

    <button
      className="secondary-button"
      onClick={() => setActivePage("Dashboard")}
    >
      Return to Dashboard
    </button>
  </div>
)}
        </section>
      </main>
    </div>
  );
}

function StatusCard({ icon: Icon, label, value, detail, color }) {
  return (
    <div className="panel status-card">
      <div className={`status-icon ${color}`}>
        <Icon size={20} />
      </div>
      <div className="status-info">
        <span>{label}</span>
        <strong>{value}</strong>
        <small>{detail}</small>
      </div>
    </div>
  );
}

function QuickAction({ icon: Icon, title, description, onClick }) {
  return (
    <button className="quick-action" onClick={onClick}>
      <div className="quick-icon"><Icon size={19} /></div>
      <div className="quick-text">
        <strong>{title}</strong>
        <span>{description}</span>
      </div>
      <ChevronRight size={16} className="muted-icon" />
    </button>
  );
}

function ActivityItem({ title, time }) {
  return (
    <div className="activity-item">
      <span className="activity-dot" />
      <span className="activity-title">{title}</span>
      <span className="activity-time">{time}</span>
    </div>
  );
}

export default App;