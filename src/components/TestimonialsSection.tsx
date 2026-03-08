import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    quote: "We cut our average query time by 60% in the first two weeks. The slow query analyzer alone paid for the entire subscription.",
    name: "Sarah Chen",
    role: "Lead DBA at TechScale",
  },
  {
    quote: "DataFlow caught a replication lag issue at 3 AM that would have caused a production outage. The alerting system is excellent.",
    name: "Marcus Rivera",
    role: "VP Engineering at DataPipe",
  },
  {
    quote: "Managing Postgres, MongoDB, and MySQL from one dashboard saved our team hours every week. No more context switching between tools.",
    name: "Akira Tanaka",
    role: "Senior Developer at CloudNine",
  },
  {
    quote: "The schema explorer is the best I've ever used. Our entire team relies on it for planning migrations and debugging relationships.",
    name: "Elena Petrov",
    role: "CTO at FinBridge",
  },
];

const TestimonialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="section-padding border-t border-border bg-surface-subtle" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          className="max-w-xl mb-12"
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
        >
          <p className="text-xs font-medium text-brand uppercase tracking-wider mb-2">Testimonials</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            What engineers are saying.
          </h2>
        </motion.div>

        <motion.div
          className="max-w-2xl"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <div className="min-h-[160px]">
            <motion.blockquote
              key={current}
              className="text-xl md:text-2xl font-medium text-foreground leading-relaxed mb-6"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              "{testimonials[current].quote}"
            </motion.blockquote>
            <div>
              <div className="text-sm font-semibold text-foreground">{testimonials[current].name}</div>
              <div className="text-sm text-muted-foreground">{testimonials[current].role}</div>
            </div>
          </div>

          <div className="flex items-center gap-3 mt-8">
            <button onClick={prev} className="w-8 h-8 rounded-md border border-border flex items-center justify-center hover:bg-secondary transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-1.5">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-1.5 rounded-full transition-all ${i === current ? 'w-5 bg-foreground' : 'w-1.5 bg-border'}`}
                />
              ))}
            </div>
            <button onClick={next} className="w-8 h-8 rounded-md border border-border flex items-center justify-center hover:bg-secondary transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
