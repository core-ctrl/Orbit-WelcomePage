"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Wordmark from "@/components/Wordmark";
import Glyph from "@/components/Glyph";
import { PRODUCTS } from "@content/products";
import HomeJourney from "@/components/HomeJourney";
import worldCountryPolygons from "@/data/world-country-polygons.json";

const products = PRODUCTS;

type GeoPoint = { lat: number; lon: number; land: boolean; india: boolean };
type CountryPolygon = { india: boolean; bounds: [number, number, number, number]; rings: number[][][] };
const COUNTRY_POLYGONS = worldCountryPolygons as CountryPolygon[];
function pointInPolygon(lon: number, lat: number, polygon: number[][]) {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i];
    const [xj, yj] = polygon[j];
    const crosses = (yi > lat) !== (yj > lat) && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi;
    if (crosses) inside = !inside;
  }
  return inside;
}

const GLOBE_DOTS: GeoPoint[] = [];
for (let lat = -84; lat <= 84; lat += 1.5) {
  for (let lon = -180; lon < 180; lon += 1.5) {
    let land = false;
    let india = false;
    for (const country of COUNTRY_POLYGONS) {
      const [minLon, minLat, maxLon, maxLat] = country.bounds;
      if (lon < minLon || lon > maxLon || lat < minLat || lat > maxLat) continue;
      const [outer, ...holes] = country.rings;
      if (!pointInPolygon(lon, lat, outer) || holes.some((hole) => pointInPolygon(lon, lat, hole))) continue;
      land = true;
      india = country.india;
      break;
    }
    GLOBE_DOTS.push({
      lat,
      lon,
      india,
      land,
    });
  }
}

function drawDottedGlobe(canvas: HTMLCanvasElement, rotationDegrees: number, tiltDegrees = 0) {
  const bounds = canvas.getBoundingClientRect();
  const width = bounds.width;
  if (width < 1) return;
  const ratio = Math.min(window.devicePixelRatio || 1, width < 600 ? 2 : 3);
  const pixelSize = Math.round(width * ratio);
  if (canvas.width !== pixelSize || canvas.height !== pixelSize) {
    canvas.width = pixelSize;
    canvas.height = pixelSize;
  }
  const context = canvas.getContext("2d");
  if (!context) return;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  context.clearRect(0, 0, width, width);
  const center = width / 2;
  const radius = width * 0.442;
  const gradient = context.createRadialGradient(center - radius * 0.34, center - radius * 0.38, radius * 0.02, center, center, radius);
  gradient.addColorStop(0, "#414141");
  gradient.addColorStop(0.58, "#292929");
  gradient.addColorStop(1, "#111111");
  context.beginPath();
  context.arc(center, center, radius, 0, Math.PI * 2);
  context.fillStyle = gradient;
  context.fill();
  context.save();
  context.beginPath();
  context.arc(center, center, radius, 0, Math.PI * 2);
  context.clip();
  const turn = (rotationDegrees - 32) * Math.PI / 180;
  const tilt = tiltDegrees * Math.PI / 180;
  const project = (lon: number, lat: number) => {
    const latitude = lat * Math.PI / 180;
    const longitude = lon * Math.PI / 180 + turn;
    const cosLatitude = Math.cos(latitude);
    const vertical = Math.sin(latitude) * Math.cos(tilt) - cosLatitude * Math.cos(longitude) * Math.sin(tilt);
    const depth = Math.sin(latitude) * Math.sin(tilt) + cosLatitude * Math.cos(longitude) * Math.cos(tilt);
    return { x: center + radius * cosLatitude * Math.sin(longitude), y: center - radius * vertical, depth };
  };
  for (const dot of GLOBE_DOTS) {
    const point = project(dot.lon, dot.lat);
    if (point.depth <= 0.015) continue;
    const light = Math.pow(point.depth, 0.52);
    context.globalAlpha = dot.land ? 0.38 + light * 0.58 : 0.035 + light * 0.12;
    context.fillStyle = dot.india ? "#F04438" : "#EDEFEA";
    context.beginPath();
    context.arc(point.x, point.y, dot.india ? 1.3 + light * 0.32 : dot.land ? 1.05 + light * 0.28 : 0.62, 0, Math.PI * 2);
    context.fill();
  }
  const strokeGeoPath = (points: number[][], color: string, lineWidth: number, closed = false) => {
    context.beginPath();
    let drawing = false;
    const segmentCount = closed ? points.length : points.length - 1;
    for (let index = 0; index < segmentCount; index++) {
      const start = points[index];
      const end = points[(index + 1) % points.length];
      const steps = Math.max(1, Math.ceil(Math.max(Math.abs(end[0] - start[0]), Math.abs(end[1] - start[1])) / 3));
      for (let step = 0; step <= steps; step++) {
        const t = step / steps;
        const point = project(start[0] + (end[0] - start[0]) * t, start[1] + (end[1] - start[1]) * t);
        if (point.depth > 0.035) {
          if (!drawing) context.moveTo(point.x, point.y);
          else context.lineTo(point.x, point.y);
          drawing = true;
        } else {
          drawing = false;
        }
      }
    }
    context.strokeStyle = color;
    context.lineWidth = lineWidth;
    context.lineJoin = "round";
    context.lineCap = "round";
    context.stroke();
  };
  context.globalAlpha = 1;
  COUNTRY_POLYGONS.forEach(({ rings, india }) => {
    rings.forEach((ring) => strokeGeoPath(ring, india ? "#FF453A" : "rgba(237,239,234,.72)", india ? 1.8 : 0.9, true));
  });
  context.restore();
  context.beginPath();
  context.arc(center, center, radius, 0, Math.PI * 2);
  context.strokeStyle = "rgba(237,239,234,.15)";
  context.lineWidth = 1;
  context.stroke();
}

function Plate({ className = "", children }: { className?: string; children?: React.ReactNode }) {
  return <div className={`cyan-plate ${className}`} aria-label="Cyanotype technical illustration">{children}</div>;
}

function Intro() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (sessionStorage.getItem("orbit-intro-seen")) return;
    setVisible(true);
    const done = window.setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem("orbit-intro-seen", "1");
    }, 1500);
    return () => window.clearTimeout(done);
  }, []);
  if (!visible) return null;
  return <div className="intro-screen" aria-label="Orbit introduction"><button onClick={() => { setVisible(false); sessionStorage.setItem("orbit-intro-seen", "1"); }}>Skip intro</button><Wordmark className="intro-wordmark" /></div>;
}

function ProductVisual({ slug }: { slug: string }) {
  const [approved, setApproved] = useState(false);
  const [deployed, setDeployed] = useState(false);
  const [rushesLogoFailed, setRushesLogoFailed] = useState(false);
  if (slug === "rushes") return <div className="rushes-ticket-art" aria-label="Rushes logo on the ticket card">{rushesLogoFailed ? <strong className="rushes-logo-fallback">RUSHES</strong> : <img className="rushes-logo" src="https://rushes.theorbit.in/logo.png" alt="Rushes" onError={() => setRushesLogoFailed(true)} />}<span>THE SHOW IS YOURS</span></div>;
  if (slug === "observability") return <Plate className="product-plate"><div className="inspect-stack"><span>APP + SDK</span><b>↓</b><span>ERRORS + HOST METRICS</span><b>↓</b><span>GUARDIAN · ROOT CAUSE</span><b>↓</b><span>REVIEW A FIX</span></div></Plate>;
  if (slug === "mailroom") return <div className="letter-visual"><div className="letter-top">SAMPLE · INBOX</div><p>We&apos;re seeing an issue after the latest change…</p><div className="letter-rule"/><p className="serif-note">A draft grounded in your docs, with citations for review.</p><button className={`approval-mark ${approved ? "approved" : ""}`} onClick={() => setApproved(!approved)}>{approved ? "APPROVED · SAMPLE" : "Approve sample draft"}</button><small className="sample-disclaimer">Demonstration only · nothing is sent</small></div>;
  return <Plate className="product-plate"><div className="cloud-visual"><div className={`server-rack ${deployed ? "deployed" : ""}`}><i/><i/><i/></div><div className="tunnel-line"><span>GitHub</span><b>→</b><span>your machine</span><b>→</b><span>your domain</span></div><small>{deployed ? "SAMPLE DEPLOYMENT COMPLETE" : "SAMPLE WORKFLOW"}</small><button className="sample-button deploy-button" onClick={() => setDeployed(!deployed)}>{deployed ? "Reset sample" : "Run sample deploy"}</button></div></Plate>;
}

function ProductDeck() {
  const [expanded, setExpanded] = useState<string | null>(null);
  useEffect(() => {
    const sync = () => setExpanded(location.hash.startsWith("#products/") ? location.hash.split("/")[1] : null);
    sync(); window.addEventListener("hashchange", sync); return () => window.removeEventListener("hashchange", sync);
  }, []);
  const open = (slug: string) => { setExpanded(slug); history.replaceState(null, "", "#products/" + slug); };
  const close = () => { setExpanded(null); history.replaceState(null, "", "#products"); };
  useEffect(() => { const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" && expanded) close(); }; window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey); }, [expanded]);
  const selected = products.find((p) => p.slug === expanded);
  return <>
    <div className="product-deck">{products.map((product) => <article className={`product-card product-${product.slug}`} key={product.slug} tabIndex={0} aria-label={`${product.name} product card. Open details.`} onClick={(event) => { if ((event.target as HTMLElement).closest("button, a")) return; open(product.slug); }} onKeyDown={(event) => { if (event.target !== event.currentTarget) return; if (event.key === "Enter" || event.key === " ") { event.preventDefault(); open(product.slug); } }}>
      <div className="product-card-copy"><div className="status-line"><span className={product.status === "Live" ? "status-dot live" : "status-dot"}/>{product.status}</div><h3>{product.name}</h3><p>{product.oneLiner}</p><button className="text-action" onClick={() => open(product.slug)}>Explore {product.name}<Glyph name="arrow-right" className="h-4 w-4"/></button></div>
      <ProductVisual slug={product.slug}/>
    </article>)}</div>
    <button className="ghost-slot" onClick={(e) => e.currentTarget.blur()} aria-label="Future product slot"><span>Next</span><span>There is room for what comes next.</span><span aria-hidden="true">＋</span></button>
    {selected && <div className="product-overlay" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}><section className="product-dialog" role="dialog" aria-modal="true" aria-labelledby="product-dialog-title"><button className="close-button" onClick={close} aria-label="Close product details">×</button><p className="eyebrow">{selected.status}</p><h2 id="product-dialog-title">{selected.name}</h2><p className="dialog-lead">{selected.slug === "rushes" ? "A movie social platform. Visit Rushes to see what is available today." : selected.description}</p><ProductVisual slug={selected.slug}/>{selected.honestNote && <p className="honest-note">{selected.honestNote}</p>}{selected.slug !== "rushes" && <><h3>How it works</h3><ol className="steps">{selected.howItWorks.map((step) => <li key={step.step}><b>{step.label}</b><span>{step.detail}</span></li>)}</ol><ul className="capability-list">{selected.capabilities.map((item) => <li key={item}>{item}</li>)}</ul></>}{selected.url ? <a className="button-dark" href={selected.url} target="_blank" rel="noopener noreferrer">Open Rushes <Glyph name="arrow-up-right" className="h-4 w-4"/></a> : <span className="coming-soon">Coming soon</span>}</section></div>}
  </>;
}

function EnvironmentSymbol({ kind }: { kind: "vps" | "server" | "home" }) {
  if (kind === "home") return <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 14 16 4l13 10v14H3z"/><rect x="9" y="17" width="14" height="8"/><path d="M12 20h2m3 0h3"/></svg>;
  if (kind === "vps") return <svg viewBox="0 0 32 32" aria-hidden="true"><rect x="5" y="4" width="22" height="7"/><rect x="5" y="13" width="22" height="7"/><rect x="5" y="22" width="22" height="7"/><path d="M9 7h2m-2 9h2m-2 9h2M16 7h7m-7 9h7m-7 9h7"/></svg>;
  return <svg viewBox="0 0 32 32" aria-hidden="true"><rect x="4" y="5" width="24" height="22"/><path d="M9 10h14v4H9zm0 8h14v4H9zM6.5 12h.5m-.5 8h.5"/></svg>;
}

function WhereItRuns() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const userSpin = useRef(0);
  const userTilt = useRef(0);
  const pointerDrag = useRef<{ id: number; x: number; y: number } | null>(null);
  const reduced = useReducedMotion() === true;
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const environmentRotation = useTransform(scrollYProgress, [0, 1], [-28, 332]);
  const environmentCounterRotation = useTransform(scrollYProgress, [0, 1], [28, -332]);
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;
    let frame = 0;
    let lastPaint = 0;
    let rotation = 0;
    let isVisible = false;
    const paintCurrent = () => {
      rotation = (reduced ? 0 : (performance.now() / 60000 * 360) % 360) + userSpin.current;
      drawDottedGlobe(canvas, rotation, userTilt.current);
    };
    const paint = () => {
      if (reduced) {
        paintCurrent();
        return;
      }
      const tick = (time: number) => {
        if (!isVisible) { frame = 0; return; }
        if (time - lastPaint >= 33) {
          rotation = (time / 60000 * 360) % 360 + userSpin.current;
          drawDottedGlobe(canvas, rotation, userTilt.current);
          lastPaint = time;
        }
        frame = window.requestAnimationFrame(tick);
      };
      if (!frame && isVisible) frame = window.requestAnimationFrame(tick);
    };
    paintCurrent();
    const visibility = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible) paint();
      else if (frame) { window.cancelAnimationFrame(frame); frame = 0; }
    }, { threshold: 0.01 });
    const resize = new ResizeObserver(paintCurrent);
    visibility.observe(section);
    resize.observe(canvas);
    return () => {
      visibility.disconnect();
      resize.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [reduced]);
  const handleGlobePointerDown = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if ((event.pointerType === "mouse" && event.button !== 0) || pointerDrag.current) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    pointerDrag.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
  };
  const handleGlobePointerMove = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const drag = pointerDrag.current;
    if (!drag || drag.id !== event.pointerId) return;
    userSpin.current += (event.clientX - drag.x) * 0.42;
    userTilt.current = Math.max(-55, Math.min(55, userTilt.current + (event.clientY - drag.y) * 0.24));
    drag.x = event.clientX;
    drag.y = event.clientY;
    const canvas = canvasRef.current;
    if (canvas) {
      const automaticTurn = reduced ? 0 : (performance.now() / 60000 * 360) % 360;
      drawDottedGlobe(canvas, automaticTurn + userSpin.current, userTilt.current);
    }
  };
  const handleGlobePointerUp = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (pointerDrag.current?.id === event.pointerId) pointerDrag.current = null;
  };
  const vpsOpacity = useTransform(scrollYProgress, [0.04, 0.2], [0, 1]);
  const vpsY = useTransform(scrollYProgress, [0.04, 0.2], [22, 0]);
  const serverOpacity = useTransform(scrollYProgress, [0.16, 0.34], [0, 1]);
  const serverY = useTransform(scrollYProgress, [0.16, 0.34], [22, 0]);
  const homeOpacity = useTransform(scrollYProgress, [0.28, 0.46], [0, 1]);
  const homeY = useTransform(scrollYProgress, [0.28, 0.46], [22, 0]);
  return <section ref={sectionRef} className="content-section map-section" aria-labelledby="where-it-runs-title">
    <div className="section-heading"><p className="eyebrow">YOUR ENVIRONMENTS</p><h2 id="where-it-runs-title">Where it runs</h2><p>Orbit Cloud is designed around hardware you choose to operate.</p></div>
    <div className="world-plate globe-stage">
      <canvas ref={canvasRef} className="globe-canvas" role="img" aria-label="Interactive three-dimensional dotted globe. Drag with a mouse or touch to spin and tilt the Earth." onPointerDown={handleGlobePointerDown} onPointerMove={handleGlobePointerMove} onPointerUp={handleGlobePointerUp} onPointerCancel={handleGlobePointerUp} />
      <motion.div className="globe-environments" aria-label="Example operating environments" style={{ rotate: reduced ? 0 : environmentRotation }}>
        <motion.div className="globe-environment globe-vps" style={{ opacity: reduced ? 1 : vpsOpacity, y: reduced ? 0 : vpsY, rotate: reduced ? 0 : environmentCounterRotation }}><EnvironmentSymbol kind="vps"/><span>VPS</span></motion.div>
        <motion.div className="globe-environment globe-server" style={{ opacity: reduced ? 1 : serverOpacity, y: reduced ? 0 : serverY, rotate: reduced ? 0 : environmentCounterRotation }}><EnvironmentSymbol kind="server"/><span>SERVER</span></motion.div>
        <motion.div className="globe-environment globe-home" style={{ opacity: reduced ? 1 : homeOpacity, y: reduced ? 0 : homeY, rotate: reduced ? 0 : environmentCounterRotation }}><EnvironmentSymbol kind="home"/><span>HOME SERVER</span></motion.div>
      </motion.div>
    </div>
  </section>;
}

export default function HomeExperience() {
  return <>
    <Intro />
    <HomeJourney />
    <section className="content-section paper-section products-section" id="products"><div className="section-heading"><p className="eyebrow">FOUR PRODUCTS · FOUR DISTINCT JOBS</p><h2>Our products</h2><p>Each product stands on its own. Explore what is live today and what is in development.</p></div><ProductDeck/></section>
    <WhereItRuns />
    <section className="cta-band"><p>Build with context.<br/><span>Keep control.</span></p><a href="mailto:admin@theorbit.in" className="button-dark">Talk to Orbit <Glyph name="arrow-right" className="h-4 w-4"/></a></section>
  </>;
}
