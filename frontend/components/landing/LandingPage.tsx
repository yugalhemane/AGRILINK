"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import AuthPage from "../auth/AuthPage";

export default function LandingPage() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [tickerRates, setTickerRates] = useState([
    { crop: "Wheat", modalPrice: 6.42, change: 2.4 },
    { crop: "Soybeans", modalPrice: 13.18, change: -0.8 },
    { crop: "Corn", modalPrice: 4.85, change: 1.1 }
  ]);
  
  const threeRef = useRef<HTMLDivElement>(null);
  const shaderRef = useRef<HTMLCanvasElement>(null);

  // Live market rate fetching
  useEffect(() => {
    const fetchRates = async () => {
      try {
        const apiBase = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:4000";
        const res = await fetch(`${apiBase}/api/market/rates`);
        if (!res.ok) throw new Error("Failed to fetch rates");
        const data = await res.json();
        if (data.rates) {
          const globalRates = data.rates.filter((r: any) => r.isGlobal);
          if (globalRates.length >= 3) {
            setTickerRates(globalRates);
          }
        }
      } catch (err) {
        console.warn("Could not retrieve live rates from API, using cached baseline", err);
      }
    };

    fetchRates();
    const interval = setInterval(fetchRates, 10000);
    return () => clearInterval(interval);
  }, []);

  // Three.js Growth Node setup
  useEffect(() => {
    const container = threeRef.current;
    if (!container) return;

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio || 1);
    container.appendChild(renderer.domElement);

    // Growth Node (Procedural Organic Shape)
    const geometry = new THREE.IcosahedronGeometry(1.5, 4);
    const material = new THREE.MeshPhongMaterial({ 
      color: 0x00c853, 
      wireframe: true, 
      transparent: true, 
      opacity: 0.3 
    });
    const growthNode = new THREE.Mesh(geometry, material);
    scene.add(growthNode);

    // Inner Core
    const coreGeo = new THREE.IcosahedronGeometry(0.8, 1);
    const coreMat = new THREE.MeshPhongMaterial({ 
      color: 0x00c853, 
      emissive: 0x00c853, 
      emissiveIntensity: 0.5 
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    scene.add(core);

    // Lighting
    const pointLight = new THREE.PointLight(0xffffff, 1, 100);
    pointLight.position.set(10, 10, 10);
    scene.add(pointLight);
    scene.add(new THREE.AmbientLight(0x404040));

    camera.position.z = 5;

    // Scroll Logic
    let scrollProgress = 0;
    const handleScroll = () => {
      const scrollHeight = document.body.scrollHeight - window.innerHeight;
      if (scrollHeight > 0) {
        scrollProgress = window.scrollY / scrollHeight;
      }
    };
    window.addEventListener("scroll", handleScroll);

    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      
      // Scene state based on scroll
      growthNode.rotation.y += 0.005;
      growthNode.rotation.x += 0.002;
      growthNode.scale.setScalar(1 + Math.sin(Date.now() * 0.001) * 0.1 + scrollProgress);
      
      core.rotation.y -= 0.01;
      
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // WebGL Atmospheric Shader Setup
  useEffect(() => {
    const canvas = shaderRef.current;
    if (!canvas) return;

    const syncSize = () => {
      const w = canvas.clientWidth || 1280;
      const h = canvas.clientHeight || 720;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(syncSize);
      resizeObserver.observe(canvas);
    }
    syncSize();

    const gl = (canvas.getContext("webgl") || canvas.getContext("experimental-webgl")) as WebGLRenderingContext | null;
    if (!gl) return;

    const vs = `
      attribute vec2 a_position;
      varying vec2 v_texCoord;
      void main() {
        v_texCoord = a_position * 0.5 + 0.5;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    const fs = `
      precision highp float;
      uniform float u_time;
      uniform vec2 u_resolution;
      varying vec2 v_texCoord;
      
      float hash(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
      }
      
      float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          float a = hash(i);
          float b = hash(i + vec2(1.0, 0.0));
          float c = hash(i + vec2(0.0, 1.0));
          float d = hash(i + vec2(1.0, 1.0));
          return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }
      
      void main() {
          vec2 uv = v_texCoord;
          vec2 centered_uv = (uv - 0.5) * vec2(u_resolution.x / u_resolution.y, 1.0);
          
          // Slow, organic field of growth
          float n = noise(centered_uv * 2.0 + u_time * 0.05);
          n += noise(centered_uv * 4.0 - u_time * 0.03) * 0.5;
          
          vec3 color_deep = vec3(0.06, 0.07, 0.11); // Obsidian
          vec3 color_growth = vec3(0.02, 0.78, 0.33); // Emerald
          
          float intensity = smoothstep(0.3, 0.7, n);
          vec3 final_color = mix(color_deep, color_growth * 0.08, intensity);
          
          // Vignette for focus
          float d = length(centered_uv);
          final_color *= (1.0 - smoothstep(0.2, 1.5, d));
          
          gl_FragColor = vec4(final_color, 1.0);
      }
    `;

    const compileShader = (type: number, src: string) => {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      return shader;
    };

    const prog = gl.createProgram()!;
    gl.attachShader(prog, compileShader(gl.VERTEX_SHADER, vs));
    gl.attachShader(prog, compileShader(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
      -1, -1, 
       1, -1, 
      -1,  1, 
       1,  1
    ]), gl.STATIC_DRAW);

    const pos = gl.getAttribLocation(prog, "a_position");
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(prog, "u_time");
    const uRes = gl.getUniformLocation(prog, "u_resolution");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");

    let mouse = { x: canvas.width / 2, y: canvas.height / 2 };
    const handleMouseMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width && rect.height) {
        const nx = (event.clientX - rect.left) / rect.width;
        const ny = 1.0 - (event.clientY - rect.top) / rect.height;
        mouse.x = nx * canvas.width;
        mouse.y = ny * canvas.height;
      }
    };
    window.addEventListener("mousemove", handleMouseMove);

    let animationFrameId: number;
    const render = (t: number) => {
      syncSize();
      gl.viewport(0, 0, canvas.width, canvas.height);
      if (uTime) gl.uniform1f(uTime, t * 0.001);
      if (uRes) gl.uniform2f(uRes, canvas.width, canvas.height);
      if (uMouse) gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      animationFrameId = requestAnimationFrame(render);
    };
    render(0);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
      gl.deleteProgram(prog);
      gl.deleteBuffer(buf);
    };
  }, []);

  // IntersectionObserver for reveal effects and Nav hide logic
  useEffect(() => {
    // 1. Reveal scroll animation observer
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      });
    }, observerOptions);

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    // 2. Hide / Show Nav on scroll
    let lastScroll = 0;
    const handleScrollNav = () => {
      const nav = document.querySelector("header");
      if (!nav) return;
      const currentScroll = window.pageYOffset;
      if (currentScroll <= 0) {
        nav.classList.remove("-translate-y-24");
        return;
      }
      if (currentScroll > lastScroll && !nav.classList.contains("-translate-y-24")) {
        // Scrolling down
        nav.classList.add("-translate-y-24");
      } else if (currentScroll < lastScroll && nav.classList.contains("-translate-y-24")) {
        // Scrolling up
        nav.classList.remove("-translate-y-24");
      }
      lastScroll = currentScroll;
    };
    window.addEventListener("scroll", handleScrollNav);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScrollNav);
    };
  }, []);

  return (
    <div className="bg-[#f3fcee] dark:bg-[#0a0f0d] text-[#151e15] dark:text-[#edf6e8] font-sans selection:bg-[#00c853]/20 selection:text-[#006e2a] dark:selection:text-[#3ce36a] min-h-screen overflow-x-hidden relative transition-colors duration-300">
      <style dangerouslySetInnerHTML={{__html: `
        .glass-accent {
            background: rgba(255, 255, 255, 0.4);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
        }
        .dark .glass-accent {
            background: rgba(0, 0, 0, 0.4);
            border-color: rgba(56, 69, 55, 0.3);
        }
        .reveal {
            opacity: 0;
            transform: translateY(30px);
            transition: all 1.2s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .reveal.active {
            opacity: 1;
            transform: translateY(0);
        }
        .ticker-wrap {
            overflow: hidden;
        }
        .ticker-move {
            display: inline-flex;
            white-space: nowrap;
            animation: ticker 30s linear infinite;
        }
        @keyframes ticker {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
        }
      `}} />

      {/* Global Atmospheric Shader Background */}
      <div className="fixed inset-0 w-full h-full -z-20 opacity-30 pointer-events-none" style={{ display: "block" }}>
        <canvas ref={shaderRef} className="block w-full h-full" />
      </div>

      {/* Top Header Navigation (Floating) */}
      <header className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 py-2 bg-[#f3fcee]/80 dark:bg-[#0a0f0d]/80 backdrop-blur-xl rounded-full mt-4 mx-auto max-w-[90%] md:max-w-4xl border border-[#bbcbb8]/30 dark:border-[#384537]/30 shadow-lg transition-transform duration-300">
        <div className="font-outfit text-xl font-bold text-[#006e2a] dark:text-[#3ce36a] tracking-tighter cursor-pointer">AgriLink</div>
        <nav className="hidden md:flex items-center space-x-8">
          <a className="font-outfit text-sm text-[#006e2a] dark:text-[#3ce36a] font-bold hover:bg-[#e7f1e3]/50 dark:hover:bg-[#1c2a1c]/50 transition-colors px-4 py-2 rounded-full" href="#">Home</a>
          <a className="font-outfit text-sm text-[#3c4a3c] dark:text-[#a0b0a0] hover:bg-[#e7f1e3]/50 dark:hover:bg-[#1c2a1c]/50 transition-colors px-4 py-2 rounded-full" href="#" onClick={() => setIsAuthOpen(true)}>Command Center</a>
          <a className="font-outfit text-sm text-[#3c4a3c] dark:text-[#a0b0a0] hover:bg-[#e7f1e3]/50 dark:hover:bg-[#1c2a1c]/50 transition-colors px-4 py-2 rounded-full" href="#" onClick={() => setIsAuthOpen(true)}>Academy</a>
        </nav>
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => setIsAuthOpen(true)}
            className="material-symbols-outlined text-[#006e2a] dark:text-[#3ce36a] p-2 hover:bg-[#e7f1e3]/50 dark:hover:bg-[#1c2a1c]/50 rounded-full transition-all"
            aria-label="Launch assistant"
          >
            smart_toy
          </button>
          <div 
            onClick={() => setIsAuthOpen(true)}
            className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#006e2a]/20 dark:border-[#3ce36a]/20 cursor-pointer hover:border-[#006e2a]/40 dark:hover:border-[#3ce36a]/40 transition-colors"
          >
            <img 
              alt="Personal Assistant" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQTo3R87Et5QzuB0AxV_IndHrXepfwDkZdXouxyZ8dGnGNbeVpSHUyPGdEOZ3_YhbrnF5WTYkzGbcHIADqVL-Q7lsniClNvnu1aSSHgwPFJZ9tDw2_Z0KyoxVci8jBT7BRyjkdNApjjLk_BYs0TlJ0Dg9x_VWc2Xu-wGiPM3qI00RY6SJanoPuhOp2-QdbI2TggmAduqsD1OhlcBDeEmLB7CBwKzUM5dig6LYlJ_TCYrzr44bqyEB2M9mMYCBgdp1IkDXrP5mzceUl" 
            />
          </div>
        </div>
      </header>

      {/* Hero Section: The Operating System for Modern Agriculture */}
      <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-20 px-5 md:px-10 overflow-hidden">
        <div ref={threeRef} className="absolute inset-0 -z-10 flex items-center justify-center scale-110 md:scale-150 opacity-80 pointer-events-none" style={{ display: "block" }} />
        
        <div className="relative z-10 text-center max-w-5xl space-y-8 reveal">
          <span className="font-outfit text-xs font-bold text-[#006e2a] dark:text-[#3ce36a] tracking-[0.2em] uppercase">PIONEERING PRECISION</span>
          <h1 className="font-outfit text-4xl md:text-6xl text-[#151e15] dark:text-[#edf6e8] font-bold leading-tight tracking-tight">
            The Operating System for <br />
            <span className="bg-gradient-to-r from-[#006e2a] to-[#00c853] dark:from-[#3ce36a] dark:to-[#69ff87] bg-clip-text text-transparent">Modern Agriculture.</span>
          </h1>
          <p className="font-sans text-base md:text-lg text-[#3c4a3c] dark:text-[#a0b0a0] max-w-2xl mx-auto opacity-80 leading-relaxed">
            Empowering farmers with AI-driven intelligence from seed to sale. Manage crops, diagnose diseases, and access global markets in one seamless platform.
          </p>
          <div className="pt-8">
            <button 
              onClick={() => setIsAuthOpen(true)}
              className="bg-gradient-to-r from-[#006e2a] to-[#00c853] dark:from-[#00c853] dark:to-[#006e2a] text-white dark:text-black px-10 py-5 rounded-full font-bold shadow-xl hover:scale-105 transition-transform duration-300 hover:shadow-[#00c853]/20"
            >
              Start Your Harvest
            </button>
          </div>
        </div>
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce opacity-40">
          <span className="material-symbols-outlined text-4xl">expand_more</span>
        </div>
      </section>

      {/* Problem Section: Built for the Modern Steward */}
      <section className="py-20 px-5 md:px-10 bg-white/40 dark:bg-[#101710]/10 border-y border-[#bbcbb8]/20 dark:border-[#384537]/20 transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 reveal">
            <h2 className="font-outfit text-3xl md:text-4xl font-semibold text-[#151e15] dark:text-[#edf6e8] mb-4">Built for the Modern Steward</h2>
            <p className="font-sans text-base md:text-lg text-[#3c4a3c] dark:text-[#a0b0a0] max-w-2xl mx-auto opacity-80">
              Traditional farming faces complex challenges. We provide the digital tools to solve them with precision and ease.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="group p-8 rounded-2xl glass-accent border border-[#bbcbb8]/20 dark:border-[#384537]/30 hover:border-[#006e2a]/50 dark:hover:border-[#3ce36a]/50 transition-all duration-300">
              <div className="w-16 h-16 bg-[#006e2a]/10 dark:bg-[#3ce36a]/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="material-symbols-outlined text-[#006e2a] dark:text-[#3ce36a] text-4xl">coronavirus</span>
              </div>
              <h3 className="font-outfit text-xl font-bold text-[#151e15] dark:text-[#edf6e8] mb-3">Disease Management</h3>
              <p className="text-[#3c4a3c] dark:text-[#a0b0a0] text-sm leading-relaxed opacity-80">
                Stop crop failure before it spreads. Our AI identifies pathogens with 99% accuracy in seconds.
              </p>
            </div>
            <div className="group p-8 rounded-2xl glass-accent border border-[#bbcbb8]/20 dark:border-[#384537]/30 hover:border-[#006e2a]/50 dark:hover:border-[#3ce36a]/50 transition-all duration-300">
              <div className="w-16 h-16 bg-[#006e2a]/10 dark:bg-[#3ce36a]/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="material-symbols-outlined text-[#006e2a] dark:text-[#3ce36a] text-4xl">local_shipping</span>
              </div>
              <h3 className="font-outfit text-xl font-bold text-[#151e15] dark:text-[#edf6e8] mb-3">Logistical Friction</h3>
              <p className="text-[#3c4a3c] dark:text-[#a0b0a0] text-sm leading-relaxed opacity-80">
                Automated tracking and route optimization for farm-to-table delivery without the paperwork.
              </p>
            </div>
            <div className="group p-8 rounded-2xl glass-accent border border-[#bbcbb8]/20 dark:border-[#384537]/30 hover:border-[#006e2a]/50 dark:hover:border-[#3ce36a]/50 transition-all duration-300">
              <div className="w-16 h-16 bg-[#006e2a]/10 dark:bg-[#3ce36a]/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="material-symbols-outlined text-[#006e2a] dark:text-[#3ce36a] text-4xl">trending_down</span>
              </div>
              <h3 className="font-outfit text-xl font-bold text-[#151e15] dark:text-[#edf6e8] mb-3">Market Volatility</h3>
              <p className="text-[#3c4a3c] dark:text-[#a0b0a0] text-sm leading-relaxed opacity-80">
                Real-time price locks and global demand forecasting to protect your harvest margins.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AI Crop Doctor Section */}
      <section className="py-20 px-5 md:px-10 bg-[#edf6e8]/30 dark:bg-[#101710]/20 transition-colors duration-300">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-10 reveal">
            <div className="space-y-4">
              <span className="inline-block py-1 px-3 bg-[#006e2a]/10 dark:bg-[#3ce36a]/15 text-[#006e2a] dark:text-[#3ce36a] rounded-full text-xs font-bold tracking-widest uppercase">
                AI CROP DOCTOR
              </span>
              <h2 className="font-outfit text-3xl md:text-4xl font-semibold text-[#151e15] dark:text-[#edf6e8]">
                One scan. Instant diagnosis. Expert treatment.
              </h2>
              <p className="font-sans text-base md:text-lg text-[#3c4a3c] dark:text-[#a0b0a0] max-w-xl">
                Our neural network has been trained on millions of agricultural samples. Simply point your camera, and receive a laboratory-grade report with actionable treatment plans in under three seconds.
              </p>
            </div>
            <div className="flex flex-col gap-6">
              <div className="flex items-start gap-4 glass-accent p-6 rounded-xl border border-[#bbcbb8]/20 dark:border-[#384537]/30">
                <span className="material-symbols-outlined text-[#006e2a] dark:text-[#3ce36a] text-3xl">biotech</span>
                <div>
                  <h4 className="font-outfit text-lg font-bold">Laboratory Precision</h4>
                  <p className="text-[#3c4a3c] dark:text-[#a0b0a0] text-sm opacity-70 mt-1">98.4% Accuracy across 1,200 plant species and pathogens.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 glass-accent p-6 rounded-xl border border-[#bbcbb8]/20 dark:border-[#384537]/30">
                <span className="material-symbols-outlined text-[#006e2a] dark:text-[#3ce36a] text-3xl">offline_bolt</span>
                <div>
                  <h4 className="font-outfit text-lg font-bold">Field Ready</h4>
                  <p className="text-[#3c4a3c] dark:text-[#a0b0a0] text-sm opacity-70 mt-1">Offline mode enables real-time diagnostic checks in remote field locations.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative group reveal">
            <div className="relative rounded-xl overflow-hidden shadow-2xl aspect-[4/5]">
              <img 
                alt="Smartphone crop diagnostics" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAcEoBi50ZeJ_W2D3udd2yHSHGSylfp61utaLCutkW6eAnjK93FFMO5nfJxj3-Vc_cOf4dmwLqjHey0_AbkvF3al6DYLpc00U9v3kIwGulB12HjSvs50J206MLjQfG9KfLEfFsvtxZBTzxLgIIpyn12YudyH2kPvOV_zqjAREsLz5AwEzLg_tPKMAFP0sr0xN9XlKS6tqekm4-RpU6P-V-wN_WtBga3DCHQ8GM5BSI1fVTGX-kJOBvxIn9CczTbqlfvzJdxQIeeXL4y" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#f3fcee]/80 dark:from-[#0a0f0d]/80 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 glass-accent p-6 rounded-lg border border-white/20 dark:border-[#384537]/30">
                <div className="flex justify-between items-end">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#006e2a] dark:text-[#3ce36a]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                    <div>
                      <span className="font-outfit text-[10px] font-bold text-[#006e2a] dark:text-[#3ce36a] tracking-wider uppercase">DIAGNOSIS COMPLETE</span>
                      <p className="font-outfit text-lg font-bold mt-0.5 text-[#151e15] dark:text-[#edf6e8]">Early Stage Nitrogen Deficiency</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Decorative background glows */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#006e2a]/10 dark:bg-[#3ce36a]/5 blur-[80px] rounded-full" />
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-[#00c853]/10 dark:bg-[#00c853]/5 blur-[100px] rounded-full" />
          </div>
        </div>
      </section>

      {/* Section 3: Discover Your Value (Market Intelligence) */}
      <section className="py-20 overflow-hidden bg-[#2a3329] dark:bg-[#131c13] text-[#eaf4e5] transition-colors duration-300">
        <div className="px-5 md:px-10 max-w-7xl mx-auto mb-16 reveal">
          <h2 className="font-outfit text-3xl md:text-4xl font-semibold">Discover Your Value.</h2>
          <p className="font-sans text-base md:text-lg opacity-60 mt-4 max-w-xl">
            Global market fluctuations, distilled into organic intelligence. Real-time arbitrage opportunities at your fingertips.
          </p>
        </div>
        
        {/* Infinite Stock Ticker */}
        <div className="ticker-wrap w-full border-y border-white/10 py-12">
          <div className="ticker-move flex items-center">
            {[...tickerRates, ...tickerRates].map((item, idx) => (
              <div key={idx} className="flex items-center gap-12 pr-12 text-[#eaf4e5]">
                <div className="flex flex-col text-[#eaf4e5]">
                  <span className="font-outfit text-[10px] font-bold opacity-45 uppercase tracking-wider">
                    {item.crop.toUpperCase()} / BU
                  </span>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="font-outfit text-2xl font-bold">${item.modalPrice}</span>
                    <span className={`flex items-center font-bold text-sm ${
                      item.change >= 0 ? "text-[#69ff87] dark:text-[#3ce36a]" : "text-[#ba1a1a]"
                    }`}>
                      <span className="material-symbols-outlined text-sm">
                        {item.change >= 0 ? "trending_up" : "trending_down"}
                      </span>{" "}
                      {item.change >= 0 ? "+" : ""}{item.change}%
                    </span>
                  </div>
                </div>
                <div className="w-px h-12 bg-white/10" />
              </div>
            ))}
          </div>
        </div>

        {/* Marketplace Showcase Grid */}
        <div className="px-5 md:px-10 max-w-7xl mx-auto mt-20 reveal">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <span className="font-outfit text-xs font-bold text-[#69ff87] dark:text-[#3ce36a] tracking-[0.2em] uppercase">DIRECT TRADE EXCHANGE</span>
              <h2 className="font-outfit text-3xl md:text-4xl font-semibold mt-2">Real Farmers. Real Bids. Real Impact.</h2>
              <p className="text-sm opacity-60 mt-2">Trade directly with verified buyers globally.</p>
            </div>
            <button 
              onClick={() => setIsAuthOpen(true)}
              className="text-[#69ff87] dark:text-[#3ce36a] font-bold flex items-center gap-2 hover:translate-x-2 transition-transform duration-300"
            >
              View Entire Market <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-[#151e15]">
            {/* Crop Card 1 */}
            <div className="group bg-white/95 dark:bg-[#1c241c]/95 border border-[#bbcbb8]/20 dark:border-[#384537]/30 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 dark:text-[#edf6e8]">
              <div className="relative h-48 overflow-hidden">
                <img 
                  alt="Honeycrisp Apples" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAOqHDlGKhrWc23aOyS3XrhIIa5dSbqJb6w8yNU_-Cjua9AAwPUDn-9zKCnYZLVY_IL1CTIRckJbL1hCCIEaO7ePzR8SFKWDuwggUlhU4lGiOLJTwaaftUNstV3QI4WrqkGRvR8uaNuPnwtz0OQuwDU1k3hZUwAzhY8VvD2u3yAMkWxEYT9Z9xmFw5WjuccYSyLkYY02VLQrBbr1cBsSu9kM6gtLjzxVL3XoRoxp1nuPQDPRSJFk1gAoPi_cGJZCz3yePrKYSwCOufE" 
                />
                <div className="absolute top-3 right-3 bg-white/90 dark:bg-[#131c13]/90 backdrop-blur px-2 py-1 rounded-full text-[10px] font-bold text-[#006e2a] dark:text-[#3ce36a]">TOP BID</div>
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-outfit text-lg font-bold">Honeycrisp Apple</h4>
                  <span className="text-[#006e2a] dark:text-[#3ce36a] font-bold">$2.45/lb</span>
                </div>
                <div className="flex items-center gap-1 mb-5">
                  <span className="material-symbols-outlined text-xs text-yellow-500" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="text-xs opacity-75">4.9 · Green Acres Farm</span>
                </div>
                <button 
                  onClick={() => setIsAuthOpen(true)}
                  className="w-full bg-[#e7f1e3] hover:bg-[#006e2a] hover:text-white dark:bg-[#101710] dark:hover:bg-[#3ce36a] dark:hover:text-black py-2.5 rounded-lg font-bold text-sm text-[#006e2a] dark:text-[#3ce36a] transition-all duration-300 active:scale-95"
                >
                  Place Bid
                </button>
              </div>
            </div>

            {/* Crop Card 2 */}
            <div className="group bg-white/95 dark:bg-[#1c241c]/95 border border-[#bbcbb8]/20 dark:border-[#384537]/30 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 dark:text-[#edf6e8]">
              <div className="relative h-48 overflow-hidden">
                <img 
                  alt="Arabica Coffee" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZZrvrd3G4w2uRJLm6-lP-La8d9Y67P0WTZ3p9F5U4rEn1FAZpVz4blbamxrO4LIYzNaZ7K5LygZHn4FT1DydqBM0kpIjwVHA7GZfck_PhqptmNJmqQCCMsRWtFI6YIE9qjwaptTzmCNCrYiv380Zz5DHyJCtyO8z1KuyftPSSd8zWXRz6Z1yMtPFWTgd5EfiZhcbOXetxQW9LLleR88yJrEkQM0w7LEsF3RZzojsHPHWzXkBV374ORHGbfTF54s3G6Dv7qrfLxa7o" 
                />
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-outfit text-lg font-bold">Arabica Coffee</h4>
                  <span className="text-[#006e2a] dark:text-[#3ce36a] font-bold">$18.20/kg</span>
                </div>
                <div className="flex items-center gap-1 mb-5">
                  <span className="material-symbols-outlined text-xs text-yellow-500" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="text-xs opacity-75">5.0 · Highlands Collective</span>
                </div>
                <button 
                  onClick={() => setIsAuthOpen(true)}
                  className="w-full bg-[#e7f1e3] hover:bg-[#006e2a] hover:text-white dark:bg-[#101710] dark:hover:bg-[#3ce36a] dark:hover:text-black py-2.5 rounded-lg font-bold text-sm text-[#006e2a] dark:text-[#3ce36a] transition-all duration-300 active:scale-95"
                >
                  Place Bid
                </button>
              </div>
            </div>

            {/* Crop Card 3 */}
            <div className="group bg-white/95 dark:bg-[#1c241c]/95 border border-[#bbcbb8]/20 dark:border-[#384537]/30 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 dark:text-[#edf6e8]">
              <div className="relative h-48 overflow-hidden">
                <img 
                  alt="Rainbow Carrots" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA76DcIkAUoWM2lBuSOzu4c3_-eX2jUsyn5GJrobhW1925l7fX0chtZHb5xNC9m9c5pgz_JV6mIAtCM8HzfCwNV_YhMMQLUCrQ5kkbFZOVKEGG8qMNQhuwadKngPLWOlUTDxFajBn9XK9lhEYvY9fr367k_OrEhmU0ySgE5o9QS6FZF-scJEfx1wyUZthDC_ekQdVr2eAAk7XCFDqbcJU-6gNUAzTeipTplZ_WzofPYSIQS0mW2FYQKyKyqOcDEnuLxtW9-lOcMk5Uk" 
                />
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-outfit text-lg font-bold">Rainbow Carrots</h4>
                  <span className="text-[#006e2a] dark:text-[#3ce36a] font-bold">$1.15/ea</span>
                </div>
                <div className="flex items-center gap-1 mb-5">
                  <span className="material-symbols-outlined text-xs text-yellow-500" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="text-xs opacity-75">4.8 · Terra Organic</span>
                </div>
                <button 
                  onClick={() => setIsAuthOpen(true)}
                  className="w-full bg-[#e7f1e3] hover:bg-[#006e2a] hover:text-white dark:bg-[#101710] dark:hover:bg-[#3ce36a] dark:hover:text-black py-2.5 rounded-lg font-bold text-sm text-[#006e2a] dark:text-[#3ce36a] transition-all duration-300 active:scale-95"
                >
                  Place Bid
                </button>
              </div>
            </div>

            {/* Crop Card 4 */}
            <div className="group bg-white/95 dark:bg-[#1c241c]/95 border border-[#bbcbb8]/20 dark:border-[#384537]/30 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 dark:text-[#edf6e8]">
              <div className="relative h-48 overflow-hidden">
                <img 
                  alt="Tuscan Kale" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCLxu6OingGvDkoGzvDH8ytjAZxWVY-jLtk9-CZkqS75izdE6GVvnYV4xB2xANQHdaOSH8KdK7TUoB2qtzFIRpF5K2d0g672o5I1Gagv4RpIE1WkMGu_KUMLBs1LcsZv5EvyLngQjFo_iDb99yawS61n34jeP9-mivKFn_eLCY7Qr8FjO1kr7t40v7TBXw21ZoNnj9Eg6LvOXUKA7dEO2c0V4s8KBBuPPYPN6XN94vcnsdaRAX3pmVyIc0n4q16b6oJeIS7Kv2cbQLK" 
                />
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-outfit text-lg font-bold">Tuscan Kale</h4>
                  <span className="text-[#006e2a] dark:text-[#3ce36a] font-bold">$3.50/bu</span>
                </div>
                <div className="flex items-center gap-1 mb-5">
                  <span className="material-symbols-outlined text-xs text-yellow-500" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="text-xs opacity-75">4.9 · Ridge Valley</span>
                </div>
                <button 
                  onClick={() => setIsAuthOpen(true)}
                  className="w-full bg-[#e7f1e3] hover:bg-[#006e2a] hover:text-white dark:bg-[#101710] dark:hover:bg-[#3ce36a] dark:hover:text-black py-2.5 rounded-lg font-bold text-sm text-[#006e2a] dark:text-[#3ce36a] transition-all duration-300 active:scale-95"
                >
                  Place Bid
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Academy Section: Master the Craft */}
      <section className="py-20 bg-gradient-to-b from-[#edf6e8]/20 to-[#edf6e8]/40 dark:from-[#0a0f0d] dark:to-[#0d150e]/60 border-t border-[#bbcbb8]/20 dark:border-[#384537]/30 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="mb-12 reveal">
            <span className="font-outfit text-xs font-bold text-[#006e2a] dark:text-[#3ce36a] tracking-[0.2em] uppercase">LEARNING ACADEMY</span>
            <h2 className="font-outfit text-3xl md:text-4xl font-semibold mt-2">Master the Craft</h2>
            <p className="font-sans text-base text-[#3c4a3c] dark:text-[#a0b0a0] mt-2">Learn from the world's leading agricultural scientists and successful growers.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Course 1 */}
            <div 
              onClick={() => setIsAuthOpen(true)}
              className="group cursor-pointer relative aspect-[3/4] rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500"
            >
              <img 
                alt="Precision Irrigation 101" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDcOnQT9ghsghsL8fV37TlV-aGTpB_tu7m7__iutq0NSLPLEPBa_Niew2bvAMxkl2S3xY_y7LEwtdcuqcP45-kTs79PgeUIcjzlH5oS1bUsz4-hBZT0seM1oQS4OZ_wTqyfo40Xvb1-FGVeKxB2UH44IRbGiokcREsr57EQtQrZKyrxE43G54yO0KCjbjvEMBur9wFzxmEoqoyrOIlZiVVo_OAOfi0g8WjCzprVqm3FnB1YSnvPSt_P5KEdgjr_B_3uyU5xKJGsL1nk" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex flex-col justify-end p-5 text-white">
                <span className="text-[10px] font-bold tracking-widest text-[#3ce36a] uppercase mb-1">New Mastery Course</span>
                <h4 className="font-outfit text-lg font-bold">Precision Irrigation 101</h4>
              </div>
            </div>

            {/* Course 2 */}
            <div 
              onClick={() => setIsAuthOpen(true)}
              className="group cursor-pointer relative aspect-[3/4] rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500"
            >
              <img 
                alt="Biodiversity in Orchards" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOlbArD_NWLPPwpQiURrXLKSmP7VTq3J42U2mK3WPfl9Bw4k5-gzWhXKG9HjFET9nBsRKj6F3pE86B3kCR77Er7mPy8S4VXJjZW0poay8TH5Jgd0J6-MszcENeaIk-2PNm8YPGnj7_S1EBgLxKxVZ5K9SOtfsB3A5EfbFGeh_iJ4NLlKtgILE0xDTQODGCJAmFR3n__yQk7OMWIJSiyGf17XftVrLNSEYppL_c5IjAURn7lJy3kVsUC9_vUH-RVyJtINZcC6x0U8w6" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex flex-col justify-end p-5 text-white">
                <span className="text-[10px] font-bold tracking-widest text-[#3ce36a] uppercase mb-1">Ecosystems</span>
                <h4 className="font-outfit text-lg font-bold">Biodiversity in Orchards</h4>
              </div>
            </div>

            {/* Course 3 */}
            <div 
              onClick={() => setIsAuthOpen(true)}
              className="group cursor-pointer relative aspect-[3/4] rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500"
            >
              <img 
                alt="Regenerative Foundations" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBHeidpsfHzJrHkoMfkjRQghgYcu6Hj-eRH-_mRRqYUGLiVSo8bLcHS5omlklG_bT9zg9FC3K1MAI8V3c3rBWH1d8hfQWpED2vi_TBF7Lvku2pKJ4_zkpF3THW-NiW9DJwaD6L8-sx9hSZUAoSRevrP7mivobXnf0z9vLMKCW9omKkCnp7PXQxGCt_ptZOpnPgYGuttQeECgrm-fySkJFpCJmSn1YPGjBav0_SKmSO5E0DcB0L7HKf0N3ad5Bv3B5wLn3ZHMT6BWLuh" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex flex-col justify-end p-5 text-white">
                <span className="text-[10px] font-bold tracking-widest text-[#3ce36a] uppercase mb-1">Soil Science</span>
                <h4 className="font-outfit text-lg font-bold">Regenerative Foundations</h4>
              </div>
            </div>

            {/* Course 4 */}
            <div 
              onClick={() => setIsAuthOpen(true)}
              className="group cursor-pointer relative aspect-[3/4] rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500"
            >
              <img 
                alt="The 500% Growth Story" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1w_kqx81bpB5pIr7pUzo8kFBuFsHoEX4CJ-AG45UV51Q7k2w6QD5eVRItSymuoQbTlR_7h8IaNI5LuUUQzkJBJm8QPdRZzHAnl5BjKzXr64yp4RzJg2qhz_G7HJUdoSs6W2mwaecthaGsOsGE5WuWork6K-pF0F32uPo3SoJ0pSfIb3J5NkEWHTxo8vzbbQN0-JWXWnHoLMzrQTWYYE7YjglxxkCqjzL0jDPHxoxSq2yHX-y1KOfbh2JeQrhAHV_IBe42kDBB5rgk" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex flex-col justify-end p-5 text-white">
                <span className="text-[10px] font-bold tracking-widest text-[#3ce36a] uppercase mb-1">Success Story</span>
                <h4 className="font-outfit text-lg font-bold">The 500% Growth Story</h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="relative min-h-[819px] flex items-center justify-center py-20 px-5 md:px-10 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img 
            alt="Steward in the Field" 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdUSN6V5VPTF8Lgmy3uBdGC9uKq9FX7tS_bVrrfjxFZa0FXlMWo0ksyRYtRpWhQ3cKCTZQlLkmTn3kGrr_ffKBswqOQbzmh8xTqPpFLY4K2nUAhTcMCFt3AovrpD-DPNll51AF8dy5EqG8QyL5k6EAFeXy38n2aV94bSAouRkOcBWdg9MRo2noocPw1MIg5vCbHjXWmPGjqfDcQHnsJHf--8gNvl7g4CBac7lcUAmrYG0zk-ggugvB1puZ8crw5TIXeNiD7PVmHVdj" 
          />
          <div className="absolute inset-0 bg-[#f3fcee]/20 dark:bg-[#0a0f0d]/30 backdrop-blur-[2px]" />
        </div>
        <div className="bg-[#f3fcee]/95 dark:bg-[#0d150e]/95 p-8 md:p-12 max-w-3xl rounded-xl shadow-2xl border border-[#bbcbb8]/20 dark:border-[#384537]/30 text-center space-y-8 reveal">
          <span className="font-outfit text-xs font-bold text-[#006e2a] dark:text-[#3ce36a] tracking-wider uppercase">TESTIMONIAL</span>
          <blockquote className="font-outfit text-2xl md:text-3xl italic text-[#151e15] dark:text-[#edf6e8] leading-relaxed">
            "AgriLink didn't just give me data. It gave me my time back, and the confidence that my land is thriving even when I'm not looking at it."
          </blockquote>
          <div className="flex flex-col items-center">
            <p className="font-outfit text-lg font-bold text-[#151e15] dark:text-[#edf6e8]">Arthur Sterling</p>
            <p className="text-xs text-[#3c4a3c] dark:text-[#a0b0a0] opacity-60 mt-1">Steward of Sterling Plains (1,200 Acres)</p>
          </div>
          <div className="pt-6">
            <button 
              onClick={() => setIsAuthOpen(true)}
              className="border-2 border-[#006e2a] dark:border-[#3ce36a] text-[#006e2a] dark:text-[#3ce36a] hover:bg-[#006e2a] dark:hover:bg-[#3ce36a] hover:text-white dark:hover:text-black px-10 py-4 rounded-full font-bold transition-all duration-300"
            >
              Read the Legacy Story
            </button>
          </div>
        </div>
      </section>

      {/* Mobile OS Teaser Section */}
      <section className="py-20 px-5 md:px-10 bg-[#edf6e8]/20 dark:bg-[#101710]/10 border-t border-[#bbcbb8]/20 dark:border-[#384537]/30 transition-colors duration-300">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 space-y-6 reveal">
            <h2 className="font-outfit text-3xl md:text-5xl font-semibold text-[#151e15] dark:text-[#edf6e8]">
              Your Farm, <br/>
              <span className="bg-gradient-to-r from-[#006e2a] to-[#00c853] dark:from-[#3ce36a] dark:to-[#69ff87] bg-clip-text text-transparent">in the Palm of Your Hand.</span>
            </h2>
            <p className="font-sans text-base md:text-lg text-[#3c4a3c] dark:text-[#a0b0a0] leading-relaxed">
              The AgriLink app brings full operational control to your smartphone. Manage logistics, check health sensors, and message buyers while you're in the field.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <button 
                onClick={() => setIsAuthOpen(true)}
                className="bg-black text-white hover:bg-neutral-800 px-6 py-3 rounded-xl flex items-center gap-3 transition-colors active:scale-95"
              >
                <span className="material-symbols-outlined text-2xl">apps</span>
                <div className="text-left">
                  <p className="text-[8px] uppercase leading-none opacity-60">Download on the</p>
                  <p className="font-bold leading-none text-sm">App Store</p>
                </div>
              </button>
              <button 
                onClick={() => setIsAuthOpen(true)}
                className="bg-black text-white hover:bg-neutral-800 px-6 py-3 rounded-xl flex items-center gap-3 transition-colors active:scale-95"
              >
                <span className="material-symbols-outlined text-2xl">play_arrow</span>
                <div className="text-left">
                  <p className="text-[8px] uppercase leading-none opacity-60">Get it on</p>
                  <p className="font-bold leading-none text-sm">Google Play</p>
                </div>
              </button>
            </div>
          </div>
          <div className="flex-1 relative flex justify-center reveal">
            {/* Phone Frame */}
            <div className="relative w-[280px] h-[560px] bg-black rounded-[48px] border-[8px] border-[#3c4a3c]/30 shadow-2xl overflow-hidden">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-5 bg-black rounded-b-2xl z-20"></div>
              <img 
                alt="AgriLink App Interface" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBrqO8hvCYzchxY5iorIaKgzP0AVMoM5uID2Nt17sTMN6-8oMvU3-LLv21VmWXPfLXiuRBT42T2g_jFQKpCk9y3Nvc5xW0WJFBZ_XCILxDDQb31YTzf5ye-YTAduIecon6iAwgMJW_Hz31qGFvSFPeGbbXI11sf8HM4mjuebX9h3GgQwuFFpxfLBAdZZ7IaKq04-mWBGLTGam9AbwNkt90p4c14mq_hXqLLGTpHvpr4IBm4eYg7L7jOTnWYZVMhRRq3mXJ5_F_LWXI2" 
              />
            </div>
            {/* Decorative background blur */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#006e2a]/5 dark:bg-[#3ce36a]/5 rounded-full blur-[80px]"></div>
          </div>
        </div>
      </section>

      {/* SideNavBar (Shared Component - Web Only) - Slides in on hover of left side screen trigger */}
      <div className="hidden md:block fixed left-0 top-1/2 -translate-y-1/2 h-[500px] w-8 hover:w-28 z-40 group transition-all duration-200">
        <aside className="absolute left-4 top-0 bottom-0 flex flex-col items-center justify-between py-6 bg-[#f3fcee]/85 dark:bg-[#0a0f0d]/85 backdrop-blur-xl w-16 rounded-full border border-[#bbcbb8]/20 dark:border-[#384537]/30 shadow-xl h-full transition-all duration-300 transform -translate-x-[120%] group-hover:translate-x-0">
          <div className="w-10 h-10 bg-[#006e2a]/10 dark:bg-[#3ce36a]/10 rounded-full flex items-center justify-center text-[#006e2a] dark:text-[#3ce36a] mb-4">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: '"FILL" 1' }}>agriculture</span>
          </div>
          <div className="flex flex-col items-center space-y-4">
            <button 
              onClick={() => setIsAuthOpen(true)}
              className="group relative flex flex-col items-center text-[#006e2a] dark:text-[#3ce36a] bg-[#006e2a]/10 dark:bg-[#3ce36a]/10 rounded-full p-3 hover:scale-110 transition-transform duration-300"
            >
              <span className="material-symbols-outlined">dashboard</span>
              <span className="absolute left-16 bg-[#151e15] dark:bg-[#edf6e8] text-[#f3fcee] dark:text-[#151e15] px-3 py-1 rounded text-[10px] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md">Command Center</span>
            </button>
            <button 
              onClick={() => setIsAuthOpen(true)}
              className="group relative flex flex-col items-center text-[#5a605d] dark:text-[#a0b0a0] p-3 hover:text-[#006e2a] dark:hover:text-[#3ce36a] hover:scale-110 transition-all duration-300"
            >
              <span className="material-symbols-outlined">medical_services</span>
            </button>
            <button 
              onClick={() => setIsAuthOpen(true)}
              className="group relative flex flex-col items-center text-[#5a605d] dark:text-[#a0b0a0] p-3 hover:text-[#006e2a] dark:hover:text-[#3ce36a] hover:scale-110 transition-all duration-300"
            >
              <span className="material-symbols-outlined">storefront</span>
            </button>
            <button 
              onClick={() => setIsAuthOpen(true)}
              className="group relative flex flex-col items-center text-[#5a605d] dark:text-[#a0b0a0] p-3 hover:text-[#006e2a] dark:hover:text-[#3ce36a] hover:scale-110 transition-all duration-300"
            >
              <span className="material-symbols-outlined">school</span>
            </button>
            <button 
              onClick={() => setIsAuthOpen(true)}
              className="group relative flex flex-col items-center text-[#5a605d] dark:text-[#a0b0a0] p-3 hover:text-[#006e2a] dark:hover:text-[#3ce36a] hover:scale-110 transition-all duration-300"
            >
              <span className="material-symbols-outlined">groups</span>
            </button>
          </div>
          <button 
            onClick={() => setIsAuthOpen(true)}
            className="text-[#3c4a3c] dark:text-[#a0b0a0] p-3 hover:text-[#006e2a] dark:hover:text-[#3ce36a] transition-colors"
          >
            <span className="material-symbols-outlined">settings</span>
          </button>
        </aside>
      </div>

      {/* Footer */}
      <footer className="relative w-full py-20 px-5 md:px-10 bg-[url('https://images.unsplash.com/photo-1595113316349-9fa4eb24f884?q=80&w=2072&auto=format&fit=crop')] bg-cover transition-colors duration-300">
        {/* Background tint overlay to guarantee readability on all modes/viewports */}
        <div className="absolute inset-0 bg-[#dce5d7]/90 dark:bg-[#131b13]/95 backdrop-blur-[2px] z-0" />
        
        <div className="relative z-10 w-full flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
          <div className="space-y-6 max-w-md">
            <div className="font-outfit text-3xl font-bold text-[#006e2a] dark:text-[#3ce36a]">AgriLink</div>
            <p className="font-sans text-sm text-[#151e15] dark:text-[#eaf4e5] opacity-80 leading-relaxed">
              Precision for the soil, stewardship for the soul. The definitive OS for the modern agrarian enterprise.
            </p>
            <div className="flex flex-wrap gap-4 md:gap-6">
              <a className="text-[#3c4a3c] dark:text-[#a0b0a0] hover:text-[#006e2a] dark:hover:text-[#3ce36a] transition-colors text-sm" href="#">Sustainability</a>
              <a className="text-[#3c4a3c] dark:text-[#a0b0a0] hover:text-[#006e2a] dark:hover:text-[#3ce36a] transition-colors text-sm" href="#">Ethics</a>
              <a className="text-[#3c4a3c] dark:text-[#a0b0a0] hover:text-[#006e2a] dark:hover:text-[#3ce36a] transition-colors text-sm" href="#">Partners</a>
              <a className="text-[#3c4a3c] dark:text-[#a0b0a0] hover:text-[#006e2a] dark:hover:text-[#3ce36a] transition-colors text-sm" href="#">Support</a>
            </div>
          </div>
          <div className="w-full md:w-auto text-left md:text-right opacity-80 hover:opacity-100 transition-opacity">
            <p className="font-sans text-xs text-[#151e15] dark:text-[#eaf4e5]">© 2024 AgriLink. Stewardship through precision.</p>
          </div>
        </div>
      </footer>

      {/* Auth Modal Overlay */}
      {isAuthOpen && (
        <AuthPage 
          isModal={true} 
          onClose={() => setIsAuthOpen(false)} 
        />
      )}
    </div>
  );
}
