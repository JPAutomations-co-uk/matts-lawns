"use client";

import { motion, useInView, AnimatePresence, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { useRef, useState, useEffect, type MouseEvent as ReactMouseEvent } from "react";
import Image from "next/image";
import {
  ArrowRight, Shield, Leaf, Star,
  Zap, ChevronDown, Check,
  Phone, Scissors, Sprout, Tractor, Clock, MapPin, Play,
} from "lucide-react";

const ease = [0.16, 1, 0.3, 1] as const;

const px = (id: number, w = 800) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

const IMAGES = {
  heroMain:   px(14716523),        // Cottage with immaculate lawn + flower borders
  heroFloat:  px(6728933, 600),    // Person mowing in golden sunlight
  service:    px(6728919),         // Low-angle mowing, sunlit
  lifestyle1: px(7813043, 600),    // Person trimming tall hedge
  lifestyle2: px(4162011, 600),    // Red lawnmower on green grass
  lifestyle3: px(9229821, 600),    // Black ride-on tractor mower
  howto1:     px(1423601, 400),    // Dewy grass close-up
  howto2:     px(6728933, 400),    // Mowing action
  howto3:     px(14716523, 400),   // Beautiful house + lawn result
  included:   px(1423601),         // Dewy grass close-up
  cta:        px(1770809, 1200),   // Tree-lined green path
};

const BADGE_CLAIMS = ["Lawn Mowing", "Hedge Trimming", "Turf Laying", "Ride-On Mowing"];
const TRUST_ITEMS  = ["Fully Insured", "500+ Reviews", "Rated 4.9/5", "West Midlands"];

const SERVICE_STAGES = [
  { period: "Enquiry",     desc: "Call, text or message — we respond fast" },
  { period: "Quote",       desc: "Free no-obligation quote within 24 hours" },
  { period: "Schedule",    desc: "We agree a convenient date and time" },
  { period: "Arrive",      desc: "Team arrives promptly, fully equipped" },
  { period: "Cut & Clear", desc: "Grass cut, edges trimmed, clippings removed" },
  { period: "Enjoy",       desc: "Your garden looking its best — guaranteed" },
];

const PAIN_POINTS = [
  { icon: Clock,   title: "No Time to Cut",             desc: "Between work, family and everything else, the garden always gets pushed to the bottom of the list. Until it's embarrassing." },
  { icon: Zap,     title: "Overgrown & Out of Control", desc: "An overgrown lawn gets harder to fix the longer you leave it. What takes us an hour becomes a full weekend for you." },
  { icon: Sprout,  title: "Patchy, Damaged Grass",      desc: "Wrong blade height, wrong timing, wrong technique — and you're left with brown stripes that take months to recover from." },
  { icon: Shield,  title: "Unreliable Gardeners",       desc: "Contractors who don't show up, don't tidy up, or cut corners. You deserve someone you can actually count on." },
];

const SERVICES = [
  { icon: Leaf,     name: "Lawn Mowing",    badge: "Most popular", detail: "Regular cuts with a clean striped finish. Edges trimmed, clippings removed. Your lawn the way it should look." },
  { icon: Scissors, name: "Hedge Trimming", badge: "Tidy & shaped", detail: "Hedges shaped and tidied with all cuttings cleared from site — no mess left behind." },
  { icon: Sprout,   name: "Turf Laying",    badge: "Full install",  detail: "Daily cut, weed-treated or cultivated turf, professionally laid. Old turf removed if needed." },
  { icon: Tractor,  name: "Ride-On Mowing", badge: "Large areas",   detail: "Tractor-mounted equipment for large gardens, sports fields and parks. No job too big." },
];

const TESTIMONIALS = [
  { quote: "Brilliant service — the lawn looks incredible every time. Matt's team are reliable, professional and always leave the place spotless.", name: "Sarah M.", location: "Sutton Coldfield", stars: 5 },
  { quote: "Been using them for two years now. Not a single missed visit. Garden went from an embarrassing mess to the best-looking one on the street.", name: "Dave R.", location: "Lichfield", stars: 5 },
  { quote: "Had new turf laid after a building project destroyed the garden. Immaculate job from start to finish — couldn't be happier with the result.", name: "Karen T.", location: "Walsall", stars: 5 },
];

const FAQS = [
  { q: "Which areas do you cover?", a: "We cover Sutton Coldfield, North Birmingham, Walsall, West Bromwich, Lichfield, Tamworth and surrounding areas. If you're unsure, call 07999 292817 and we'll confirm." },
  { q: "Do I need to be home for the cut?", a: "No — as long as there's gate access, we carry out the work while you're out and send you a photo when done." },
  { q: "How often should my lawn be cut?", a: "During growing season (April–September) every 1–2 weeks keeps things looking sharp. Through autumn and winter, monthly maintenance usually does the job." },
  { q: "Do you remove the grass clippings?", a: "Yes — all clippings, trimmings and cuttings are taken away as standard. We leave the place tidier than we found it, every time." },
  { q: "Are you insured?", a: "Yes, fully insured. We're a well-established, vetted and approved business with over 500 top-rated reviews across Google, Facebook and Yell." },
];

/* ─── PARTICLE FIELD ─── */
function ParticleField() {
  const particles = Array.from({ length: 35 }, (_, i) => ({
    id: i, x: Math.random() * 100, y: Math.random() * 100,
    size: 1 + Math.random() * 1.5, duration: 6 + Math.random() * 8, delay: Math.random() * 6,
  }));
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((p) => (
        <motion.div key={p.id} className="absolute rounded-full bg-green-400"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size }}
          animate={{ opacity: [0, 0.25, 0], y: [0, -60, -120], scale: [0, 1, 0] }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}

/* ─── FLOATING ORBS ─── */
function FloatingOrbs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <motion.div animate={{ y: [0, -40, 0], x: [0, 20, 0] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-20 -left-20 w-[500px] h-[500px] bg-green-500 rounded-full opacity-[0.04] blur-[120px] will-change-transform" />
      <motion.div animate={{ y: [0, 30, 0], x: [0, -25, 0] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-1/3 -right-32 w-[550px] h-[550px] bg-emerald-400 rounded-full opacity-[0.04] blur-[140px] will-change-transform" />
      <motion.div animate={{ y: [0, -25, 0], x: [0, 30, 0] }} transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-10 left-1/4 w-96 h-96 bg-green-700 rounded-full opacity-[0.03] blur-[100px] will-change-transform" />
    </div>
  );
}

/* ─── PULSING BADGE ─── */
function PulsingBadge() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((p) => (p + 1) % BADGE_CLAIMS.length), 2200);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-3 py-1 mb-6">
      <div className="relative">
        <div className="w-1.5 h-1.5 rounded-full bg-[var(--green)]" />
        <div className="absolute inset-0 w-1.5 h-1.5 rounded-full bg-[var(--green)] animate-ping" />
      </div>
      <AnimatePresence mode="wait">
        <motion.span key={idx} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }} className="text-[11px] font-medium text-[var(--green)] tracking-wide font-mono">
          {BADGE_CLAIMS[idx]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

/* ─── 3D TILT CARD ─── */
function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0); const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), { stiffness: 200, damping: 20 });
  function handleMouse(e: ReactMouseEvent<HTMLDivElement>) {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  }
  function handleLeave() { x.set(0); y.set(0); }
  return (
    <motion.div ref={ref} onMouseMove={handleMouse} onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }} className={className}>
      {children}
    </motion.div>
  );
}

/* ─── HERO IMAGE COLLAGE ─── */
function HeroCollage() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [30, -30]);

  return (
    <div ref={ref} className="relative h-[520px] sm:h-[600px]">
      {/* Ambient glow */}
      <motion.div animate={{ scale: [1, 1.06, 1], opacity: [0.15, 0.35, 0.15] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 rounded-2xl bg-gradient-to-br from-green-400/25 via-transparent to-emerald-600/20 blur-2xl pointer-events-none" />

      {/* ── Main image ── */}
      <TiltCard className="perspective-1000 absolute inset-0">
        <motion.div style={{ y }} className="relative h-full rounded-2xl overflow-hidden border border-white/[0.08] shadow-2xl shadow-black/40">
          {/* Shine sweep */}
          <motion.div className="absolute inset-0 z-20 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent -skew-x-12 pointer-events-none"
            animate={{ x: ["-150%", "250%"] }} transition={{ duration: 3, repeat: Infinity, repeatDelay: 7, ease: "easeInOut" }} />
          <div className="absolute inset-0 z-10 pointer-events-none"
            style={{ background: "radial-gradient(circle at 60% 30%, rgba(74,222,128,0.07) 0%, transparent 60%)" }} />
          <Image src={IMAGES.heroMain} alt="Immaculate garden maintained by Matt's Lawn Mowing"
            fill className="object-cover" priority sizes="(max-width: 768px) 100vw, 50vw" />
          {/* Bottom fade */}
          <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-black/70 via-black/20 to-transparent z-20" />
          {/* Rating badge — bottom right */}
          <motion.div initial={{ opacity: 0, scale: 0.8, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 1.3, type: "spring", stiffness: 200 }}
            className="absolute bottom-5 right-5 z-30 bg-black/50 backdrop-blur-md border border-white/20 rounded-xl px-4 py-2.5">
            <div className="flex items-center gap-1 mb-0.5">
              {[1,2,3,4,5].map(n => <Star key={n} className="w-3 h-3 fill-green-400 text-green-400" />)}
            </div>
            <span className="text-xs font-bold text-white">4.9 / 5 &middot; 500+ reviews</span>
          </motion.div>
        </motion.div>
      </TiltCard>

      {/* ── Floating action image — bottom left ── */}
      <motion.div initial={{ opacity: 0, x: -20, y: 20 }} animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ delay: 0.9, duration: 0.7, ease }}
        className="absolute -bottom-5 -left-5 w-44 sm:w-52 z-30 rounded-xl overflow-hidden border border-white/20 shadow-2xl shadow-black/50">
        <Image src={IMAGES.heroFloat} alt="Lawn mowing in action"
          width={300} height={300} className="w-full aspect-square object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        <div className="absolute bottom-2.5 left-3 flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          <span className="text-[10px] font-semibold text-white tracking-wide">In Service</span>
        </div>
      </motion.div>

      {/* ── Floating chip — top left ── */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: [0, -5, 0] }}
        transition={{ delay: 1.0, duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-3 left-6 z-30 bg-green-500/20 backdrop-blur-md border border-green-500/30 rounded-full px-3.5 py-1.5">
        <span className="text-xs font-semibold text-green-300">Fully Insured ✓</span>
      </motion.div>

      {/* ── Floating service chip — right middle ── */}
      <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.15, duration: 0.6, ease }}
        className="absolute top-[42%] -right-4 z-30 bg-[var(--bg-card)] border border-white/[0.1] rounded-xl px-3 py-2.5 shadow-xl shadow-black/40">
        <div className="flex items-center gap-2 mb-1">
          <Scissors className="w-3.5 h-3.5 text-[var(--green)]" />
          <span className="text-[11px] font-semibold text-white">Hedge Trimming</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-1 h-1 rounded-full bg-green-400" />
          <span className="text-[9px] text-[var(--text-secondary)]">Available now</span>
        </div>
      </motion.div>
    </div>
  );
}

/* ─── SERVICE STRIP (replaces grass wave) ─── */
function ServiceStrip() {
  const services = [
    { icon: Leaf,     label: "Lawn Mowing" },
    { icon: Scissors, label: "Hedge Trimming" },
    { icon: Sprout,   label: "Turf Laying" },
    { icon: Tractor,  label: "Ride-On Mowing" },
  ];
  return (
    <div className="relative z-10 max-w-3xl mx-auto px-6 py-2">
      <div className="flex items-center justify-center gap-2 sm:gap-6">
        {services.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div key={s.label} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5, ease }} viewport={{ once: true }}
              className="flex flex-col items-center gap-1.5 group cursor-default">
              <motion.div animate={{ y: [0, -4, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
                className="w-9 h-9 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center group-hover:bg-green-500/10 group-hover:border-green-500/20 transition-colors">
                <Icon className="w-4 h-4 text-[var(--green)]" />
              </motion.div>
              <span className="text-[9px] font-medium text-[var(--text-tertiary)] tracking-wide uppercase hidden sm:block">{s.label}</span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/* ─── SERVICE JOURNEY TIMELINE ─── */
function ServiceTimeline() {
  const [activeIdx, setActiveIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setActiveIdx((p) => (p + 1) % SERVICE_STAGES.length), 2800);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="relative overflow-hidden rounded-xl border border-white/[0.06] bg-[var(--bg-card)] shadow-2xl shadow-black/30">
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/[0.06] bg-white/[0.02]">
        <div className="relative">
          <div className="w-1.5 h-1.5 rounded-full bg-[var(--green)]" />
          <div className="absolute inset-0 w-1.5 h-1.5 rounded-full bg-[var(--green)] animate-ping" />
        </div>
        <span className="text-[10px] font-mono text-[var(--text-tertiary)] tracking-wider uppercase">The Process</span>
        <span className="text-[10px] font-mono text-[var(--text-tertiary)] ml-auto">6 steps</span>
      </div>
      <div className="p-1.5 space-y-0.5">
        {SERVICE_STAGES.map((stage, i) => (
          <motion.div key={stage.period} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 + i * 0.1, duration: 0.4, ease }}
            onClick={() => setActiveIdx(i)}
            className={`flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer transition-all duration-300 ${
              activeIdx === i ? "bg-white/[0.05] border-l-2 border-l-[var(--green)]" : "border-l-2 border-l-transparent hover:bg-white/[0.02]"
            }`}>
            <div className="flex-1 min-w-0">
              <p className={`text-[12px] font-semibold transition-colors duration-300 ${activeIdx === i ? "text-[var(--green-bright)]" : "text-[var(--text-primary)]"}`}>
                {stage.period}
              </p>
              <p className="text-[11px] text-[var(--text-secondary)] mt-0.5">{stage.desc}</p>
            </div>
            {activeIdx === i && (
              <motion.div initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }}
                className="shrink-0 flex items-center gap-1 text-[8px] text-[var(--green)] bg-white/[0.06] px-1.5 py-0.5 rounded">
                <motion.div animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 1.5, repeat: Infinity }}>
                  <Play className="w-2.5 h-2.5 fill-current" />
                </motion.div>
                <span>Active</span>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
      {/* Bottom bar — animated lawn stripe */}
      <div className="px-4 py-3 border-t border-white/[0.04] overflow-hidden">
        <div className="relative h-4 flex gap-0.5 rounded overflow-hidden">
          {Array.from({ length: 24 }).map((_, i) => (
            <motion.div key={i} className="flex-1 rounded-sm bg-green-500/20"
              animate={{ opacity: [0.2, 0.7, 0.2], scaleY: [0.6, 1, 0.6] }}
              transition={{ duration: 1.2 + Math.random() * 0.8, repeat: Infinity, delay: i * 0.08, ease: "easeInOut" }} />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── SCROLL PROGRESS ─── */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  return <motion.div style={{ scaleX }} className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-green-700 via-green-400 to-green-700 z-[60] origin-left" />;
}

/* ─── MAGNETIC BUTTON ─── */
function MagneticButton({ children, className = "", onClick, href }: { children: React.ReactNode; className?: string; onClick?: () => void; href?: string }) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0); const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });
  function handleMouse(e: ReactMouseEvent<HTMLButtonElement>) {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.15);
    y.set((e.clientY - r.top - r.height / 2) * 0.15);
  }
  function handleLeave() { x.set(0); y.set(0); }
  function handleClick() { if (href) window.open(href, "_blank", "noopener,noreferrer"); onClick?.(); }
  return (
    <motion.button ref={ref} onMouseMove={handleMouse} onMouseLeave={handleLeave} onClick={handleClick}
      style={{ x: springX, y: springY }} whileTap={{ scale: 0.95 }} className={className}>
      {children}
    </motion.button>
  );
}

/* ─── LIFESTYLE GALLERY ─── */
function LifestyleGallery() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const images = [
    { src: IMAGES.lifestyle1, label: "Hedge Trimming", delay: 0 },
    { src: IMAGES.lifestyle2, label: "Lawn Mowing",    delay: 0.15 },
    { src: IMAGES.lifestyle3, label: "Ride-On Mowing", delay: 0.3 },
  ];
  return (
    <div ref={ref} className="grid grid-cols-3 gap-3 sm:gap-5">
      {images.map((img) => (
        <motion.div key={img.label} initial={{ opacity: 0, y: 60, scale: 0.9 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ delay: img.delay, duration: 0.7, ease }} className="group relative">
          <TiltCard className="perspective-1000">
            <div className="relative rounded-xl overflow-hidden border border-white/[0.06]">
              <motion.div className="absolute inset-0 z-10 bg-gradient-to-r from-transparent via-white/[0.05] to-transparent -skew-x-12 pointer-events-none"
                initial={{ x: "-150%" }} whileHover={{ x: "250%" }} transition={{ duration: 0.8 }} />
              <Image src={img.src} alt={img.label} width={400} height={500}
                className="w-full aspect-[3/4] object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent z-10" />
              <motion.div initial={{ opacity: 0, y: 10 }} animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: img.delay + 0.4 }} className="absolute bottom-3 left-3 z-20">
                <span className="text-[10px] font-mono text-green-400 tracking-wider uppercase">{img.label}</span>
              </motion.div>
            </div>
          </TiltCard>
        </motion.div>
      ))}
    </div>
  );
}

/* ─── ANIMATED COUNTER ─── */
function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const inc = target / 60;
    const timer = setInterval(() => {
      start += inc;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);
  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

/* ═══════════════════════════════════════════
   MAIN PAGE
═══════════════════════════════════════════ */
export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] overflow-hidden relative">
      <FloatingOrbs />
      <ParticleField />
      <ScrollProgress />

      {/* Scan line */}
      <motion.div className="fixed top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-400/20 to-transparent z-50 pointer-events-none"
        animate={{ y: ["-1px", "100vh"] }} transition={{ duration: 6, repeat: Infinity, repeatDelay: 12, ease: "linear" }} />

      {/* ─── NAV ─── */}
      <motion.nav initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}
        className="relative z-10 flex items-center justify-between max-w-6xl mx-auto px-6 py-5">
        <motion.div className="flex items-center gap-2.5" whileHover={{ scale: 1.03 }} transition={{ type: "spring", stiffness: 300 }}>
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-400 to-green-700 flex items-center justify-center shadow-lg shadow-green-500/20">
            <Leaf className="w-4 h-4 text-green-950" />
          </div>
          <div>
            <span className="text-base font-bold text-[var(--text-primary)] font-display leading-none block">Matt&apos;s Lawns</span>
            <span className="text-[9px] text-[var(--text-tertiary)] tracking-wider">Sutton Coldfield &amp; West Midlands</span>
          </div>
        </motion.div>
        <div className="flex items-center gap-4">
          <a href="tel:07999292817" className="hidden sm:flex items-center gap-1.5 text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
            <Phone className="w-3 h-3" /><span className="font-medium">07999 292817</span>
          </a>
          <MagneticButton href="tel:07999292817"
            className="text-sm font-semibold bg-gradient-to-r from-green-400 to-green-600 text-green-950 px-4 py-2 rounded-lg hover:from-green-300 hover:to-green-500 transition-all shadow-lg shadow-green-500/15">
            Free Quote
          </MagneticButton>
        </div>
      </motion.nav>

      {/* ─── HERO ─── */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pt-6 sm:pt-10 pb-16">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Left — copy */}
          <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, ease }}>
            <PulsingBadge />
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-[var(--text-primary)] leading-[1.08] tracking-tight">
              <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }} className="block">
                Your garden,
              </motion.span>
              <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.6 }}
                className="block bg-gradient-to-r from-green-300 via-emerald-400 to-green-500 bg-clip-text text-transparent">
                looking its best.
              </motion.span>
            </h1>

            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.6 }}
              className="mt-5 text-[1.05rem] text-[var(--text-secondary)] max-w-md leading-relaxed">
              Professional lawn mowing, hedge trimming and turfing across Sutton Coldfield and the West Midlands.
              Reliable. Insured. Rated <span className="text-green-400 font-semibold">4.9/5</span> from 500+ customers.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75, duration: 0.5 }}
              className="mt-8 flex items-center gap-3 flex-wrap">
              <MagneticButton href="tel:07999292817"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-green-400 to-green-600 text-green-950 px-6 py-3.5 rounded-xl text-sm font-bold hover:from-green-300 hover:to-green-500 transition-all shadow-lg shadow-green-500/20">
                <Phone className="w-4 h-4" />
                Call 07999 292817
                <motion.span animate={{ x: [0, 4, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}>
                  <ArrowRight className="w-4 h-4" />
                </motion.span>
              </MagneticButton>
              <a href="mailto:matts_lawns@hotmail.com"
                className="text-sm text-[var(--text-tertiary)] hover:text-[var(--text-secondary)] transition-colors">
                or email us →
              </a>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.95, duration: 0.6 }}
              className="mt-7 flex items-center gap-2 flex-wrap">
              {TRUST_ITEMS.map((item, i) => (
                <motion.div key={item} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1 + i * 0.08, duration: 0.4, type: "spring", stiffness: 200 }}
                  whileHover={{ scale: 1.05, borderColor: "rgba(74,222,128,0.3)" }}
                  className="flex items-center gap-1.5 bg-white/[0.04] border border-white/[0.08] rounded-md px-2.5 py-1.5 cursor-default">
                  <div className="w-1.5 h-1.5 rounded-full bg-[var(--green)]" />
                  <span className="text-[11px] text-[var(--text-secondary)]">{item}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* Service areas row */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.6 }}
              className="mt-6 flex items-center gap-1.5 text-[11px] text-[var(--text-tertiary)]">
              <MapPin className="w-3 h-3 text-green-600 shrink-0" />
              <span>Sutton Coldfield · Walsall · Lichfield · Tamworth · West Brom · N. Birmingham</span>
            </motion.div>
          </motion.div>

          {/* Right — image collage */}
          <motion.div initial={{ opacity: 0, x: 50, scale: 0.95 }} animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ delay: 0.25, duration: 0.9, ease }} className="relative lg:pl-4">
            <HeroCollage />
          </motion.div>
        </div>
      </section>

      {/* ─── SERVICE ICON STRIP ─── */}
      <section className="relative z-10 py-8">
        <ServiceStrip />
      </section>

      {/* ─── SOCIAL PROOF TICKER ─── */}
      <section className="border-y border-white/[0.06] bg-white/[0.01] py-5 relative z-10 overflow-hidden">
        <motion.div animate={{ x: [0, -1100] }} transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="flex items-center gap-14 whitespace-nowrap">
          {[...Array(3)].map((_, rep) => (
            <div key={rep} className="flex items-center gap-14">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[1,2,3,4,5].map(n => <div key={n} className="w-6 h-6 rounded-full bg-gradient-to-br from-green-500 to-green-700 border-2 border-[var(--bg-primary)]" />)}
                </div>
                <span className="text-sm text-[var(--text-secondary)] font-medium"><AnimatedCounter target={500} suffix="+" /> happy customers</span>
              </div>
              <div className="flex items-center gap-1">
                {[1,2,3,4,5].map(n => <Star key={n} className="w-3.5 h-3.5 fill-green-400 text-green-400" />)}
                <span className="text-sm text-[var(--text-secondary)] ml-1.5">4.9 / 5 rating</span>
              </div>
              <span className="text-sm text-[var(--text-tertiary)]">Sutton Coldfield · Walsall · Lichfield · Tamworth · West Brom</span>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-green-600" />
                <span className="text-sm text-[var(--text-tertiary)]">Fully insured &amp; vetted</span>
              </div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* ─── PAIN POINTS ─── */}
      <section className="py-20 relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              Sound familiar?{" "}
              <span className="bg-gradient-to-r from-green-300 to-emerald-500 bg-clip-text text-transparent">We fix that.</span>
            </h2>
            <p className="text-[var(--text-secondary)] mt-3 max-w-sm mx-auto text-sm">The most common reasons people call us — and why they keep coming back.</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PAIN_POINTS.map((point, i) => {
              const Icon = point.icon;
              return (
                <TiltCard key={point.title} className="perspective-1000">
                  <motion.div initial={{ opacity: 0, y: 30, rotateX: 10 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{ delay: i * 0.12, duration: 0.6, ease }} viewport={{ once: true }}
                    whileHover={{ y: -4, borderColor: "rgba(74,222,128,0.2)" }}
                    className="bg-[var(--bg-card)] rounded-xl border border-white/[0.06] p-5 group transition-all h-full">
                    <motion.div whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }} transition={{ duration: 0.4 }}
                      className="w-10 h-10 rounded-xl bg-white/[0.06] flex items-center justify-center text-[var(--green)] mb-3 group-hover:bg-green-500/10 transition-colors">
                      <Icon className="w-5 h-5" />
                    </motion.div>
                    <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-1.5">{point.title}</h3>
                    <p className="text-[12px] text-[var(--text-secondary)] leading-relaxed">{point.desc}</p>
                  </motion.div>
                </TiltCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── SERVICES SHOWCASE ─── */}
      <section className="py-20 relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease }} viewport={{ once: true }}>
              <div className="relative rounded-2xl overflow-hidden border border-white/[0.06] shadow-2xl shadow-black/30">
                <motion.div className="absolute inset-0 z-20 bg-gradient-to-r from-transparent via-white/[0.05] to-transparent -skew-x-12 pointer-events-none"
                  animate={{ x: ["-150%", "250%"] }} transition={{ duration: 3, repeat: Infinity, repeatDelay: 7, ease: "easeInOut" }} />
                <Image src={IMAGES.service} alt="Lawn mowing service" width={800} height={600}
                  className="w-full aspect-[4/3] object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                {/* Bottom label */}
                <div className="absolute bottom-4 left-4 z-30">
                  <div className="bg-black/50 backdrop-blur-md border border-white/15 rounded-lg px-3 py-2">
                    <span className="text-xs font-semibold text-white">Professional lawn care · West Midlands</span>
                  </div>
                </div>
              </div>
            </motion.div>

            <div>
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease }} viewport={{ once: true }}>
                <span className="inline-block font-mono text-[11px] text-[var(--green-dark)] tracking-wider bg-white/[0.04] px-2.5 py-1 rounded mb-3">
                  What We Do
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mb-6">
                  Every service you need,{" "}
                  <span className="bg-gradient-to-r from-green-300 via-emerald-400 to-green-500 bg-clip-text text-transparent">done properly.</span>
                </h2>
              </motion.div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SERVICES.map((svc, i) => {
                  const Icon = svc.icon;
                  return (
                    <motion.div key={svc.name} initial={{ opacity: 0, y: 20, scale: 0.95 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: 0.1 + i * 0.1, duration: 0.5, ease }}
                      viewport={{ once: true }} whileHover={{ y: -2, scale: 1.02 }}
                      className="bg-[var(--bg-card)] rounded-xl border border-white/[0.06] p-4 hover:border-green-500/20 transition-all cursor-default">
                      <div className="flex items-center gap-2 mb-2">
                        <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.6 }}
                          className="w-7 h-7 rounded-lg bg-white/[0.06] flex items-center justify-center">
                          <Icon className="w-3.5 h-3.5 text-[var(--green)]" />
                        </motion.div>
                        <span className="text-xs font-semibold text-[var(--text-primary)]">{svc.name}</span>
                      </div>
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-green-500/10 text-[var(--green)] border border-green-500/20">
                        {svc.badge}
                      </span>
                      <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed mt-2">{svc.detail}</p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── LIFESTYLE GALLERY ─── */}
      <section className="py-20 relative z-10">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }} viewport={{ once: true }} className="text-center mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              Made for{" "}
              <span className="bg-gradient-to-r from-green-300 via-emerald-400 to-green-500 bg-clip-text text-transparent">every garden.</span>
            </h2>
          </motion.div>
          <LifestyleGallery />
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section className="max-w-6xl mx-auto px-6 py-20 relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }} viewport={{ once: true }} className="text-center mb-12">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            Simple as{" "}
            <span className="bg-gradient-to-r from-green-300 via-emerald-400 to-green-500 bg-clip-text text-transparent">1, 2, 3</span>
          </h2>
        </motion.div>
        <div className="grid sm:grid-cols-3 gap-6 relative">
          <div className="hidden sm:block absolute top-[4.5rem] left-[16.66%] right-[16.66%] h-px">
            <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }}
              transition={{ duration: 1.2, delay: 0.3, ease }} viewport={{ once: true }}
              className="h-full bg-gradient-to-r from-green-500/25 via-green-400/10 to-green-500/25 origin-left" />
          </div>
          {[
            { n: "01", icon: Phone,  title: "Get a Quote",    desc: "Call 07999 292817 or send a message. Free, no-obligation quote — usually within 24 hours.", img: IMAGES.howto1 },
            { n: "02", icon: Leaf,   title: "We Schedule",    desc: "Agree a date and time that suits you. We arrive promptly, fully equipped and ready to work.", img: IMAGES.howto2 },
            { n: "03", icon: Sprout, title: "Perfect Garden", desc: "We cut, trim and clear up completely. You come outside to a garden you're proud of.", img: IMAGES.howto3 },
          ].map((step, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15, duration: 0.6, ease }} viewport={{ once: true }}
              className="relative text-center sm:text-left group">
              <div className="relative rounded-xl overflow-hidden mb-4 border border-white/[0.06]">
                <Image src={step.img} alt={step.title} width={400} height={250}
                  className="w-full aspect-video object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }}
                  transition={{ delay: 0.3 + i * 0.15, type: "spring", stiffness: 200 }} viewport={{ once: true }}
                  className="absolute top-3 left-3 w-8 h-8 rounded-full bg-green-500/25 backdrop-blur-md border border-green-400/40 flex items-center justify-center">
                  <span className="text-[11px] font-bold text-green-300 font-mono">{step.n}</span>
                </motion.div>
              </div>
              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <step.icon className="w-5 h-5 text-[var(--green)]" />
                <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">{step.title}</h3>
              </div>
              <p className="text-sm text-[var(--text-secondary)] mt-2 leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── STATS BAR ─── */}
      <section className="border-y border-white/[0.06] bg-white/[0.01] py-12 relative z-10">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 sm:grid-cols-4 gap-8">
          {[
            { value: 500, suffix: "+",  label: "5-Star Reviews" },
            { value: 4,   suffix: ".9★", label: "Average Rating" },
            { value: 7,   suffix: "",    label: "Service Areas" },
            { value: 100, suffix: "%",   label: "Clippings Removed" },
          ].map((stat, i) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5, ease }} viewport={{ once: true }} className="text-center">
              <p className="font-display text-3xl sm:text-4xl font-bold bg-gradient-to-r from-green-300 via-emerald-400 to-green-500 bg-clip-text text-transparent">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </p>
              <p className="text-xs text-[var(--text-tertiary)] mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── WHAT'S INCLUDED ─── */}
      <section className="max-w-4xl mx-auto px-6 py-20 relative z-10">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }} viewport={{ once: true }}
          className="bg-[var(--bg-card)] rounded-2xl border border-white/[0.06] shadow-2xl shadow-black/30 overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06]">
            <div className="w-2.5 h-2.5 rounded-full bg-red-400/40" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/40" />
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/40" />
            <span className="ml-3 text-[10px] text-[var(--text-tertiary)] font-mono">mattslawnmowing.co.uk/services</span>
          </div>
          <div className="grid md:grid-cols-2">
            <div className="relative overflow-hidden min-h-[220px]">
              <Image src={IMAGES.included} alt="Lush green lawn" fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[var(--bg-card)]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-card)] via-transparent to-transparent" />
            </div>
            <div className="p-6">
              <h3 className="font-display text-lg font-bold text-[var(--text-primary)] mb-4">Included as standard</h3>
              <div className="space-y-3">
                {[
                  { item: "Lawn Cut & Stripe",  detail: "Clean, even cut at the right height for the season" },
                  { item: "Edge Trimming",       detail: "Borders and pathways neatly finished every visit" },
                  { item: "Clippings Removed",   detail: "All cuttings taken away — no mess left behind" },
                  { item: "Site Left Tidy",       detail: "We leave your garden cleaner than we found it" },
                ].map((box, i) => (
                  <motion.div key={box.item} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + i * 0.1, duration: 0.5, ease }} viewport={{ once: true }}
                    whileHover={{ x: 4 }}
                    className="flex items-start gap-3 p-3 rounded-lg bg-white/[0.02] border border-white/[0.04] cursor-default">
                    <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }}
                      transition={{ delay: 0.4 + i * 0.1, type: "spring", stiffness: 300 }} viewport={{ once: true }}
                      className="mt-0.5 shrink-0">
                      <Check className="w-4 h-4 text-[var(--green)]" />
                    </motion.div>
                    <div>
                      <p className="text-sm font-semibold text-[var(--text-primary)]">{box.item}</p>
                      <p className="text-[11px] text-[var(--text-secondary)] mt-0.5">{box.detail}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ─── SERVICE TIMELINE ─── */}
      <section className="py-20 relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }} viewport={{ once: true }}>
              <span className="inline-block font-mono text-[11px] text-[var(--green-dark)] tracking-wider bg-white/[0.04] px-2.5 py-1 rounded mb-3">
                The Journey
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mb-3">
                From first call to{" "}
                <span className="bg-gradient-to-r from-green-300 via-emerald-400 to-green-500 bg-clip-text text-transparent">perfect lawn.</span>
              </h2>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-md">
                Every step is handled — so you don&apos;t have to think about it. Enquire today and have your lawn looking its best within days.
              </p>
              <div className="mt-6 flex items-center gap-3 flex-wrap">
                <a href="tel:07999292817" className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--green)] hover:text-[var(--green-bright)] transition-colors">
                  <Phone className="w-4 h-4" />07999 292817
                </a>
                <span className="text-[var(--text-tertiary)]">·</span>
                <a href="mailto:matts_lawns@hotmail.com" className="text-sm text-[var(--text-tertiary)] hover:text-[var(--text-secondary)] transition-colors">
                  matts_lawns@hotmail.com
                </a>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.7, ease }} viewport={{ once: true }}>
              <ServiceTimeline />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section className="border-y border-white/[0.06] bg-white/[0.01] py-20 relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              Real customers.{" "}
              <span className="bg-gradient-to-r from-green-300 via-emerald-400 to-green-500 bg-clip-text text-transparent">Real results.</span>
            </h2>
            <p className="text-[var(--text-secondary)] mt-2.5 text-sm">500+ reviews across Google, Facebook and Yell</p>
          </motion.div>
          <div className="grid sm:grid-cols-3 gap-4">
            {TESTIMONIALS.map((t, i) => (
              <TiltCard key={t.name} className="perspective-1000">
                <motion.div initial={{ opacity: 0, y: 30, rotateY: 10 }} whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                  transition={{ delay: i * 0.12, duration: 0.6, ease }} viewport={{ once: true }}
                  whileHover={{ y: -4 }}
                  className="bg-[var(--bg-card)] rounded-xl border border-white/[0.06] p-5 hover:border-green-500/20 transition-all h-full">
                  <div className="flex gap-0.5 mb-3">
                    {Array.from({ length: t.stars }).map((_, j) => (
                      <motion.div key={j} initial={{ opacity: 0, scale: 0, rotate: -180 }} whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ delay: 0.4 + i * 0.1 + j * 0.05, type: "spring", stiffness: 200 }} viewport={{ once: true }}>
                        <Star className="w-3.5 h-3.5 fill-green-400 text-green-400" />
                      </motion.div>
                    ))}
                  </div>
                  <p className="text-sm text-[var(--text-primary)] leading-relaxed mb-4">&ldquo;{t.quote}&rdquo;</p>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-500 to-green-700 flex items-center justify-center">
                      <span className="text-[10px] font-bold text-green-100">{t.name.charAt(0)}</span>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[var(--text-primary)]">{t.name}</p>
                      <p className="text-[10px] text-[var(--text-tertiary)]">{t.location}</p>
                    </div>
                  </div>
                </motion.div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className="max-w-3xl mx-auto px-6 py-20 relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }} viewport={{ once: true }} className="text-center mb-10">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">Common questions</h2>
        </motion.div>
        <div className="space-y-2">
          {FAQS.map((faq, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, duration: 0.4, ease }} viewport={{ once: true }}
              className="bg-[var(--bg-card)] rounded-xl border border-white/[0.06] overflow-hidden">
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex items-center justify-between p-4 text-left hover:bg-white/[0.02] transition-colors">
                <span className="text-sm font-semibold text-[var(--text-primary)] pr-4">{faq.q}</span>
                <motion.div animate={{ rotate: openFaq === i ? 180 : 0 }} transition={{ duration: 0.3, type: "spring", stiffness: 200 }}>
                  <ChevronDown className="w-4 h-4 text-[var(--text-tertiary)] shrink-0" />
                </motion.div>
              </button>
              <AnimatePresence>
                {openFaq === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease }}>
                    <div className="px-4 pb-4">
                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{faq.a}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="relative z-10 overflow-hidden">
        <div className="absolute inset-0">
          <Image src={IMAGES.cta} alt="" fill className="object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)] via-[var(--bg-primary)]/75 to-[var(--bg-primary)]/50" />
        </div>
        <div className="relative border-t border-white/[0.06] py-24">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }} viewport={{ once: true }}
            className="max-w-lg mx-auto px-6 text-center">
            <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}>
              <Leaf className="w-10 h-10 mx-auto text-[var(--green)] mb-6" />
            </motion.div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)] leading-tight">
              Your lawn deserves better.{" "}
              <span className="bg-gradient-to-r from-green-300 via-emerald-400 to-green-500 bg-clip-text text-transparent">Book today.</span>
            </h2>
            <p className="text-[var(--text-secondary)] mt-4 text-lg">
              Join 500+ West Midlands homeowners who trust Matt&apos;s Lawns.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <MagneticButton href="tel:07999292817"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-green-400 to-green-600 text-green-950 px-8 py-4 rounded-xl text-base font-bold hover:from-green-300 hover:to-green-500 transition-all shadow-xl shadow-green-500/15">
                <Phone className="w-5 h-5" />
                Call 07999 292817
                <motion.span animate={{ x: [0, 5, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}>
                  <ArrowRight className="w-5 h-5" />
                </motion.span>
              </MagneticButton>
              <a href="mailto:matts_lawns@hotmail.com" className="text-sm text-[var(--text-tertiary)] hover:text-[var(--text-secondary)] transition-colors">
                or email us →
              </a>
            </div>
            <p className="text-xs text-[var(--text-tertiary)] mt-5">Free quote &middot; Fully insured &middot; No contracts</p>
          </motion.div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="border-t border-white/[0.06] py-8 relative z-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-tertiary)]">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-gradient-to-br from-green-400 to-green-700 flex items-center justify-center">
              <Leaf className="w-2.5 h-2.5 text-green-950" />
            </div>
            <span className="font-medium text-[var(--text-secondary)]">Matt&apos;s Lawn Mowing</span>
          </div>
          <span>Sutton Coldfield · Birmingham · Walsall · Lichfield · Tamworth</span>
          <div className="flex items-center gap-4">
            <a href="tel:07999292817" className="hover:text-[var(--text-secondary)] transition-colors flex items-center gap-1">
              <Phone className="w-3 h-3" />07999 292817
            </a>
            <a href="https://facebook.com/matts.lawn.mowing.garden.service" target="_blank" rel="noopener noreferrer"
              className="hover:text-[var(--text-secondary)] transition-colors">Facebook</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
