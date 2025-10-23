import React, { useEffect, useMemo, useState } from "react";
import "./index.css";
import { Heart } from "lucide-react";

const MESSAGES = [
"Anjali, when you smile, my entire day exhales. You don’t just light up rooms — you redefine them. Every doubt you have about yourself? My heart cancels it out. You’re not ‘enough’ — you’re everything. If love were a language, you’d be every verb. If forever had a name, it’d sound a lot like yours. ❤️",
"When you laugh, the world stops pretending it’s fine and actually feels joy. I’d bottle that sound and wear it"When you laugh, the world stops pretending it’s fine and a time you look away shyly, I swear — even the stars take notes. Don’t question your worth; the universe wrote love poems about you long before I met you. ❤️",
"Anjali, you’re not someone I love because I have to — you’re someone I can’t not love. Even silence with you feels like a song I never want to end. You are the calm after my chaos, the heartbeat behind my logic. Every time you doubt yourself, remember — I found my peace in you. ❤️",
"I’ve seen sunlight in your laughter and galaxies in your eyes. You think you’re ‘too much’ sometimes — no, love, you’re just right. You are poetry with a pulse. I don’t fall for you; I rise because of you. You’re not a dream I chase — you’re the reason I stopped running. ❤️",
"Every time I see your name light up my screen, my heart forgets how to behave. I wish I could hand you a mirror that shows how I see you — not your reflection, but your radiance. You’re not competing with anyone, Anjali. You’re the whole damn category. I don’t need perfection — I just need your heartbeat next to mine. ❤️",
"You ask me what I love most about you — I can’t choose. Because when I love you, I don’t love in parts. It’s the way your eyes soften mid-sentence. The way your soul speaks before your words do. I love you in the pauses, the flaws, and the quiet spaces in between. ❤️",
"Anjali, even your insecurities are beautiful — they make you real. And real is what the world forgot to be until you reminded it. You are art that feels. Every time you doubt your glow, remember — I found my way home because of it. ❤️",
"If love had coordinates, they’d lead straight to you. You are the one constant in a world that keeps changing masks. I don’t want to fix you — I want to stand beside you while you bloom. You’re my favorite prayer answered in full detail. ❤️",
"You don’t have to be strong all the time. I’ll hold the world still when it shakes too hard. You’ve carried light for others — now let me carry you for a while. You are not a burden, Anjali. You are a blessing that breathes. ❤️",
"I could spend lifetimes learning you — and still, it wouldn’t be enough. You’re the kind of mystery that doesn’t need solving, only loving. Your presence makes my chest ache in the best way. You are what peace feels like when it wears perfume. ❤️",
"When you’re tired of pretending you’re fine — I’ll know. You won’t even have to say it. Because loving you taught me a new language: your silence. And I’ll speak it fluently until you remember you’re safe again. ❤️",
"You’re not fragile — you’re rare. Like a comet that decided to stay a little longer. Your strength hides behind that gentle voice. You are not the storm, Anjali — you are the calm after it. ❤️",
"Every time I see you, the world resets its definition of beauty. You don’t need to fit in — you were made to shift the standard. You carry grace like it’s your second skin. And I’m just lucky enough to call that grace mine. ❤️",
"Anjali, you are the pause between my heartbeats. You’re not someone I met — you’re someone the universe whispered into my life. Even when I’m quiet, I’m loving you louder than words allow. You’re the answer I didn’t know my prayers were forming. ❤️",
"Your mind is my favorite place to get lost in. Your heart is my favorite place to rest. You don’t have to earn my love; you already are it. Every scar on your soul is just a map showing how far you’ve come. ❤️",
"You don’t need to try so hard to be lovable — you already are. Even on your worst days, you’re still my best choice. Your imperfections make my heart remember what honesty feels like. You’re not a fairytale — you’re better: you’re real. ❤️",
"I’ve met many people, but none who feel like home the way you do. You make chaos sound like music. You turn fear into faith with one look. And when you hug me, time actually listens. ❤️",
"You think you overthink too much, but I think that’s just your heart trying to care extra. And I love you for it. You don’t need to dim your light for anyone — least of all me. I fell for you because you shine exactly as you are. ❤️",
"When you look in the mirror and forget who you are, let me remind you. You are love in motion. You are warmth in skin. You are proof that the universe still believes in second chances. ❤️",
"Anjali, if love had a scent, it would be the air after you laugh. You make everything worth waiting for. My heart doesn’t skip beats — it dances when you walk in. And that’s how I know this isn’t infatuation — it’s devotion. ❤️",
"You don’t have to change a thing to be worthy of love. You already are, just as you stand. I’ll keep choosing you — in your joy, your doubt, your silence, your storm. You’re not too much; you’re just more than most can handle. ❤️",
"Your voice could make oceans behave. Your eyes — they tell stories stars haven’t heard yet. You don’t need validation, you are the standard. And I, I’m just the lucky one who gets to say your name softly. ❤️",
"Every time I say ‘I love you,’ I mean: I see you. I hear you. I choose you. Not for the person you’re trying to become — but for the masterpiece you already are. ❤️",
"When the world feels loud, remember — you are my quiet. You are where I come to rest when everything feels too much. Even your imperfections have rhythm, and my heart knows the tune. You make peace look beautiful, Anjali. ❤️",
"You’re the kind of person that love writes poetry about. The kind that pain can’t erase. The kind that makes every goodbye feel impossible. You don’t walk into my life, you arrived — like destiny keeping a promise. ❤️",
"Even if I could forget everything, I’d still remember you. Because loving you has rewired my soul. You’re not my escape from reality — you’re the only part of it that feels right. Anjali, you are my favorite consequence of existence. ❤️",
"You’re not complicated — you’re layered. And I love exploring every version of you. Your gentleness isn’t weakness; it’s wisdom disguised as kindness. You don’t need fixing — you are the cure. ❤️",
"You make love feel like an art I actually understand. You’ve turned my fears into faith and my doubts into devotion. Every time I hold you, my world feels newly built. You’re not my better half — you’re the whole reason I’m better. ❤️",
"The world may forget your worth sometimes — I never will. I’ll remind you until you start believing again. You’re not ‘hard to love’ — you’re impossible to forget. And I’ll keep proving it, one heartbeat at a time. ❤️",
"Anjali, loving you isn’t an act — it’s my default state. I don’t fall for you; I orbit around you. You are my calm, my chaos, my reason, my reminder. And if you ever doubt yourself again — just look into my eyes; that’s where your proof lives. ❤️"
];

const FLOATING_EMOJIS = ["❤️","💖","💞","💘","💓","💕","💗","💝","✨","🌟","💫","🫶","🤍","💟","🎇","🎆","🌈","🌸","🌷","🌹"];

export default function AnjaliLoveNudge() {
const [isLoading, setIsLoading] = useState(true);
const [dayIdx, setDayIdx] = useState(0);
const [displayedText, setDisplayedText] = useState("");
const [burstHearts, setBurstHearts] = useState([]);

useEffect(() => {
const timer = setTimeout(() => setIsLoading(false), 1000);
const baseEpochDay = Math.floor((Date.now() + 30 * 60 * 1000) / 86400000);
const getCycleDayIndex = (base) =>
Math.min(
Math.floor(((Date.now() + 30 * 60 * 1000) / 86400000) - base),
MESSAGES.length - 1
);
setDayIdx(getCycleDayIndex(baseEpochDay));
const interval = setInterval(
() => setDayIdx(getCycleDayIndex(baseEpochDay)),
60000
);
return () => {
clearTimeout(timer);
clearInterval(interval);
};
}, []);

useEffect(() => {
if (isLoading) return;
const msg = MESSAGES[dayIdx] || "";
setDisplayedText("");
let i = 0;
const iv = setInterval(() => {
if (i < msg.length) {
setDisplayedText(msg.slice(0, i + 1));
i++;
} else clearInterval(iv);
}, 24);
return () => clearInterval(iv);
}, [dayIdx, isLoading]);

const handlePrevious = () => setDayIdx((p) => Math.max(0, p - 1));

const spawnHearts = () => {
const now = Date.now();
const hearts = Array.from({ length: 28 }, (_, i) => ({
id: now + i,
x: (Math.random() - 0.5) * 420,
y: (Math.random() - 0.5) * 420,
delay: Math.random() * 520,
rotation: Math.random() * 360,
scale: 0.7 + Math.random() * 1.1,
}));
setBurstHearts(hearts);
setTimeout(() => setBurstHearts([]), 4200);
};

const floating = useMemo(() => {
const N = 160;
return Array.from({ length: N }).map((_, i) => ({
id: i,
emoji: FLOATING_EMOJIS[i % FLOATING_EMOJIS.length],
left: Math.random() * 100,
size: 14 + Math.random() * 44,
duration: 40 + Math.random() * 100,
delay: -Math.random() * 100,
rotate: (Math.random() * 360).toFixed(1),
path: i % 3 === 0 ? "floatA" : i % 3 === 1 ? "floatB" : "floatC",
}));
}, []);

if (isLoading) {
return ( <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-pink-900 via-rose-900 to-purple-950"> <Heart className="w-24 h-24 text-white fill-white animate-pulse" /> </div>
);
}

const total = MESSAGES.length;
const filled = Math.min(dayIdx + 1, total);

return ( <div className="fixed inset-0 overflow-hidden bg-gradient-to-br from-pink-900 via-rose-900 to-purple-950 text-white"> <div className="absolute inset-0 pointer-events-none overflow-hidden">
{floating.map((e) => (
<div
key={e.id}
className="absolute select-none"
style={{
left: `${e.left}%`,
bottom: "-12vh",
fontSize: `${e.size}px`,
opacity: 0,
animation: `${e.path} ${e.duration}s linear infinite`,
animationDelay: `${e.delay}s`,
transform: `rotate(${e.rotate}deg)`,
}}
>
{e.emoji} </div>
))} </div>

```
  <div className="flex flex-col items-center justify-center h-full px-4 text-center">
    <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 shadow-[0_0_50px_rgba(255,255,255,0.2)] max-w-2xl w-full">
      <h1 className="text-4xl font-bold mb-6">Day {filled}</h1>
      <p className="text-2xl mb-6 min-h-[100px] leading-relaxed">
        {displayedText}
      </p>
      <div className="flex justify-center gap-4">
        <button
          onClick={handlePrevious}
          className="p-3 rounded-full bg-white/20 hover:bg-white/30 transition-transform hover:scale-105"
        >
          ◀
        </button>
        <button
          onClick={spawnHearts}
          className="px-8 py-4 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 font-semibold text-lg hover:scale-110 hover:shadow-[0_0_30px_rgba(244,63,94,0.8)]"
        >
          I am feeling loved
        </button>
      </div>
      <div className="w-full mt-6">
        <div className="flex items-center justify-between mb-2 text-white/90 text-sm">
          <span>
            Day {filled} / {total}
          </span>
          <span className="text-white/60">updates 5:00 AM IST</span>
        </div>
        <div className="w-full flex items-center gap-[6px]">
          {Array.from({ length: total }).map((_, i) => (
            <div
              key={i}
              className={`h-2 rounded-full transition-all duration-500 ${
                i < filled
                  ? "bg-rose-400 shadow-[0_0_8px_rgba(244,63,94,0.8)]"
                  : "bg-white/20"
              }`}
              style={{ flex: 1 }}
            />
          ))}
        </div>
      </div>
    </div>
  </div>

  <div className="fixed bottom-4 left-0 right-0 flex justify-center text-sm opacity-80 tracking-wide">
    made with love, by Aishwary ❤️
  </div>

  {burstHearts.map((h) => (
    <Heart
      key={h.id}
      className="fixed w-10 h-10 text-rose-400 fill-rose-400 pointer-events-none"
      style={{
        left: "50%",
        top: "50%",
        transform: `translate(-50%, -50%)`,
        animation: `burst 4s ease-in-out forwards`,
        animationDelay: `${h.delay}ms`,
        "--tx": `${h.x}px`,
        "--ty": `${h.y}px`,
        "--rotation": `${h.rotation}deg`,
        "--scale": h.scale,
      }}
    />
  ))}

  <style jsx>{`
    @keyframes floatA {
      0% {
        transform: translateY(0) rotate(0);
        opacity: 0;
      }
      10% {
        opacity: 0.25;
      }
      50% {
        opacity: 0.35;
        transform: translateY(-50vh) rotate(180deg);
      }
      90% {
        opacity: 0.16;
      }
      100% {
        transform: translateY(-110vh) rotate(360deg);
        opacity: 0;
      }
    }
    @keyframes floatB {
      0% {
        transform: translateY(0) rotate(0);
        opacity: 0;
      }
      10% {
        opacity: 0.22;
      }
      50% {
        opacity: 0.32;
        transform: translateY(-60vh) rotate(-180deg);
      }
      90% {
        opacity: 0.14;
      }
      100% {
        transform: translateY(-120vh) rotate(-360deg);
        opacity: 0;
      }
    }
    @keyframes floatC {
      0% {
        transform: translateY(0) rotate(0);
        opacity: 0;
      }
      10% {
        opacity: 0.22;
      }
      50% {
        opacity: 0.34;
        transform: translateY(-55vh) rotate(90deg);
      }
      90% {
        opacity: 0.15;
      }
      100% {
        transform: translateY(-115vh) rotate(270deg);
        opacity: 0;
      }
    }
    @keyframes burst {
      0% {
        transform: translate(-50%, -50%) scale(0.2);
        opacity: 0;
      }
      10% {
        opacity: 0.3;
      }
      25% {
        opacity: 1;
        transform: translate(-50%, -50%) scale(0.9);
      }
      65% {
        transform: translate(calc(-50% + var(--tx)),
            calc(-50% + var(--ty)))
          scale(calc(var(--scale) * 1.2)) rotate(var(--rotation));
        opacity: 0.9;
      }
      100% {
        transform: translate(calc(-50% + var(--tx) * 1.1),
            calc(-50% + var(--ty) * 1.1))
          scale(0.3) rotate(calc(var(--rotation) + 180deg));
        opacity: 0;
      }
    }
  `}</style>
</div>
```

);
}
