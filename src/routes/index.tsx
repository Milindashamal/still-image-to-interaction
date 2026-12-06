import { createFileRoute, Link } from "@tanstack/react-router";
import { Sun, Leaf, Wind, Droplets, Candy, Sparkles, BookOpen, Target, ArrowRight, FlaskConical, Microscope } from "lucide-react";
import plant from "@/assets/photosynthesis_plant.jpg.asset.json";
import stoma from "@/assets/stoma_diagram.jpg.asset.json";
import iodine from "@/assets/iodine_starch_test.jpg.asset.json";
import hydrilla from "@/assets/hydrilla_oxygen.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Photosynthesis in Green Plants — Grade 7 Science" }] }),
  component: Lesson,
});

const inputs = [
  { icon: Sun, name: "Sunlight", note: "Provides light energy" },
  { icon: Leaf, name: "Chlorophyll", note: "Green pigment that traps light" },
  { icon: Wind, name: "Carbon dioxide (CO₂)", note: "Enters leaves through stomata" },
  { icon: Droplets, name: "Water (H₂O)", note: "Absorbed by roots, carried by xylem" },
];
const outputs = [
  { icon: Candy, name: "Glucose (C₆H₁₂O₆)", note: "Food; stored as starch, carried by phloem" },
  { icon: Sparkles, name: "Oxygen (O₂)", note: "Released into the air through stomata" },
];

const notes = [
  ["What is it?", "Photosynthesis is the process by which green plants make their own food (glucose) using light energy, carbon dioxide and water, in the presence of chlorophyll."],
  ["Where does it happen?", "Mainly in the leaves, inside chloroplasts that contain the green pigment chlorophyll."],
  ["Energy change", "Light energy from the sun is converted into chemical energy stored in glucose."],
  ["Transport", "Xylem carries water from the roots up to the leaves. Phloem carries food (sugars) from the leaves to other parts of the plant."],
  ["Gas exchange", "Tiny pores called stomata let carbon dioxide in and oxygen out."],
  ["Storage", "Excess glucose is temporarily stored in leaves as starch. Iodine solution turns blue-black when starch is present."],
  ["Why it matters", "Photosynthesis provides food and oxygen for animals and humans, and photosynthesis stops at night because there is no sunlight."],
];

const outcomes = [
  "Define photosynthesis and name the raw materials and products.",
  "Write the word and chemical equations for photosynthesis.",
  "Identify the roles of chlorophyll, stomata, xylem and phloem.",
  "Describe the iodine test for starch and the Hydrilla experiment for oxygen.",
  "Explain why sunlight, CO₂ and chlorophyll are needed (variegated leaf and KOH experiments).",
  "Appreciate the importance of green plants to life on Earth.",
];

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8 ${className}`}>{children}</div>;
}

function Lesson() {
  return (
    <main>
      <header className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20 animate-fade-up">
          <p className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 px-4 py-1.5 text-sm font-medium">
            <BookOpen className="h-4 w-4" /> Grade 7 Science • Sri Lanka NIE Curriculum
          </p>
          <h1 className="mt-5 text-4xl font-extrabold leading-tight sm:text-6xl">Photosynthesis in Green Plants</h1>
          <p className="mt-4 max-w-2xl text-lg text-primary-foreground/80">Unit: Plant Diversity and Functions — discover how plants turn sunlight into food.</p>
        </div>
      </header>

      <div className="mx-auto max-w-6xl space-y-10 px-4 py-12">
        <div className="-mt-20 animate-fade-up rounded-2xl border border-secondary/30 bg-accent p-6 shadow-card sm:p-8">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary text-secondary-foreground"><Target className="h-6 w-6" /></span>
            <div>
              <h2 className="text-xl font-bold text-accent-foreground">Curriculum Standards & Learning Outcomes</h2>
              <p className="text-sm text-accent-foreground/80">Competency: Investigates the processes that sustain life in plants.</p>
            </div>
          </div>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {outcomes.map((o) => (
              <li key={o} className="flex gap-3 rounded-xl bg-card/70 p-3 text-sm"><span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-secondary" />{o}</li>
            ))}
          </ul>
        </div>

        <figure className="animate-fade-up overflow-hidden rounded-2xl border border-border bg-card shadow-card">
          <img src={plant.url} alt="Diagram of photosynthesis in a green plant" className="aspect-[1376/768] w-full object-cover" />
          <figcaption className="flex flex-wrap gap-2 p-5 text-sm">
            {["☀️ Sunlight", "💨 Carbon dioxide", "💧 Water", "🌿 Chlorophyll", "🍬 Glucose", "🫧 Oxygen"].map((t) => (
              <span key={t} className="rounded-full bg-muted px-3 py-1 font-medium text-accent-foreground">{t}</span>
            ))}
          </figcaption>
        </figure>

        <Card>
          <h2 className="text-2xl font-bold text-primary">The Equation</h2>
          <div className="mt-5 space-y-4">
            <div className="rounded-xl bg-muted p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Word equation</p>
              <p className="mt-1 text-lg font-semibold">Carbon dioxide + Water <span className="text-secondary">—[ light, chlorophyll ]→</span> Glucose + Oxygen</p>
            </div>
            <div className="rounded-xl bg-muted p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Chemical equation</p>
              <p className="mt-1 text-lg font-semibold">6CO₂ + 6H₂O <span className="text-secondary">—[ light, chlorophyll ]→</span> C₆H₁₂O₆ + 6O₂</p>
            </div>
          </div>
        </Card>

        <div className="grid gap-6 md:grid-cols-2">
          {[{ title: "Inputs", items: inputs }, { title: "Outputs", items: outputs }].map((g) => (
            <Card key={g.title}>
              <h2 className="text-2xl font-bold text-primary">{g.title}</h2>
              <div className="mt-5 grid gap-3">
                {g.items.map(({ icon: Icon, name, note }) => (
                  <div key={name} className="flex items-center gap-4 rounded-xl border border-border p-4 transition-transform hover:-translate-y-0.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-primary"><Icon className="h-5 w-5" /></span>
                    <div className="min-w-0"><p className="font-semibold">{name}</p><p className="text-sm text-muted-foreground">{note}</p></div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>

        <Card>
          <h2 className="text-2xl font-bold text-primary">Lesson Notes</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {notes.map(([h, b], i) => (
              <div key={h} className="rounded-xl bg-muted p-5">
                <p className="font-semibold text-primary">{i + 1}. {h}</p>
                <p className="mt-1 leading-relaxed text-foreground/85">{b}</p>
              </div>
            ))}
          </div>
        </Card>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            { img: stoma, icon: Microscope, t: "Stomata & gas exchange", d: "CO₂ enters and O₂ leaves through open stomata, controlled by guard cells." },
            { img: iodine, icon: FlaskConical, t: "Testing a leaf for starch", d: "Boil in water, then in alcohol (water bath) to remove chlorophyll, wash, add iodine — blue-black means starch." },
            { img: hydrilla, icon: Sparkles, t: "Hydrilla experiment", d: "Bubbles from Hydrilla under light collect in a test tube — the gas is oxygen." },
          ].map(({ img, icon: Icon, t, d }) => (
            <div key={t} className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
              <img src={img.url} alt={t} loading="lazy" className="aspect-[4/3] w-full object-cover" />
              <div className="p-5">
                <p className="flex items-center gap-2 font-semibold text-primary"><Icon className="h-4 w-4" />{t}</p>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center gap-4 py-8 text-center">
          <h2 className="text-2xl font-bold">Ready to test yourself?</h2>
          <p className="text-muted-foreground">20 questions • 30 minutes</p>
          <Link to="/quiz" className="animate-glow inline-flex items-center gap-3 rounded-2xl bg-primary px-10 py-5 text-xl font-bold text-primary-foreground transition-transform hover:scale-105">
            Start Quiz <ArrowRight className="h-6 w-6" />
          </Link>
        </div>
      </div>
    </main>
  );
}
