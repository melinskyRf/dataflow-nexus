import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    quote: "Finally a tool that gives full visibility into our database performance. We reduced query latency by 60% in the first week.",
    name: "Sarah Chen",
    role: "Lead DBA",
    company: "TechScale Inc.",
  },
  {
    quote: "The AI-powered insights caught performance issues we'd been missing for months. An absolute game-changer for our team.",
    name: "Marcus Rivera",
    role: "VP of Engineering",
    company: "DataPipe Labs",
  },
  {
    quote: "Multi-database support means we manage Postgres, MongoDB, and MySQL all from one place. Incredible productivity boost.",
    name: "Akira Tanaka",
    role: "Senior Developer",
    company: "CloudNine Systems",
  },
  {
    quote: "The visual schema explorer alone is worth the price. Our entire team uses it daily for planning and debugging.",
    name: "Elena Petrov",
    role: "CTO",
    company: "FinBridge",
  },
];

const TestimonialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-32 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-sm font-mono text-neon-cyan tracking-wider uppercase">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Loved by{" "}
            <span className="neon-gradient-text">Developers</span>
          </h2>
        </motion.div>

        <motion.div
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="glass-card p-8 md:p-12 text-center relative">
            <div className="flex justify-center gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-neon-cyan text-neon-cyan" />
              ))}
            </div>
            <motion.p
              key={current}
              className="text-lg md:text-xl mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              "{testimonials[current].quote}"
            </motion.p>
            <div>
              <div className="font-semibold">{testimonials[current].name}</div>
              <div className="text-sm text-muted-foreground">
                {testimonials[current].role} at {testimonials[current].company}
              </div>
            </div>

            <div className="flex justify-center gap-3 mt-8">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-lg bg-muted/50 flex items-center justify-center hover:bg-muted transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`w-2 h-2 rounded-full transition-all ${i === current ? 'bg-neon-blue w-6' : 'bg-muted-foreground/30'}`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                className="w-10 h-10 rounded-lg bg-muted/50 flex items-center justify-center hover:bg-muted transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
