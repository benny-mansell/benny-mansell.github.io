"use client"; // NEW: must be the very first line

import { useEffect, useRef, useState } from "react"; // NEW
import Nav from "../components/Nav";
import Photo from "../components/Photo";

// NEW: my mixes. title = name shown, src = file in public/music
const songs = [
  {
    title: "If You're Not Really Sure",
    src: "/music/If You're Not Really Sure.mp3",
    image: "/Images/Website DJ Shot 3.jpg",
  },
  {
    title: "That Energy",
    src: "/music/Lauryn Hill x Skepta + Wizkid - That Energy.mp3",
    image: "/Images/Website DJ Shot 2.jpg",
  },
  {
    title: "Lil Wayne x Marsha Ambrosia x Sekko",
    src: "/music/Mixing Lil Wayne and Indie Drill Over Oakland's Skyline.mp3",
    image: "/Images/DSC02534 copy.JPG",
  },
];

const titleClass = "text-xs font-bold italic tracking-wide text-zinc-100";
const buttonClass =
  "px-2 py-1 rounded-lg text-white font-bold hover:text-yellow-200";

export default function Photography() {
  // NEW: player state
  const audioRef = useRef<HTMLAudioElement>(null);
  const [current, setCurrent] = useState(0); // which song
  const [playing, setPlaying] = useState(false); // playing or paused

  // NEW: keeps the audio element in sync with the state above
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.play().catch(() => setPlaying(false));
    } else {
      audio.pause();
    }
  }, [playing, current]);

  // NEW: next / previous song
  const next = () => {
    setCurrent((c) => (c + 1) % songs.length);
    setPlaying(true);
  };
  const prev = () => {
    setCurrent((c) => (c - 1 + songs.length) % songs.length);
    setPlaying(true);
  };

  return (
    <div className="w-screen w-full h-full">
      <main className="bg-gradient-to-b from-gray-800 via-gray-700 to-gray-900 flex flex-col md:flex-row h-full min-w-full justify-evenly pb-24">
        {/* Navigation Section */}
        <div className="flex flex-col md:w-80 shrink-0">
          <Nav />
        </div>

        {/* Photo Gallery Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center lg:w-[1034px] max-w-full">
          <Photo
            src="/Images/Cefalu Water Edit copy.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">
                  Cefalù, Sicily
                </h2>
                <p className="text-zinc-100 text-sm italic mt-1"></p>
              </div>
            }
            width="600px"
          />

          <Photo
            src="/Images/Lake Merrit Sun.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">
                  Oakland, CA
                </h2>
                <p className="text-zinc-100 text-sm italic mt-2"></p>
              </div>
            }
            width="600px"
          />

          <Photo
            src="/Images/Miles at Yuba.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">
                  Yuba River, CA
                </h2>
              </div>
            }
            width="600px"
          />

          <Photo
            src="/Images/Jaca Rock.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">
                  Jaca, Spain
                </h2>
              </div>
            }
            width="600px"
          />

          <Photo
            src="/Images/Toros.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">
                  Madrid, Spain
                </h2>
              </div>
            }
            width="600px"
          />
          <Photo
            src="/Images/Haight.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">
                  San Francisco, CA
                </h2>
              </div>
            }
            width="600px"
          />
          <Photo
            src="/Images/Fen in Tangier.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">
                  Tangier, Morocco
                </h2>
              </div>
            }
            width="800px"
          />
          <Photo
            src="/Images/SF Split.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">
                  San Francisco, CA
                </h2>
              </div>
            }
            width="450px"
          />
          <Photo
            src="/Images/Mbire Hooping.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">
                  Berkeley, CA
                </h2>
              </div>
            }
            width="450px"
          />
          <Photo
            src="/Images/Dante in Cefalú.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">
                  Cefalú, Italy
                </h2>
              </div>
            }
            width="600px"
          />
          <Photo
            src="/Images/Jorja.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">
                  San Francisco, CA
                </h2>
              </div>
            }
            width="450px"
          />
          <Photo
            src="/Images/Boys at Pellegrino.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">
                  Palermo, Italy
                </h2>
              </div>
            }
            width="600px"
          />
          <Photo
            src="/Images/Los Roots.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">
                  Oakland, CA
                </h2>
              </div>
            }
            width="600px"
          />
          <Photo
            src="/Images/Ollieboe.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">
                  Russian River, CA
                </h2>
              </div>
            }
            width="600px"
          />
          <Photo
            src="/Images/Mojo Trombone.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">
                  Amherst, MA
                </h2>
              </div>
            }
            width="450px"
          />
          <Photo
            src="/Images/Miguel and Jesus.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">
                  Amherst, MA
                </h2>
              </div>
            }
            width="450px"
          />
          <Photo
            src="/Images/Jadybo and Karma.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">
                  Oakland, CA
                </h2>
              </div>
            }
            width="450px"
          />
          <Photo
            src="/Images/Kieran Beach.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">
                  Los Angeles, CA
                </h2>
              </div>
            }
            width="600px"
          />
          <Photo
            src="/Images/Mbire Rooftop.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">
                  Los Angeles, CA
                </h2>
              </div>
            }
            width="450px"
          />
          <Photo
            src="/Images/Cornell.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">Ithaca, NY</h2>
              </div>
            }
            width="450px"
          />
          <Photo
            src="/Images/Gianni SDP.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">
                  Amherst, MA
                </h2>
              </div>
            }
            width="450px"
          />
          <Photo
            src="/Images/badlands.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">
                  Badlands, SD
                </h2>
              </div>
            }
            width="600px"
          />
          <Photo
            src="/Images/yellowstone.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">
                  Yellowstone, WY
                </h2>
              </div>
            }
            width="600px"
          />
          <Photo
            src="/Images/beavervalley.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">
                  Yellowstone, WY
                </h2>
              </div>
            }
            width="600px"
          />
          <Photo
            src="/Images/ziongigi.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">Zion, UT</h2>
              </div>
            }
            width="600px"
          />
          <Photo
            src="/Images/arjuna.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">
                  Oakland, CA
                </h2>
              </div>
            }
            width="600px"
          />
          <Photo
            src="/Images/stoplight.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">
                  Los Angeles, CA
                </h2>
              </div>
            }
            width="600px"
          />
          <Photo
            src="/Images/kormex2.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">
                  Los Angeles, CA
                </h2>
              </div>
            }
            width="600px"
          />
          <Photo
            src="/Images/seoul.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">
                  Los Angeles, CA
                </h2>
              </div>
            }
            width="450px"
          />
          <Photo
            src="/Images/moroccoflag.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">
                  Tangier, Morocco
                </h2>
              </div>
            }
            width="600px"
          />
          <Photo
            src="/Images/salamanca.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">
                  Salamanca, Spain
                </h2>
              </div>
            }
            width="600px"
          />
          <Photo
            src="/Images/asilahbench.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">
                  Asilah, Morocco
                </h2>
              </div>
            }
            width="600px"
          />
          <Photo
            src="/Images/cinqueterra.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">
                  Cinqueterra, Italy
                </h2>
              </div>
            }
            width="600px"
          />
          <Photo
            src="/Images/sf gang.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">
                  San Francisco, CA
                </h2>
              </div>
            }
            width="600px"
          />
          <Photo
            src="/Images/ebube beach.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">
                  Los Angeles, CA
                </h2>
              </div>
            }
            width="600px"
          />
          <Photo
            src="/Images/sunday1.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">
                  Los Angeles, CA
                </h2>
              </div>
            }
            width="450px"
          />
          <Photo
            src="/Images/sunday2.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">
                  Los Angeles, CA
                </h2>
              </div>
            }
            width="600px"
          />
          <Photo
            src="/Images/sunday3.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">
                  Los Angeles, CA
                </h2>
              </div>
            }
            width="450px"
          />
          <Photo
            src="/Images/sunday4.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">
                  Los Angeles, CA
                </h2>
              </div>
            }
            width="450px"
          />
          <Photo
            src="/Images/sunday5.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">
                  Los Angeles, CA
                </h2>
              </div>
            }
            width="450px"
          />
          <Photo
            src="/Images/sunday6.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">
                  Los Angeles, CA
                </h2>
              </div>
            }
            width="600px"
          />
          <Photo
            src="/Images/orange whip.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">
                  Oakland, CA
                </h2>
              </div>
            }
            width="450px"
          />
        </div>
      </main>

      {/* NEW: Song Buddy, fixed to the bottom-left corner */}
      <div className="fixed bottom-4 left-0 z-50 hidden md:flex flex-col items-center w-40">
        {/* song name, changes with every song */}
        <div
          className={`bg-gray-8000/80 rounded-xl px-3 w-28 mb-2 text-center ${
            playing ? "animate-bounce mb-6" : ""
          }`}
        >
          <p className={titleClass}>
            {playing ? "♪ " : ""} {songs[current].title}
          </p>
        </div>

        {/* character picture: click to play/pause, bounces while playing */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={songs[current].image}
          alt="Music buddy"
          onClick={() => setPlaying(!playing)}
          className={`w-28 h-auto cursor-pointer ${
            playing ? "animate-bounce" : ""
          }`}
        />

        {/* buttons */}
        <div className="flex gap-2 mt-2">
          <button onClick={prev} className={buttonClass}>
            ⏮
          </button>
          <button onClick={() => setPlaying(!playing)} className={buttonClass}>
            {playing ? "⏸" : "▶"}
          </button>
          <button onClick={next} className={buttonClass}>
            ⏭
          </button>
        </div>

        {/* hidden audio player; when a song ends it moves to the next */}
        <audio ref={audioRef} src={songs[current].src} onEnded={next} />
      </div>
    </div>
  );
}
