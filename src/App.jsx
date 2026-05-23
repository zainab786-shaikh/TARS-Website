import React, { useState, useEffect, useRef } from 'react';
import { 
  Cpu, 
  Terminal, 
  Settings, 
  Radio, 
  Compass, 
  Sliders, 
  Mail, 
  Phone, 
  MapPin, 
  Activity, 
  Navigation, 
  Eye, 
  ShieldAlert, 
  Globe, 
  Layers, 
  ChevronRight, 
  ExternalLink,
  Clock,
  BatteryCharging,
  Wifi,
  Workflow
} from 'lucide-react';

export default function App() {
  // Preloader boot states
  const [bootProgress, setBootProgress] = useState(0);
  const [bootLogs, setBootLogs] = useState([]);
  const [bootComplete, setBootComplete] = useState(false);
  const [systemLoaded, setSystemLoaded] = useState(false);
  
  // Custom cursor states
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [ringPos, setRingPos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  
  // Showcase dashboard states
  const [activeSpec, setActiveSpec] = useState('nav');
  const [telemetry, setTelemetry] = useState({
    cpu: 42,
    temp: 35.8,
    signal: -68,
    voltage: 24.2,
    speed: 0.0,
    range: 12.4
  });
  const [consoleLogs, setConsoleLogs] = useState([]);

  // Form overlay state
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formSending, setFormSending] = useState(false);

  // Nav scrollspy state
  const [activeSection, setActiveSection] = useState('home');

  // Refs for animation & canvas
  const networkCanvasRef = useRef(null);
  const waveCanvasRefVision = useRef(null);
  const waveCanvasRefMission = useRef(null);
  const aboutCanvasRef = useRef(null);
  const cursorDotRef = useRef(null);
  const cursorRingRef = useRef(null);
  const sectionRefs = {
    home: useRef(null),
    about: useRef(null),
    vision: useRef(null),
    showcase: useRef(null),
    departments: useRef(null),
    contact: useRef(null)
  };

  // ==========================================================================
  // 1. BOOT SEQUENCE SIMULATION (PRELOADER)
  // ==========================================================================
  useEffect(() => {
    const bootSequences = [
      { text: "INITIALIZING TARS ROBOTICS SYSTEM BRIDGE...", delay: 100 },
      { text: "CONNECTING TO MULTI-AXIS ROVER TELEMETRY... SECURE", delay: 350 },
      { text: "MOUNTING CORE SENSOR MATRIX ARRAY... 100%", delay: 650 },
      { text: "CALIBRATING ROTATIONAL CHASSIS SERVOMOTORS... OK", delay: 1000 },
      { text: "CALIBRATING ROBOTIC JOINT ACTUATORS... CALIBRATED", delay: 1400 },
      { text: "BOOTING REAL-TIME COMPUTER VISION SUITE... ACTIVE", delay: 1800 },
      { text: "ESTABLISHING ULTRASONIC ARRAY SENSORS MESH... ACTIVE", delay: 2200 },
      { text: "INITIALIZING SLAM AUTONOMOUS NAVIGATION MODELS... 100%", delay: 2600 },
      { text: "SYNCHRONIZING SECURE sub-GHz CONTROL CHANNEL... LINKED", delay: 3000 },
      { text: "TARS SYSTEM ONLINE. DEPLOYING INTERFACE DIAGNOSTICS...", delay: 3400 }
    ];

    let currentLogIndex = 0;
    const progressInterval = setInterval(() => {
      setBootProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setBootComplete(true);
          // Automatically trigger boot transition after a small 600ms satisfying delay!
          setTimeout(() => {
            handleBootTrigger();
          }, 600);
          return 100;
        }
        return prev + 1;
      });
    }, 45);

    const logTimeout = () => {
      if (currentLogIndex < bootSequences.length) {
        const seq = bootSequences[currentLogIndex];
        setTimeout(() => {
          setBootLogs(prev => [...prev, seq]);
          currentLogIndex++;
          logTimeout();
        }, seq.delay - (currentLogIndex > 0 ? bootSequences[currentLogIndex - 1].delay : 0));
      }
    };
    logTimeout();

    return () => {
      clearInterval(progressInterval);
    };
  }, []);

  const handleBootTrigger = () => {
    setSystemLoaded(true);
    // Smooth transition scroll-spy visibility
    setTimeout(() => {
      const revealElements = document.querySelectorAll('.reveal');
      revealElements.forEach(el => el.classList.add('revealed'));
    }, 200);
  };

  // ==========================================================================
  // 2. CYBER CURSOR LERP AND DUAL TRAIL
  // ==========================================================================
  useEffect(() => {
    if (!systemLoaded) return;

    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e) => {
      const hoverableTags = ['A', 'BUTTON', 'INPUT', 'TEXTAREA', 'SELECT', 'LABEL', 'SPAN'];
      const target = e.target;
      const isInteractable = hoverableTags.includes(target.tagName) || 
                            target.closest('.hotspot-node') || 
                            target.closest('.feature-btn') ||
                            target.closest('.social-link') ||
                            target.getAttribute('role') === 'button';
      setIsHovered(!!isInteractable);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    // Custom Lerp loop for the cursor ring
    let animationFrameId;
    let currentX = 0;
    let currentY = 0;

    const updateRing = () => {
      setMousePos(prevMouse => {
        currentX += (prevMouse.x - currentX) * 0.15;
        currentY += (prevMouse.y - currentY) * 0.15;
        setRingPos({ x: currentX, y: currentY });
        return prevMouse;
      });
      animationFrameId = requestAnimationFrame(updateRing);
    };
    updateRing();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(animationFrameId);
    };
  }, [systemLoaded]);

  // ==========================================================================
  // 3. NEURAL NETWORK CANVAS BACKGROUND
  // ==========================================================================
  useEffect(() => {
    if (!systemLoaded) return;

    const canvas = networkCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    // Particle class
    class Particle {
      constructor(width, height) {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.radius = Math.random() * 1.5 + 1;
      }
      update(width, height) {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = '#06b6d4';
        ctx.shadowBlur = 4;
        ctx.shadowColor = '#06b6d4';
        ctx.fill();
        ctx.shadowBlur = 0; // Reset
      }
    }

    const particles = Array.from({ length: 70 }, () => new Particle(canvas.width, canvas.height));

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.update(canvas.width, canvas.height);
        p.draw();
      });

      // Connect particles
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(124, 58, 237, ${0.18 * (1 - dist / 100)})`;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [systemLoaded]);

  // ==========================================================================
  // 4. SINE-WAVE BLUEPRINT CANVASES (MISSION & VISION CARDS)
  // ==========================================================================
  useEffect(() => {
    if (!systemLoaded) return;

    const renderSineWave = (canvas, color) => {
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      let angle = 0;
      let animId;

      const resize = () => {
        canvas.width = canvas.parentElement.clientWidth;
        canvas.height = 80;
      };
      resize();
      window.addEventListener('resize', resize);

      const draw = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.beginPath();
        ctx.lineWidth = 1.2;
        ctx.strokeStyle = color;

        for (let x = 0; x < canvas.width; x++) {
          const y = Math.sin(x * 0.015 + angle) * 15 + 40 + Math.cos(x * 0.005 + angle) * 5;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Draw sub grid points
        ctx.fillStyle = 'rgba(6, 182, 212, 0.08)';
        for (let gx = 0; gx < canvas.width; gx += 20) {
          for (let gy = 0; gy < canvas.height; gy += 15) {
            ctx.fillRect(gx, gy, 1, 1);
          }
        }

        angle += 0.025;
        animId = requestAnimationFrame(draw);
      };
      draw();

      return () => {
        window.removeEventListener('resize', resize);
        cancelAnimationFrame(animId);
      };
    };

    const cleanupVision = renderSineWave(waveCanvasRefVision.current, '#06b6d4');
    const cleanupMission = renderSineWave(waveCanvasRefMission.current, '#7c3aed');

    return () => {
      if (cleanupVision) cleanupVision();
      if (cleanupMission) cleanupMission();
    };
  }, [systemLoaded]);

  // About section Rover physics terrain-nav simulation canvas
  useEffect(() => {
    if (!systemLoaded) return;

    const canvas = aboutCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let width = canvas.width = canvas.parentElement.clientWidth || 400;
    let height = canvas.height = 300;
    let terrainOffset = 0;

    const handleResize = () => {
      if (canvas && canvas.parentElement) {
        width = canvas.width = canvas.parentElement.clientWidth || 400;
        height = canvas.height = 300;
      }
    };
    window.addEventListener('resize', handleResize);

    const draw = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      // 1. Scrolling background starfield
      ctx.fillStyle = 'rgba(6, 182, 212, 0.02)';
      for (let x = 0; x < width; x += 30) {
        const starY = (Math.sin(x * 0.05) * 50 + 80) % height;
        ctx.fillRect(x, starY, 1.5, 1.5);
      }

      // 2. Draw cybernetic grids in background
      ctx.strokeStyle = 'rgba(124, 58, 237, 0.05)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let y = 0; y < height; y += 20) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      terrainOffset += 1.5; // forward speed of rover

      // Ground height helper
      const getGroundY = (xPos) => {
        return height - 70 + Math.sin((xPos + terrainOffset) * 0.012) * 16 + Math.cos((xPos + terrainOffset) * 0.005) * 8;
      };

      // 3. Draw mountain silhouette (distant background)
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let x = 0; x <= width; x += 10) {
        const bgY = height - 120 + Math.sin((x + terrainOffset * 0.4) * 0.006) * 35;
        ctx.lineTo(x, bgY);
      }
      ctx.lineTo(width, height);
      ctx.fillStyle = 'rgba(124, 58, 237, 0.03)';
      ctx.fill();

      // 4. Draw interactive terrain ground line
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let x = 0; x <= width; x += 5) {
        ctx.lineTo(x, getGroundY(x));
      }
      ctx.lineTo(width, height);
      ctx.fillStyle = 'rgba(11, 17, 32, 0.85)';
      ctx.fill();
      
      // Draw glowing neon purple terrain contour
      ctx.beginPath();
      ctx.moveTo(0, getGroundY(0));
      for (let x = 0; x <= width; x += 5) {
        ctx.lineTo(x, getGroundY(x));
      }
      ctx.strokeStyle = 'rgba(124, 58, 237, 0.6)';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // 5. Calculate Rover Position & Angles
      const roverX = width / 2;
      const rY1 = getGroundY(roverX - 30);
      const rY2 = getGroundY(roverX + 30);
      const roverGroundY = (rY1 + rY2) / 2;
      const slopeAngle = Math.atan2(rY2 - rY1, 60);

      // Chassis Suspension Bounce
      const bounce = Math.sin(terrainOffset * 0.08) * 1.5;
      const chassisY = roverGroundY - 38 + bounce;

      // 6. Draw Rover Suspension Links (Rocker-Bogie Profiles)
      ctx.save();
      ctx.translate(roverX, chassisY);
      ctx.rotate(slopeAngle);

      // Chassis Body
      ctx.fillStyle = '#0b0f19';
      ctx.strokeStyle = '#06b6d4';
      ctx.lineWidth = 2;
      
      // Draw polygonal rover core chassis
      ctx.beginPath();
      ctx.moveTo(-35, -5);
      ctx.lineTo(-30, -22);
      ctx.lineTo(30, -22);
      ctx.lineTo(35, -5);
      ctx.lineTo(25, 10);
      ctx.lineTo(-25, 10);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Cyber chassis markings & LED panels
      ctx.fillStyle = 'rgba(6, 182, 212, 0.2)';
      ctx.fillRect(-15, -15, 30, 8);
      ctx.strokeStyle = '#d946ef';
      ctx.lineWidth = 1;
      ctx.strokeRect(-15, -15, 30, 8);

      // Blinking battery/power indicators
      const powerBlink = (Math.floor(terrainOffset / 10) % 2 === 0);
      ctx.beginPath();
      ctx.arc(20, -11, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = powerBlink ? '#10b981' : '#059669';
      ctx.fill();

      // Robotic sensor mast assembly
      ctx.strokeStyle = '#7c3aed';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(-18, -22);
      ctx.lineTo(-18, -42);
      ctx.stroke();

      // Rotating camera lens
      const mastAngle = Math.sin(terrainOffset * 0.03) * 0.25;
      ctx.save();
      ctx.translate(-18, -42);
      ctx.rotate(mastAngle);
      ctx.fillStyle = '#0f172a';
      ctx.strokeStyle = '#06b6d4';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, 0, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      
      // Cyber lens core
      ctx.beginPath();
      ctx.arc(1.5, 0, 1.5, 0, Math.PI * 2);
      ctx.fillStyle = '#06b6d4';
      ctx.fill();
      ctx.restore();

      // Jointed Robotic Manipulator Arm
      ctx.strokeStyle = '#7c3aed';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(18, -22);
      // Joint 1
      const armAngle1 = Math.sin(terrainOffset * 0.02) * 0.4 - 0.5;
      const ax1 = 18 + Math.cos(armAngle1) * 20;
      const ay1 = -22 + Math.sin(armAngle1) * 20;
      ctx.lineTo(ax1, ay1);
      // Joint 2
      const armAngle2 = Math.cos(terrainOffset * 0.015) * 0.5 + 0.3;
      const ax2 = ax1 + Math.cos(armAngle2) * 16;
      const ay2 = ay1 + Math.sin(armAngle2) * 16;
      ctx.lineTo(ax2, ay2);
      ctx.stroke();

      // Small terminal effector claw
      ctx.beginPath();
      ctx.arc(ax2, ay2, 3, 0, Math.PI * 2);
      ctx.fillStyle = '#d946ef';
      ctx.fill();

      ctx.restore();

      // 7. Draw Rocker-Bogie Suspension Lines in Global Coordinates
      const w1X = roverX - 32;
      const w2X = roverX;
      const w3X = roverX + 32;

      const w1Y = getGroundY(w1X) - 10;
      const w2Y = getGroundY(w2X) - 10;
      const w3Y = getGroundY(w3X) - 10;

      // Draw rocker links
      ctx.strokeStyle = '#7c3aed';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      // Link to front wheel
      ctx.moveTo(roverX - 10, chassisY + 5);
      ctx.lineTo(w1X, w1Y);
      // Link to middle wheel
      ctx.moveTo(roverX, chassisY + 5);
      ctx.lineTo(w2X, w2Y);
      // Link to rear wheel
      ctx.moveTo(roverX + 10, chassisY + 5);
      ctx.lineTo(w3X, w3Y);
      ctx.stroke();

      // 8. Draw Rotating Rover Wheels with Spokes
      const drawWheel = (wx, wy) => {
        ctx.save();
        ctx.translate(wx, wy);
        const wheelAngle = (terrainOffset * 0.05) % (Math.PI * 2);
        ctx.rotate(wheelAngle);

        // Rim
        ctx.fillStyle = '#090f19';
        ctx.strokeStyle = '#06b6d4';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Inner axle center
        ctx.beginPath();
        ctx.arc(0, 0, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = '#7c3aed';
        ctx.fill();

        // Treads / Spokes (visual spinner!)
        ctx.strokeStyle = 'rgba(6, 182, 212, 0.6)';
        ctx.lineWidth = 1.2;
        for (let a = 0; a < Math.PI * 2; a += Math.PI / 6) {
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(Math.cos(a) * 10, Math.sin(a) * 10);
          ctx.stroke();
        }
        ctx.restore();
      };

      drawWheel(w1X, w1Y);
      drawWheel(w2X, w2Y);
      drawWheel(w3X, w3Y);

      // 9. Draw Glowing Terrain Scan Radar Sweep Line (from Mast)
      const mastGlobalX = roverX - 18 * Math.cos(slopeAngle);
      const mastGlobalY = chassisY - 42 + bounce - 18 * Math.sin(slopeAngle);

      // Target point in front on scrolling terrain
      const scanDistanceX = 75 + Math.sin(terrainOffset * 0.04) * 20;
      const targetX = roverX + scanDistanceX;
      const targetY = getGroundY(targetX);

      // Draw glowing gradient scan cone
      const scanGrad = ctx.createLinearGradient(mastGlobalX, mastGlobalY, targetX, targetY);
      scanGrad.addColorStop(0, 'rgba(6, 182, 212, 0.35)');
      scanGrad.addColorStop(1, 'rgba(6, 182, 212, 0)');
      
      ctx.fillStyle = scanGrad;
      ctx.beginPath();
      ctx.moveTo(mastGlobalX, mastGlobalY);
      ctx.lineTo(targetX - 12, targetY);
      ctx.lineTo(targetX + 12, targetY);
      ctx.closePath();
      ctx.fill();

      // Blinking scanner intersection crosshairs
      ctx.strokeStyle = '#06b6d4';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(targetX, targetY, 4, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#06b6d4';
      ctx.font = '8px "Share Tech Mono"';
      ctx.fillText(`TERR_SLOPE: ${((slopeAngle * 180) / Math.PI).toFixed(1)}°`, roverX - 45, chassisY - 50);

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
    };
  }, [systemLoaded]);

  // ==========================================================================
  // 5. LIVE TELEMETRY SIMULATION & ROVER DATA ENGINE
  // ==========================================================================
  useEffect(() => {
    if (!systemLoaded) return;

    // Fluid live statistics updates
    const statTimer = setInterval(() => {
      setTelemetry(prev => ({
        cpu: Math.min(100, Math.max(10, prev.cpu + Math.floor((Math.random() - 0.5) * 8))),
        temp: +(Math.min(65, Math.max(15, prev.temp + (Math.random() - 0.5) * 0.8))).toFixed(1),
        signal: Math.min(-40, Math.max(-95, prev.signal + Math.floor((Math.random() - 0.5) * 4))),
        voltage: +(Math.min(26.8, Math.max(22.0, prev.voltage + (Math.random() - 0.5) * 0.2))).toFixed(1),
        speed: +(prev.speed === 0 && Math.random() > 0.8 ? (Math.random() * 2.5 + 0.5) : (prev.speed > 0 ? Math.max(0, prev.speed + (Math.random() - 0.6) * 0.5) : 0)).toFixed(2),
        range: +(Math.min(25.0, Math.max(2.0, prev.range + (Math.random() - 0.5) * 0.05))).toFixed(2)
      }));
    }, 900);

    // Dynamic console log flow
    const infoMessages = [
      "AI Vision streaming feed: Frame 2910 analysed.",
      "INS compass alignment matrix calibrated successfully.",
      "Embedded Bridge telemetry status: 100% NOMINAL.",
      "Warning: Left Wheel hub resistance spike detected. Correcting.",
      "LIDAR scanning sequence active. Computing terrain mesh.",
      "Terrain slope: 4.8 degrees. Navigating path safely.",
      "Wireless channel 802.11ah ping response: 18ms.",
      "Battery cells: 96% charge. Charging circuitry idle.",
      "GPRS/GNSS satellites in lock: 11 active nodes."
    ];

    const logTimer = setInterval(() => {
      const msg = infoMessages[Math.floor(Math.random() * infoMessages.length)];
      const timestamp = new Date().toLocaleTimeString([], { hour12: false });
      setConsoleLogs(prev => {
        const newLogs = [...prev, `[${timestamp}] ${msg}`];
        // keep last 7 logs
        return newLogs.slice(-7);
      });
    }, 1800);

    return () => {
      clearInterval(statTimer);
      clearInterval(logTimer);
    };
  }, [systemLoaded]);

  // Handle active spec shift
  const handleSpecSelect = (spec) => {
    setActiveSpec(spec);
    // Add specific log to console when tab is changed
    const timestamp = new Date().toLocaleTimeString([], { hour12: false });
    const consoleMsg = {
      nav: `CORE DIAGNOSTICS: Navigation module active. Autonomous route mapping initialized.`,
      embedded: `CORE DIAGNOSTICS: Microcontrollers scanning... PCBs, Arduino, STM32 networks locked.`,
      ai: `CORE DIAGNOSTICS: CNN vision models loaded. Visual target detection locked on chassis camera.`,
      sensors: `CORE DIAGNOSTICS: Ultrasonic, IMU, LIDAR, and GPS active. Matrix fusion operational.`,
      wireless: `CORE DIAGNOSTICS: Secure RF connection lock active. Core control payload linked.`,
      terrain: `CORE DIAGNOSTICS: Wheel torque adjustments applied. Chassis suspension active.`
    };
    setConsoleLogs(prev => [...prev, `[${timestamp}] ${consoleMsg[spec]}`].slice(-7));
  };

  // Specification contents
  const specDetails = {
    nav: {
      title: "Autonomous Navigation",
      desc: "Implements advanced pathfinding models, Simultaneous Localization and Mapping (SLAM), and real-time obstacle avoidance layers. TARS rovers calculate highly optimal paths across rough surfaces autonomously without remote intervention.",
      specs: [
        { label: "SLAM ALGORITHM", val: "RTAB-Map Fusion" },
        { label: "PATH PLANNING", val: "A* & Dynamic Window" },
        { label: "CORRECTION LATENCY", val: "14ms" },
        { label: "STEERING TYPE", val: "Ackermann Assembly" }
      ]
    },
    embedded: {
      title: "Embedded Systems",
      desc: "Integrates ultra-fast microcontrollers (STM32, ESP32) with layered PCBs designed in-house. Implements low-power sleep schedules, custom bus protocols (CAN, I2C), and highly secure sensor interface bridges.",
      specs: [
        { label: "MCU CHIPSETS", val: "STM32F4 Dual-Core" },
        { label: "BUS PROTOCOL", val: "CAN-Bus v2.0B" },
        { label: "PCB OVERLAYS", val: "4-Layer Impedance" },
        { label: "ADC RESOLUTION", val: "12-Bit Precise" }
      ]
    },
    ai: {
      title: "AI & Computer Vision",
      desc: "Processes real-time video inputs via onboard neural processing units. Harnesses Convolutional Neural Networks (CNNs) for objects classification, rover arm visual servoing, and autonomous landing zone evaluations.",
      specs: [
        { label: "NPU CAPACITY", val: "4.0 TOPS Core" },
        { label: "VISION SENSOR", val: "IMX477 Wide Angle" },
        { label: "MODEL WEIGHTS", val: "YOLOv8-Nano Tensor" },
        { label: "FRAME RATE", val: "45 FPS Active" }
      ]
    },
    sensors: {
      title: "Sensor Integration",
      desc: "Fuses readings from multi-frequency GPS, 9-Axis Inertial Measurement Units (IMUs), solid-state LIDAR, and ultrasonic array grids. Fused inputs maintain ultra-precise coordinate tracking and slope estimations.",
      specs: [
        { label: "IMU SENSOR", val: "BNO055 9-Axis Core" },
        { label: "LIDAR BEAMS", val: "Solid-State 16-Line" },
        { label: "GPS MODULE", val: "RTK-GNSS L1/L5 Band" },
        { label: "FUSION SCHEME", val: "Extended Kalman" }
      ]
    },
    wireless: {
      title: "Wireless Control",
      desc: "Uses robust sub-GHz radio links and dual-band Wi-Fi bridges to maintain control signals in remote areas. TARS dashboards stream real-time diagnostic parameters and accept manual overrides securely.",
      specs: [
        { label: "FREQUENCY", val: "868 MHz & 2.4 GHz" },
        { label: "ENCRYPTION", val: "AES-256 GCM Core" },
        { label: "TELEMETRY REACH", val: "2.4 Kilometers" },
        { label: "PING INTERVAL", val: "20ms Secure" }
      ]
    },
    terrain: {
      title: "Terrain Adaptability",
      desc: "Controls high-torque brushless DC motors coupled with custom planetary gearboxes and active suspension systems. Adjusts motor velocities and torque dynamically to navigate steep slopes and sandy environments.",
      specs: [
        { label: "DRIVE MOTORS", val: "BLDC 24V 250W x4" },
        { label: "GEARBOX RATIO", val: "50:1 Planetary" },
        { label: "SUSPENSION RIFT", val: "Rocker-Bogie Assembly" },
        { label: "MAX SLOPE RANGE", val: "35 Degrees Active" }
      ]
    }
  };

  // ==========================================================================
  // 6. SCROLL SPY & REVEAL ON SCROLL INTERSECTION OBSERVER
  // ==========================================================================
  useEffect(() => {
    if (!systemLoaded) return;

    // Reveal Intersection Observer
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    }, { threshold: 0.15 });

    const sectionsToReveal = document.querySelectorAll('.reveal');
    sectionsToReveal.forEach(sec => revealObserver.observe(sec));

    // Scrollspy Observer
    const sectionIds = ['home', 'about', 'vision', 'showcase', 'departments', 'contact'];
    const spyObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, { threshold: 0.35 });

    sectionIds.forEach(id => {
      const el = document.getElementById(id);
      if (el) spyObserver.observe(el);
    });

    return () => {
      sectionsToReveal.forEach(sec => revealObserver.unobserve(sec));
      sectionIds.forEach(id => {
        const el = document.getElementById(id);
        if (el) spyObserver.unobserve(el);
      });
    };
  }, [systemLoaded]);

  // ==========================================================================
  // 7. 3D CARD PERSPECTIVE TILT PHYSICS
  // ==========================================================================
  const handleCardMouseMove = (e, cardRef) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left; // x coordinate inside element
    const y = e.clientY - rect.top;  // y coordinate inside element
    
    // Calculate rotation angles based on card dimensions
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateY = ((x - centerX) / centerX) * 12; // tilt max 12deg
    const rotateX = -((y - centerY) / centerY) * 12;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleCardMouseLeave = (cardRef) => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  };

  // Create individual refs for department cards
  const deptRefs = {
    mech: useRef(null),
    elec: useRef(null),
    soft: useRef(null),
    randd: useRef(null),
    media: useRef(null)
  };

  // ==========================================================================
  // 8. CONTACT FORM HANDLERS
  // ==========================================================================
  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setFormSending(true);
    // Simulate high-tech encryption and submission latency
    setTimeout(() => {
      setFormSending(false);
      setFormSubmitted(true);
    }, 2000);
  };

  const handleCloseAlert = () => {
    setFormSubmitted(false);
    setFormData({ name: '', email: '', message: '' });
  };

  const handleScrollTo = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      const offset = 110; // offset equal to navbar height + gap
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      {/* 1. CUSTOM CURSOR */}
      {systemLoaded && (
        <>
          <div 
            className="cursor-dot" 
            ref={cursorDotRef}
            style={{ left: `${mousePos.x}px`, top: `${mousePos.y}px` }}
          />
          <div 
            className={`cursor-ring ${isHovered ? 'cursor-hover' : ''}`} 
            ref={cursorRingRef}
            style={{ left: `${ringPos.x}px`, top: `${ringPos.y}px` }}
          />
        </>
      )}

      {/* 2. DYNAMIC NETWORK BACKGROUND */}
      <canvas id="bg-canvas" ref={networkCanvasRef} style={{ display: systemLoaded ? 'block' : 'none' }} />
      <div className="tech-grid-overlay" style={{ display: systemLoaded ? 'block' : 'none' }} />
      <div className="scanlines" style={{ display: systemLoaded ? 'block' : 'none' }} />

      {/* ==========================================================================
         A. BOOT PRELOADER SCREEN
         ========================================================================== */}
      {!systemLoaded && (
        <div id="preloader">
          <div className="boot-container">
            <div className="boot-header">
              <div className="boot-title">
                <div className="boot-logo-wrapper">
                  <img src="/tars_logo.png" className="boot-logo-img" alt="TARS Logo" />
                </div>
                TARS ROBOTICS INITIALIZATION ENGINE
              </div>
              <div className="boot-ver">SYS_V4.2.0</div>
            </div>

            <div className="boot-console">
              {bootLogs.map((log, index) => (
                <span 
                  key={index} 
                  className={log.text.includes("WARNING") ? "error-log" : log.text.includes("SUCCESS") || log.text.includes("OK") ? "info-log" : ""}
                >
                  &gt;&gt; {log.text}
                </span>
              ))}
              {bootProgress < 100 && (
                <span>&gt;&gt; RUNNING MODULE DIAGNOSTICS: {bootProgress}%</span>
              )}
            </div>

            <div className="boot-progress-bar">
              <div className="boot-progress-fill" style={{ width: `${bootProgress}%` }} />
            </div>

            <div className="boot-footer">
              <span className={`boot-status-text ${bootComplete ? 'active' : ''}`}>
                {bootComplete ? "INITIALIZING INTERFACE..." : "CONFIGURING SYSTEMS..."}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* ==========================================================================
         B. MAIN SITE (AFTER BOOT SYSTEM)
         ========================================================================== */}
      {systemLoaded && (
        <div style={{ position: 'relative', zIndex: 10 }}>
          {/* SIDE LOGO (left) */}
          <div className="side-logo">
            <a href="#home" className="side-logo-link" onClick={(e) => { e.preventDefault(); handleScrollTo('home'); }} aria-label="TARS home">
              <img src="/TARS%20LOGO.png" className="side-logo-img" alt="TARS Logo" />
            </a>
          </div>

          {/* NAVIGATION NAVBAR */}
          <div className="cyber-nav-container visible">
            <nav className="cyber-nav">
              <a href="#home" className="nav-logo-link" onClick={(e) => { e.preventDefault(); handleScrollTo('home'); }}>
                <span className="nav-logo-text">TARS</span>
              </a>

              <ul className="nav-links">
                <li>
                  <a 
                    href="#home" 
                    className={activeSection === 'home' ? 'active' : ''}
                    onClick={(e) => { e.preventDefault(); handleScrollTo('home'); }}
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a 
                    href="#about" 
                    className={activeSection === 'about' ? 'active' : ''}
                    onClick={(e) => { e.preventDefault(); handleScrollTo('about'); }}
                  >
                    About
                  </a>
                </li>
                <li>
                  <a 
                    href="#vision" 
                    className={activeSection === 'vision' ? 'active' : ''}
                    onClick={(e) => { e.preventDefault(); handleScrollTo('vision'); }}
                  >
                    Blueprint
                  </a>
                </li>
                <li>
                  <a 
                    href="#showcase" 
                    className={activeSection === 'showcase' ? 'active' : ''}
                    onClick={(e) => { e.preventDefault(); handleScrollTo('showcase'); }}
                  >
                    Showcase
                  </a>
                </li>
                <li>
                  <a 
                    href="#departments" 
                    className={activeSection === 'departments' ? 'active' : ''}
                    onClick={(e) => { e.preventDefault(); handleScrollTo('departments'); }}
                  >
                    Departments
                  </a>
                </li>
                <li>
                  <a 
                    href="#contact" 
                    className={activeSection === 'contact' ? 'active' : ''}
                    onClick={(e) => { e.preventDefault(); handleScrollTo('contact'); }}
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          {/* ==========================================================================
             1. HERO SECTION
             ========================================================================== */}
          <section id="home" ref={sectionRefs.home}>
            <div className="container">
              <div className="hero-grid">
                <div className="hero-content reveal">
                  <div className="hero-logo-badge">
                    <img src="/tars_logo.png" className="hero-logo-img" alt="TARS Emblem" />
                    <span className="hero-logo-badge-text">ROBOTICS &amp; AUTOMATION</span>
                  </div>
                  <h1 className="hero-title">
                    <span className="text-gradient">TARS ROBOTICS</span>
                    <span>&amp; AUTOMATION</span>
                  </h1>
                  <p className="hero-subtitle">
                    Forging advanced autonomous rovers, dynamic control systems, real-time AI vision, and cybernetic mechanisms for practical engineering excellence.
                  </p>
                  <div className="hero-buttons">
                    <button className="btn-primary" onClick={() => handleScrollTo('showcase')}>
                      Launch Interface
                    </button>
                    <button className="btn-secondary" onClick={() => handleScrollTo('about')}>
                      Explore Syndicate
                    </button>
                  </div>
                </div>

                <div className="hero-visual reveal">
                  <div className="hud-container">
                    <div className="hud-outer-ring" />
                    <div className="hud-middle-ring" />
                    <div className="hud-inner-ring" />
                    <div className="hud-center-graphic">
                      {/* Fully Custom Dynamic Robotic Arm SVG Schematic */}
                      <svg className="hud-robot-arm-svg" viewBox="0 0 100 100">
                        {/* Circular grid lines */}
                        <circle cx="50" cy="50" r="45" stroke="rgba(6, 182, 212, 0.1)" strokeDasharray="3,3" />
                        <circle cx="50" cy="50" r="30" stroke="rgba(6, 182, 212, 0.1)" />
                        {/* Mechanical base */}
                        <path d="M40 85h20l-4-15H44z" fill="none" stroke="#7c3aed" strokeWidth="2" />
                        {/* Joint 1 */}
                        <circle cx="50" cy="70" r="4" fill="none" stroke="#06b6d4" strokeWidth="2" />
                        {/* Lower arm segment */}
                        <line x1="50" y1="70" x2="35" y2="45" stroke="#7c3aed" strokeWidth="2.5" />
                        {/* Joint 2 */}
                        <circle cx="35" cy="45" r="3" fill="#05070f" stroke="#06b6d4" strokeWidth="2" />
                        {/* Upper arm segment */}
                        <line x1="35" y1="45" x2="60" y2="35" stroke="#06b6d4" strokeWidth="2" />
                        {/* Joint 3 */}
                        <circle cx="60" cy="35" r="2.5" fill="#05070f" stroke="#7c3aed" strokeWidth="1.8" />
                        {/* Effector / Claw */}
                        <path d="M60 35l10-4m-10 4l6 8m-6-8l12-1" stroke="#06b6d4" strokeWidth="1.5" />
                        {/* Target tracking cross */}
                        <path d="M72 30h6m-3-3v6" stroke="#d946ef" strokeWidth="1" />
                        <circle cx="75" cy="30" r="5" fill="none" stroke="#d946ef" strokeWidth="0.8" strokeDasharray="2,2" />
                      </svg>
                    </div>
                    <div className="hud-scan-line" />
                    
                    {/* Floating Tech Telemetry Data Widgets */}
                    <div className="hud-data-panel hud-panel-tr">
                      <span>RADAR: ENAB_</span>
                      <span>AZMTH: 342.15°</span>
                      <span>COORD: 45.98.AA</span>
                    </div>
                    <div className="hud-data-panel hud-panel-bl">
                      <span>SYS: RUNNING_</span>
                      <span>NPU: ACTIVE</span>
                      <span>FLOW: 24.5 MS</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ==========================================================================
             2. ABOUT SECTION
             ========================================================================== */}
          <section id="about" ref={sectionRefs.about}>
            <div className="container">
              <div className="section-header reveal">
                <span className="section-subtitle">System Overview</span>
                <h2 className="section-title">ENGINEERING <span>THE FUTURE</span></h2>
              </div>

              <div className="about-grid">
                <div className="about-text-card reveal">
                  <h3 className="about-heading">Autonomous Robotics Lab Core</h3>
                  <p className="about-p">
                    TARS is a high-performance robotics and automation syndicate dedicated to designing state-of-the-art intelligent systems, autonomous multi-terrain rovers, custom embedded PCB architectures, and integrated visual AI models.
                  </p>
                  <p className="about-p">
                    Through rigorous engineering innovation, interdisciplinary technical research, and real-world assembly tasks, our committee builds complex robotics platforms capable of navigating extreme terrain and resolving practical problems.
                  </p>
                  <div className="about-tech-badges">
                    <span className="tech-badge">Autonomous Rovers</span>
                    <span className="tech-badge">Embedded Networks</span>
                    <span className="tech-badge">Computer Vision</span>
                    <span className="tech-badge">Real-time Automation</span>
                    <span className="tech-badge">Kinematic Systems</span>
                  </div>
                </div>

                <div className="about-visual-widget reveal">
                  <div className="about-canvas-frame">
                    <canvas ref={aboutCanvasRef} className="about-schematic-canvas" />
                    <div className="about-canvas-hud">
                      <span>CHASSIS SENSOR MATRIX TRACE</span>
                      <span>STATUS: ACTIVE</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ==========================================================================
             3. VISION & MISSION SECTION (BLUEPRINT)
             ========================================================================== */}
          <section id="vision" ref={sectionRefs.vision}>
            <div className="container">
              <div className="section-header reveal">
                <span className="section-subtitle">Tactical Blueprint</span>
                <h2 className="section-title">TACTICAL <span>VISION &amp; MISSION</span></h2>
              </div>

              <div className="vision-mission-grid">
                {/* Vision Blueprint Card */}
                <div className="blueprint-card reveal">
                  <div className="blueprint-grid-overlay" />
                  <span className="blueprint-corner-tl">COORD_X // 49.33</span>
                  <span className="blueprint-corner-tr">DEPT // CORE</span>

                  <div>
                    <div className="blueprint-title-container">
                      <div className="blueprint-icon-box">
                        <Compass className="blueprint-icon-svg" />
                      </div>
                      <h3 className="blueprint-card-title">Our Vision</h3>
                    </div>
                    <p className="blueprint-desc">
                      To lead engineering frontiers in robotic intelligence and autonomous mechanisms, creating versatile technologies that tackle challenging navigation and complex automation problems across industries.
                    </p>
                  </div>

                  <canvas ref={waveCanvasRefVision} className="blueprint-wave-canvas" />

                  <div className="blueprint-footer">
                    <span>STATUS: DEPLOYED</span>
                    <span>TARS SYS_A</span>
                  </div>
                </div>

                {/* Mission Blueprint Card */}
                <div className="blueprint-card reveal">
                  <div className="blueprint-grid-overlay" />
                  <span className="blueprint-corner-tl">COORD_Y // 10.95</span>
                  <span className="blueprint-corner-tr">DEPT // TECH</span>

                  <div>
                    <div className="blueprint-title-container">
                      <div className="blueprint-icon-box">
                        <Workflow className="blueprint-icon-svg" style={{ stroke: '#7c3aed' }} />
                      </div>
                      <h3 className="blueprint-card-title">Our Mission</h3>
                    </div>
                    <p className="blueprint-desc">
                      To design, build, and deploy integrated multi-terrain robotic platforms through multidisciplinary teamwork, active research methodology, custom hardware manufacturing, and hands-on laboratory innovation.
                    </p>
                  </div>

                  <canvas ref={waveCanvasRefMission} className="blueprint-wave-canvas" />

                  <div className="blueprint-footer">
                    <span>ENCRYPTION: AES_256</span>
                    <span>TARS SYS_B</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ==========================================================================
             4. ROVER & ROBOTICS SHOWCASE (COMMAND CONSOLE)
             ========================================================================== */}
          <section id="showcase" ref={sectionRefs.showcase}>
            <div className="container">
              <div className="section-header reveal">
                <span className="section-subtitle">Telemetry Dashboard</span>
                <h2 className="section-title">ROVER <span>SHOWCASE CENTER</span></h2>
              </div>

              <div className="dashboard-frame reveal">
                {/* Dashboard Control Header */}
                <div className="dash-header">
                  <div className="dash-status">
                    <div className="status-indicator" />
                    <span className="dash-title">TARS ACTIVE ROVER SHELL -- DIAGNOSTICS DECK</span>
                  </div>
                  <div className="dash-meta">
                    <span>LINK: WIRELESS</span>
                    <span>FREQ: 2.4GHZ</span>
                    <span>PING: 14MS</span>
                  </div>
                </div>

                <div className="dash-main">
                  {/* LEFT CONTROL PANEL - Telemetries */}
                  <div className="dash-left-panel">
                    <h4 className="panel-title">Diagnostic Data</h4>
                    
                    <div className="telemetry-item">
                      <div className="telemetry-label">
                        <span>CPU CORE LOAD</span>
                        <span>{telemetry.cpu}%</span>
                      </div>
                      <div className="telemetry-bar-bg">
                        <div className="telemetry-bar-fill" style={{ width: `${telemetry.cpu}%`, background: telemetry.cpu > 80 ? '#d946ef' : '#06b6d4' }} />
                      </div>
                    </div>

                    <div className="telemetry-item">
                      <div className="telemetry-label">
                        <span>NPU TEMPERATURE</span>
                        <span>{telemetry.temp} °C</span>
                      </div>
                      <div className="telemetry-bar-bg">
                        <div className="telemetry-bar-fill" style={{ width: `${(telemetry.temp / 80) * 100}%`, background: telemetry.temp > 50 ? '#f59e0b' : '#7c3aed' }} />
                      </div>
                    </div>

                    <div className="telemetry-item">
                      <div className="telemetry-label">
                        <span>COMM SIGNAL</span>
                        <span>{telemetry.signal} dBm</span>
                      </div>
                      <div className="telemetry-bar-bg">
                        <div className="telemetry-bar-fill" style={{ width: `${((telemetry.signal + 120) / 90) * 100}%`, background: '#06b6d4' }} />
                      </div>
                    </div>

                    <div className="telemetry-item">
                      <div className="telemetry-label">
                        <span>CHASSIS VOLTAGE</span>
                        <span>{telemetry.voltage} V</span>
                      </div>
                      <div className="telemetry-bar-bg">
                        <div className="telemetry-bar-fill" style={{ width: `${(telemetry.voltage / 28) * 100}%`, background: telemetry.voltage < 22.8 ? '#d946ef' : '#10b981' }} />
                      </div>
                    </div>

                    <div className="telemetry-item">
                      <div className="telemetry-label">
                        <span>CURRENT VELOCITY</span>
                        <span>{telemetry.speed} m/s</span>
                      </div>
                    </div>

                    {/* Terminal Diagnostic Feed logs */}
                    <div className="console-log-box">
                      <span style={{ color: '#7c3aed', borderBottom: '1px solid rgba(124,58,237,0.2)', paddingBottom: '3px', marginBottom: '3px' }}>&gt;_ RAW FEEDS LOGS:</span>
                      {consoleLogs.map((log, index) => (
                        <span key={index}>{log}</span>
                      ))}
                      {consoleLogs.length === 0 && (
                        <span style={{ opacity: 0.5 }}>&gt;&gt; Fetching sensor logs telemetry streams...</span>
                      )}
                    </div>
                  </div>

                  {/* CENTER PANEL - Dynamic SVG blueprint */}
                  <div className="dash-center-view">
                    <div className="hud-targeting" />
                    <div className="hud-targeting-br" />
                    
                    <div className="rover-schematic-container">
                      {/* Blueprint SVG drawing of Rover Chassis */}
                      <svg className="rover-svg" viewBox="0 0 400 300">
                        {/* Wheel suspension linkages */}
                        <path d="M 90 220 L 140 180 M 310 220 L 260 180" stroke="#7c3aed" strokeWidth="2.5" />
                        <path d="M 140 180 L 260 180" stroke="#06b6d4" strokeWidth="3" />
                        
                        {/* Rocker bogie joints details */}
                        <line x1="200" y1="180" x2="200" y2="130" stroke="#7c3aed" strokeWidth="2" />
                        
                        {/* Main Payload core body */}
                        <rect x="130" y="110" width="140" height="60" rx="6" fill="rgba(11, 17, 32, 0.8)" stroke="#06b6d4" strokeWidth="2" />
                        {/* Tech details on body */}
                        <line x1="140" y1="130" x2="260" y2="130" stroke="rgba(6, 182, 212, 0.2)" strokeWidth="1" />
                        <circle cx="160" cy="145" r="4" fill="#10b981" />
                        <rect x="180" y="140" width="60" height="10" fill="none" stroke="rgba(124, 58, 237, 0.4)" strokeWidth="1" />
                        
                        {/* AI Vision NPU Turret Mast (Sensor Pod) */}
                        <line x1="230" y1="110" x2="230" y2="70" stroke="#06b6d4" strokeWidth="2" />
                        {/* Scanner gimbal head */}
                        <path d="M 215 70 L 245 70 L 245 55 L 215 55 Z" rx="3" fill="rgba(11, 17, 32, 0.8)" stroke="#7c3aed" strokeWidth="1.5" />
                        <circle cx="230" cy="62" r="3" fill="#d946ef" />
                        
                        {/* Robotic Joint Arm arm attached to rover */}
                        <path d="M 150 110 L 120 70 L 100 85" fill="none" stroke="#7c3aed" strokeWidth="2" />
                        <circle cx="120" cy="70" r="3" fill="#06b6d4" />
                        <circle cx="100" cy="85" r="2.5" fill="#d946ef" />

                        {/* High Gain Telemetry Antenna */}
                        <line x1="250" y1="110" x2="270" y2="60" stroke="#06b6d4" strokeWidth="1.5" />
                        <path d="M 264 62 L 276 58 M 260 70 L 280 65" stroke="#06b6d4" strokeWidth="1" />

                        {/* Wheels (6 rocker bogie treads configuration) */}
                        {/* Left wheel */}
                        <circle cx="90" cy="220" r="22" stroke="#06b6d4" strokeWidth="2" />
                        <circle cx="90" cy="220" r="6" fill="#7c3aed" />
                        {/* Center wheel */}
                        <circle cx="200" cy="220" r="22" stroke="#06b6d4" strokeWidth="2" />
                        <circle cx="200" cy="220" r="6" fill="#7c3aed" />
                        {/* Right wheel */}
                        <circle cx="310" cy="220" r="22" stroke="#06b6d4" strokeWidth="2" />
                        <circle cx="310" cy="220" r="6" fill="#7c3aed" />
                        
                        {/* Tread details */}
                        <line x1="78" y1="205" x2="102" y2="235" stroke="rgba(6, 182, 212, 0.3)" />
                        <line x1="188" y1="205" x2="212" y2="235" stroke="rgba(6, 182, 212, 0.3)" />
                        <line x1="298" y1="205" x2="322" y2="235" stroke="rgba(6, 182, 212, 0.3)" />
                      </svg>

                      {/* Hover Hotspot Targets overlaying SVG nodes */}
                      <button 
                        className={`hotspot-node hotspot-wireless ${activeSpec === 'wireless' ? 'active' : ''}`}
                        onClick={() => handleSpecSelect('wireless')}
                        title="Wireless Antenna Link"
                      />
                      <button 
                        className={`hotspot-node hotspot-vision ${activeSpec === 'ai' ? 'active' : ''}`}
                        onClick={() => handleSpecSelect('ai')}
                        title="AI Vision NPU Turret"
                      />
                      <button 
                        className={`hotspot-node hotspot-arm ${activeSpec === 'nav' ? 'active' : ''}`}
                        onClick={() => handleSpecSelect('nav')}
                        title="Kinematic System Arm"
                      />
                      <button 
                        className={`hotspot-node hotspot-embedded ${activeSpec === 'embedded' ? 'active' : ''}`}
                        onClick={() => handleSpecSelect('embedded')}
                        title="Embedded Payload Controller"
                      />
                      <button 
                        className={`hotspot-node hotspot-sensor ${activeSpec === 'sensors' ? 'active' : ''}`}
                        onClick={() => handleSpecSelect('sensors')}
                        title="RTK IMU Sensor Fusion"
                      />
                      <button 
                        className={`hotspot-node hotspot-terrain ${activeSpec === 'terrain' ? 'active' : ''}`}
                        onClick={() => handleSpecSelect('terrain')}
                        title="Bogie Tread Drives"
                      />
                    </div>
                  </div>

                  {/* RIGHT PANEL - Selector & custom diagnostic parameters */}
                  <div className="dash-right-panel">
                    <h4 className="panel-title">Diagnostic Modules</h4>
                    
                    <div className="features-selector">
                      <button 
                        className={`feature-btn ${activeSpec === 'nav' ? 'active' : ''}`}
                        onClick={() => handleSpecSelect('nav')}
                      >
                        Autonomous Navigation
                      </button>
                      <button 
                        className={`feature-btn ${activeSpec === 'embedded' ? 'active' : ''}`}
                        onClick={() => handleSpecSelect('embedded')}
                      >
                        Embedded Systems
                      </button>
                      <button 
                        className={`feature-btn ${activeSpec === 'ai' ? 'active' : ''}`}
                        onClick={() => handleSpecSelect('ai')}
                      >
                        AI &amp; Vision
                      </button>
                      <button 
                        className={`feature-btn ${activeSpec === 'sensors' ? 'active' : ''}`}
                        onClick={() => handleSpecSelect('sensors')}
                      >
                        Sensor Integration
                      </button>
                      <button 
                        className={`feature-btn ${activeSpec === 'wireless' ? 'active' : ''}`}
                        onClick={() => handleSpecSelect('wireless')}
                      >
                        Wireless Control
                      </button>
                      <button 
                        className={`feature-btn ${activeSpec === 'terrain' ? 'active' : ''}`}
                        onClick={() => handleSpecSelect('terrain')}
                      >
                        Terrain Adaptability
                      </button>
                    </div>

                    {/* Diagnostic text box detail */}
                    <div className="feature-content-box">
                      <h5 className="feat-title">{specDetails[activeSpec].title}</h5>
                      <p className="feat-desc">{specDetails[activeSpec].desc}</p>
                      
                      <div className="feat-specs">
                        {specDetails[activeSpec].specs.map((item, idx) => (
                          <div key={idx} className="feat-spec-row">
                            <span className="feat-spec-name">{item.label}:</span>
                            <span className="feat-spec-val">{item.val}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ==========================================================================
             5. DEPARTMENTS SECTION (3D CARDS DECK)
             ========================================================================== */}
          <section id="departments" ref={sectionRefs.departments}>
            <div className="container">
              <div className="section-header reveal">
                <span className="section-subtitle">Syndicate Divisions</span>
                <h2 className="section-title">DEPARTMENTS</h2>
              </div>

              <div className="dept-grid">
                {/* Technical Department */}
                <div 
                  className="dept-card-wrapper"
                  onMouseMove={(e) => handleCardMouseMove(e, deptRefs.mech)}
                  onMouseLeave={() => handleCardMouseLeave(deptRefs.mech)}
                >
                  <div className="dept-card dept-mech" ref={deptRefs.mech}>
                    <div className="dept-card-header">
                      <div className="dept-icon-box">
                        <Settings className="dept-icon-svg" />
                      </div>
                      <div>
                        <h3 className="dept-title">TECHNICAL DEPARTMENT</h3>
                        <p className="dept-desc">
                          The Technical Department drives innovation, research, and development in AI, robotics, software, and hardware technologies.
                        </p>
                      </div>
                    </div>
                    <div className="dept-teams-grid">
                      <div className="dept-team-block">
                        <h4 className="dept-team-title">💻 Software Team</h4>
                        <ul className="dept-team-list">
                          <li>AI &amp; Machine Learning Development</li>
                          <li>Web &amp; App Development</li>
                          <li>Data Science Projects</li>
                          <li>Programming Competitions</li>
                          <li>Automation Solutions</li>
                        </ul>
                      </div>
                      <div className="dept-team-block">
                        <h4 className="dept-team-title">⚡ Electronics &amp; Embedded Team</h4>
                        <ul className="dept-team-list">
                          <li>Microcontrollers &amp; Embedded Systems</li>
                          <li>Sensor Integration</li>
                          <li>PCB Design</li>
                          <li>IoT Development</li>
                          <li>Robotics Hardware Programming</li>
                        </ul>
                      </div>
                      <div className="dept-team-block">
                        <h4 className="dept-team-title">🤖 Product Design &amp; Integration Team</h4>
                        <ul className="dept-team-list">
                          <li>Robotics System Design</li>
                          <li>Prototype Development</li>
                          <li>Hardware-Software Integration</li>
                          <li>Product Testing &amp; Optimization</li>
                          <li>Innovation Projects</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Non-Technical Department */}
                <div 
                  className="dept-card-wrapper"
                  onMouseMove={(e) => handleCardMouseMove(e, deptRefs.media)}
                  onMouseLeave={() => handleCardMouseLeave(deptRefs.media)}
                >
                  <div className="dept-card dept-media" ref={deptRefs.media}>
                    <div className="dept-card-header">
                      <div className="dept-icon-box">
                        <Globe className="dept-icon-svg" style={{ stroke: '#f59e0b' }} />
                      </div>
                      <div>
                        <h3 className="dept-title">NON-TECHNICAL DEPARTMENT</h3>
                        <p className="dept-desc">
                          The Non-Technical Department ensures smooth operations, outreach, branding, and community engagement for all committee activities.
                        </p>
                      </div>
                    </div>
                    <div className="dept-teams-grid dept-teams-grid-large">
                      <div className="dept-team-block">
                        <h4 className="dept-team-title">📋 Operations Team</h4>
                        <ul className="dept-team-list">
                          <li>Event Planning &amp; Management</li>
                          <li>Internal Coordination</li>
                          <li>Documentation</li>
                          <li>Resource Management</li>
                          <li>Logistics Support</li>
                        </ul>
                      </div>
                      <div className="dept-team-block">
                        <h4 className="dept-team-title">📢 Marketing &amp; Outreach Team</h4>
                        <ul className="dept-team-list">
                          <li>Sponsorship &amp; Partnerships</li>
                          <li>Industry Collaborations</li>
                          <li>Campus Outreach</li>
                          <li>Workshop Promotions</li>
                          <li>Community Building</li>
                        </ul>
                      </div>
                      <div className="dept-team-block">
                        <h4 className="dept-team-title">📱 Social Media Team</h4>
                        <ul className="dept-team-list">
                          <li>Content Planning</li>
                          <li>Social Media Management</li>
                          <li>Engagement Campaigns</li>
                          <li>Photography &amp; Videography</li>
                          <li>Digital Presence Growth</li>
                        </ul>
                      </div>
                      <div className="dept-team-block">
                        <h4 className="dept-team-title">🎨 Design Team</h4>
                        <ul className="dept-team-list">
                          <li>Poster &amp; Banner Design</li>
                          <li>UI/UX Design</li>
                          <li>Branding Materials</li>
                          <li>Event Creatives</li>
                          <li>Visual Content Production</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ==========================================================================
             6. CONTACT US SECTION
             ========================================================================== */}
          <section id="contact" ref={sectionRefs.contact}>
            <div className="container">
              <div className="section-header reveal">
                <span className="section-subtitle">Get In Touch</span>
                <h2 className="section-title">CONTACT <span>US</span></h2>
              </div>

              <div className="contact-grid">
                {/* Interactive Contact Card */}
                <div className="contact-card reveal">
                  <h3 className="contact-title">Send Us A Message</h3>
                  
                  <form className="cyber-form" onSubmit={handleFormSubmit}>
                    <div className="form-group">
                      <input 
                        type="text" 
                        name="name"
                        className="cyber-input" 
                        placeholder=" " 
                        value={formData.name} 
                        onChange={handleFormChange}
                        required 
                      />
                      <label className="form-label">Your Full Name</label>
                    </div>

                    <div className="form-group">
                      <input 
                        type="email" 
                        name="email"
                        className="cyber-input" 
                        placeholder=" " 
                        value={formData.email} 
                        onChange={handleFormChange}
                        required 
                      />
                      <label className="form-label">Your Email Address</label>
                    </div>

                    <div className="form-group">
                      <textarea 
                        name="message"
                        className="cyber-input" 
                        placeholder=" " 
                        value={formData.message} 
                        onChange={handleFormChange}
                        required
                      />
                      <label className="form-label">Your Message</label>
                    </div>

                    <button 
                      type="submit" 
                      className="btn-primary btn-submit"
                      disabled={formSending}
                    >
                      {formSending ? "Sending Message..." : "Send Message"}
                    </button>
                  </form>
                </div>

                {/* Sidebar details & cyber styled Google Map */}
                <div className="contact-sidebar reveal">
                  <div className="info-widget">
                    <div className="info-item">
                      <div className="info-icon-box">
                        <Mail className="info-icon-svg" />
                      </div>
                      <div className="info-text">
                        <span className="info-label">Email Address</span>
                        <span className="info-val">core@tarsrobotics.org</span>
                      </div>
                    </div>

                    <div className="info-item">
                      <div className="info-icon-box">
                        <Phone className="info-icon-svg" />
                      </div>
                      <div className="info-text">
                        <span className="info-label">Phone Number</span>
                        <span className="info-val">+1 (555) 789-9821 [Node TARS]</span>
                      </div>
                    </div>

                    <div className="info-item">
                      <div className="info-icon-box">
                        <MapPin className="info-icon-svg" />
                      </div>
                      <div className="info-text">
                        <span className="info-label">College Location</span>
                        <span className="info-val">Thadomal Shahani Engineering College, Bandra</span>
                      </div>
                    </div>
                  </div>

                  {/* Glass Map Widget */}
                  <div className="map-widget">
                    <iframe 
                      title="TARS Command Lab"
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.183749457223!2d72.83359671489766!3d19.0644341870932!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c91130392c07%3A0xe142c6778c9302!2sThadomal%20Shahani%20Engineering%20College!5e0!3m2!1sen!2sin!4v1652123456789!5m2!1sen!2sin"
                      allowFullScreen="" 
                      loading="lazy"
                    />
                    <div className="map-hud-overlay">
                      <div className="map-hud-pulse" />
                      COORDS: 19.0644° N, 72.8358° E
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ==========================================================================
             7. ENCRYPTED ALERT SUBMISSION MODAL
             ========================================================================== */}
          {formSubmitted && (
            <div className="alert-overlay">
              <div className="alert-box">
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '15px' }}>
                  <svg className="success-icon-svg" viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="#10b981" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h4 className="alert-title" style={{ color: '#10b981' }}>TRANSMISSION SECURELY SENT</h4>
                <p className="alert-msg">
                  Thank you for reaching out, {formData.name}! Your message has been successfully transmitted to the TARS Robotics team. We have received your details and our team will get back to you shortly at {formData.email}.
                </p>
                <button className="btn-primary" style={{ padding: '8px 25px', background: '#10b981', border: 'none', boxShadow: '0 4px 15px rgba(16, 185, 129, 0.3)' }} onClick={handleCloseAlert}>
                  Close Window
                </button>
              </div>
            </div>
          )}

          {/* ==========================================================================
             C. FOOTER
             ========================================================================== */}
          <footer>
            <div className="container">
              <div className="footer-content">
                <a href="#home" className="footer-logo" onClick={(e) => { e.preventDefault(); handleScrollTo('home'); }}>
                  <img src="/tars_logo.png" className="footer-logo-img" alt="TARS Logo" />
                  <span className="footer-logo-text">TARS</span>
                </a>

                <ul className="footer-socials">
                  <li>
                    <a href="https://github.com" target="_blank" rel="noreferrer" className="social-link">
                      <svg className="social-icon-svg" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                      </svg>
                    </a>
                  </li>
                  <li>
                    <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-link">
                      <svg className="social-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                      </svg>
                    </a>
                  </li>
                  <li>
                    <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-link">
                      <svg className="social-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                        <rect x="2" y="9" width="4" height="12"></rect>
                        <circle cx="4" cy="4" r="2"></circle>
                      </svg>
                    </a>
                  </li>
                </ul>

                <p className="footer-copyright">
                  &copy; {new Date().getFullYear()} TARS ROBOTICS &amp; AUTOMATION COMMITTEE. SYS STATUS: ACTIVE 
                </p>
              </div>
            </div>
          </footer>
        </div>
      )}
    </>
  );
}
