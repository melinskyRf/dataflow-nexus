import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    quote: "Reduzimos o tempo médio de query em 60% nas primeiras duas semanas. O analisador de queries lentas sozinho já valeu toda a assinatura.",
    name: "Sarah Chen",
    role: "Lead DBA na TechScale",
  },
  {
    quote: "O DataFlow detectou um problema de replication lag às 3h da manhã que teria causado um outage em produção. O sistema de alertas é excelente.",
    name: "Marcus Rivera",
    role: "VP de Engenharia na DataPipe",
  },
  {
    quote: "Gerenciar Postgres, MongoDB e MySQL num único dashboard economizou horas toda semana. Sem mais troca de contexto entre ferramentas.",
    name: "Akira Tanaka",
    role: "Senior Developer na CloudNine",
  },
  {
    quote: "O explorador de schema é o melhor que já usei. Todo o time usa diariamente para planejar migrações e debugar relacionamentos.",
    name: "Elena Petrov",
    role: "CTO na FinBridge",
  },
];

const TestimonialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="section-padding" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          className="max-w-xl mb-10"
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
        >
          <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-2">Depoimentos</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            O que engenheiros estão dizendo.
          </h2>
        </motion.div>

        <motion.div
          className="max-w-2xl"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <div className="card-elevated p-8 md:p-10 min-h-[200px]">
            <motion.blockquote
              key={current}
              className="text-lg md:text-xl text-foreground leading-relaxed mb-6"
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

          <div className="flex items-center gap-3 mt-5">
            <button onClick={prev} className="w-8 h-8 rounded-lg border border-border bg-card flex items-center justify-center hover:bg-secondary transition-colors">
              <ChevronLeft className="w-4 h-4 text-muted-foreground" />
            </button>
            <div className="flex items-center gap-1.5">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-1.5 rounded-full transition-all ${i === current ? 'w-5 bg-primary' : 'w-1.5 bg-border'}`}
                />
              ))}
            </div>
            <button onClick={next} className="w-8 h-8 rounded-lg border border-border bg-card flex items-center justify-center hover:bg-secondary transition-colors">
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
