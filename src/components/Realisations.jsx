import { useState } from "react";
import { Play, X } from "lucide-react";

import img1 from "../assets/about.jpeg";
import img2 from "../assets/about1.jpeg";
import img3 from "../assets/about3.jpeg";
import img4 from "../assets/about4.jpeg";
import video1 from "../assets/video1.mp4";
import video2 from "../assets/video2.mp4";

const gallery = [
  { type: "image", src: img1 },
  { type: "image", src: img2 },
  { type: "video", src: video1 },
  { type: "image", src: img3 },
  { type: "video", src: video2 },
  { type: "image", src: img4 },
];

export default function Realisations() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="realisations" className="w-full py-24 bg-slate-50">

      {/* HEADER */}
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-black text-blue-600">
          Nos réalisations
        </h2>

        <p className="text-slate-600 mt-3 max-w-2xl mx-auto">
         Découvrez nos interventions en images et vidéos : fuites réparées,
          installations sanitaires et travaux de plomberie professionnels.
        </p>
      </div>

      {/* GRID */}
      <div className="max-w-6xl mx-auto px-6 mt-12 grid grid-cols-2 md:grid-cols-3 gap-4">

        {gallery.map((item, i) => (
          <div
            key={i}
            onClick={() => setSelected(item)}
            className="relative cursor-pointer rounded-2xl overflow-hidden shadow-md group hover:shadow-xl transition"
          >

            {/* IMAGE */}
            {item.type === "image" && (
              <img
                src={item.src}
                alt=""
                className="w-full h-56 object-cover group-hover:scale-110 transition duration-500"
              />
            )}

            {/* VIDEO PREVIEW */}
            {item.type === "video" && (
              <div className="relative">
                <video
                  src={item.src}
                  className="w-full h-56 object-cover"
                />

                <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center">
                    <Play className="w-5 h-5 text-blue-600" />
                  </div>
                </div>
              </div>
            )}

          </div>
        ))}
      </div>

      {/* MODAL */}
      {selected && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">

          {/* CLOSE */}
          <button
            onClick={() => setSelected(null)}
            className="absolute top-5 right-5 text-white"
          >
            <X size={30} />
          </button>

          {/* IMAGE FULL */}
          {selected.type === "image" && (
            <img
              src={selected.src}
              className="max-w-[90%] max-h-[90%] rounded-xl shadow-2xl"
              alt=""
            />
          )}

          {/* VIDEO FULL (AUTO PLAY) */}
          {selected.type === "video" && (
            <video
              src={selected.src}
              className="max-w-[90%] max-h-[90%] rounded-xl shadow-2xl"
              controls
              autoPlay
            />
          )}

        </div>
      )}

    </section>
  );
}