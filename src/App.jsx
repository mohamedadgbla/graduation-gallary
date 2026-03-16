// basic
// import { useEffect, useState } from "react";
// import confetti from "canvas-confetti";
// import { motion } from "framer-motion";

// // CATEGORY DATA
// const categories = [
//   {
//     id: "graduation",
//     title: "🎓 Graduation Day",
//     cover: "/photos/pic1.jpeg",
//     photos: [
//       "/photos/pic1.jpeg",
//       "/photos/pic2.jpeg",
//       "/photos/pic3.jpeg",
//     ],
//   },
//   {
//     id: "friends",
//     title: "👯 Best Friends",
//     cover: "/photos/pic2.jpeg",
//     photos: [
//       "/photos/pic2.jpeg",
//       "/photos/pic4.jpeg",
//       "/photos/pic5.jpeg",
//     ],
//   },
//   {
//     id: "family",
//     title: "❤️ Family Love",
//     cover: "/photos/pic4.jpeg",
//     photos: [
//       "/photos/pic4.jpeg",
//       "/photos/pic5.jpeg",
//       "/photos/pic6.jpeg",
//     ],
//   },
//   {
//     id: "others",
//     title: "🎉 Other Moments",
//     cover: "/photos/pic5.jpeg",
//     photos: [
//       "/photos/pic3.jpeg",
//       "/photos/pic6.jpeg",
//     ],
//   },
// ];

// export default function GraduationSite() {
//   const [selectedCategory, setSelectedCategory] = useState(null);
//   const [selectedImage, setSelectedImage] = useState(null);
//   const [dark, setDark] = useState(false);

//   useEffect(() => {
//     confetti({
//       particleCount: 150,
//       spread: 90,
//       origin: { y: 0.6 },
//     });
//   }, []);

//   const downloadImage = (src) => {
//     const link = document.createElement("a");
//     link.href = src;
//     link.download = "graduation-photo";
//     link.click();
//   };

//   return (
//     <div className={dark ? "dark" : ""}>
//       <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200">

//         {/* BACKGROUND MUSIC */}
//         <audio autoPlay loop>
//           <source src="/music/graduation.mp3" type="audio/mp3" />
//         </audio>

//         {/* HEADER */}
//         <header className="text-center py-10 px-6">
//           <h1 className="text-5xl font-bold">🎓 Mohamed A.D. Gbla</h1>
//           <p className="mt-2">Bachelor of Computer Science</p>
//           <p className="opacity-80">
//             University of Makeni • Class of 2025
//           </p>

//           <a
//             href="/cv/cv.pdf"
//             download
//             className="mt-6 inline-block px-5 py-2 rounded-xl bg-purple-600 text-white"
//           >
//             Download My CV
//           </a>
//         </header>

//         {/* HERO */}
//         <section className="text-center max-w-3xl mx-auto px-6 pb-16">
//           <motion.h2
//             initial={{ opacity: 0, y: -30 }}
//             animate={{ opacity: 1, y: 0 }}
//             className="text-3xl font-bold mb-4"
//           >
//             My Graduation Memories
//           </motion.h2>

//           <p>
//             A celebration of my journey, friendships, and unforgettable
//             memories.
//           </p>
//         </section>

//         {/* ========================= */}
//         {/* CATEGORY CARDS VIEW */}
//         {/* ========================= */}
//         {!selectedCategory && (
//           <section className="max-w-6xl mx-auto px-6 pb-20">
//             <h2 className="text-3xl font-bold text-center mb-12">
//               📸 Explore Moments
//             </h2>

//             <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
//               {categories.map((cat) => (
//                 <motion.div
//                   key={cat.id}
//                   whileHover={{ scale: 1.05 }}
//                   className="cursor-pointer rounded-2xl overflow-hidden shadow-lg"
//                   onClick={() => setSelectedCategory(cat)}
//                 >
//                   <img src={cat.cover} className="h-48 w-full object-cover" />
//                   <div className="p-4 text-center bg-white dark:bg-gray-800">
//                     <h3 className="font-bold">{cat.title}</h3>
//                   </div>
//                 </motion.div>
//               ))}
//             </div>
//           </section>
//         )}

//         {/* ========================= */}
//         {/* CATEGORY GALLERY VIEW */}
//         {/* ========================= */}
//         {selectedCategory && (
//           <section className="max-w-6xl mx-auto px-6 pb-20">
//             <button
//               onClick={() => setSelectedCategory(null)}
//               className="mb-6 px-4 py-2 bg-gray-700 text-white rounded-lg"
//             >
//               ← Back
//             </button>

//             <h2 className="text-3xl font-bold text-center mb-10">
//               {selectedCategory.title}
//             </h2>

//             <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
//               {selectedCategory.photos.map((src, index) => (
//                 <motion.div
//                   key={index}
//                   whileHover={{ scale: 1.03 }}
//                   className="cursor-pointer"
//                   onClick={() => setSelectedImage(src)}
//                 >
//                   <div className="rounded-xl overflow-hidden shadow-lg bg-white dark:bg-gray-800">
//                     <img src={src} className="w-full" />

//                     <div className="p-3 text-center">
//                       <button
//                         onClick={(e) => {
//                           e.stopPropagation();
//                           downloadImage(src);
//                         }}
//                         className="text-sm px-4 py-2 bg-purple-600 text-white rounded-lg"
//                       >
//                         ⬇ Download
//                       </button>
//                     </div>
//                   </div>
//                 </motion.div>
//               ))}
//             </div>
//           </section>
//         )}

//         {/* IMAGE MODAL */}
//         {selectedImage && (
//           <div
//             className="fixed inset-0 bg-black/80 flex items-center justify-center p-6 z-50"
//             onClick={() => setSelectedImage(null)}
//           >
//             <motion.img
//               initial={{ scale: 0.8, opacity: 0 }}
//               animate={{ scale: 1, opacity: 1 }}
//               src={selectedImage}
//               className="max-h-[90vh] rounded-xl"
//             />
//           </div>
//         )}

//         {/* FOOTER */}
//         <footer className="text-center py-10 text-sm opacity-70">
//           Made with ❤️ — A.D. GBLA
//         </footer>
//       </div>
//     </div>
//   );
// }





// // with video 
// import { useEffect, useState } from "react";
// import confetti from "canvas-confetti";
// import { motion } from "framer-motion";

// // CATEGORY DATA
// const categories = [
//   {
//     id: "graduation",
//     type: "image",
//     title: "🎓 Graduation Day",
//     cover: "/photos/pic1.jpeg",
//     items: ["/photos/pic1.jpeg", "/photos/pic2.jpeg", "/photos/pic3.jpeg"],
//   },
//   {
//     id: "friends",
//     type: "image",
//     title: "👯 Best Friends",
//     cover: "/photos/pic2.jpeg",
//     items: ["/photos/pic2.jpeg", "/photos/pic4.jpeg", "/photos/pic5.jpeg"],
//   },
//   {
//     id: "family",
//     type: "image",
//     title: "❤️ Family Love",
//     cover: "/photos/pic4.jpeg",
//     items: ["/photos/pic4.jpeg", "/photos/pic5.jpeg", "/photos/pic6.jpeg"],
//   },
//   {
//     id: "others",
//     type: "image",
//     title: "🎉 Other Moments",
//     cover: "/photos/pic5.jpeg",
//     items: ["/photos/pic3.jpeg", "/photos/pic6.jpeg"],
//   },
//   {
//     id: "videos",
//     type: "video",
//     title: "🎥 Watch Fun",
//     cover: "/photos/pic3.jpeg",
//     items: [
//       "/videos/video1.mp4",
//       "/videos/video2.mp4",
//       "/videos/video3.mp4",
//     ],
//   },
// ];

// export default function GraduationSite() {
//   const [selectedCategory, setSelectedCategory] = useState(null);
//   const [selectedItem, setSelectedItem] = useState(null);
//   const [dark, setDark] = useState(false);

//   useEffect(() => {
//     confetti({
//       particleCount: 150,
//       spread: 90,
//       origin: { y: 0.6 },
//     });
//   }, []);

//   const downloadImage = (src) => {
//     const link = document.createElement("a");
//     link.href = src;
//     link.download = "graduation-photo";
//     link.click();
//   };

//   return (
//     <div className={dark ? "dark" : ""}>
//       <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200">

//         {/* BACKGROUND MUSIC */}
//         <audio autoPlay loop>
//           <source src="/music/graduation.mp3" type="audio/mp3" />
//         </audio>

//         {/* HEADER */}
//         <header className="text-center py-10 px-6">
//           <h1 className="text-5xl font-bold">🎓 Mohamed A.D. Gbla</h1>
//           <p className="mt-2">Bachelor of Computer Science</p>
//           <p className="opacity-80">
//             University of Makeni • Class of 2025
//           </p>

//           <a
//             href="/cv/cv.pdf"
//             download
//             className="mt-6 inline-block px-5 py-2 rounded-xl bg-purple-600 text-white"
//           >
//             Download My CV
//           </a>
//         </header>

//         {/* HERO */}
//         <section className="text-center max-w-3xl mx-auto px-6 pb-16">
//           <motion.h2
//             initial={{ opacity: 0, y: -30 }}
//             animate={{ opacity: 1, y: 0 }}
//             className="text-3xl font-bold mb-4"
//           >
//             My Graduation Memories
//           </motion.h2>

//           <p>
//             A celebration of my journey, friendships, and unforgettable memories.
//           </p>
//         </section>

//         {/* ========================= */}
//         {/* CATEGORY CARDS VIEW */}
//         {/* ========================= */}
//         {!selectedCategory && (
//           <section className="max-w-6xl mx-auto px-6 pb-20">
//             <h2 className="text-3xl font-bold text-center mb-12">
//               📸 Explore Moments
//             </h2>

//             <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
//               {categories.map((cat) => (
//                 <motion.div
//                   key={cat.id}
//                   whileHover={{ scale: 1.05 }}
//                   className="cursor-pointer rounded-2xl overflow-hidden shadow-lg"
//                   onClick={() => setSelectedCategory(cat)}
//                 >
//                   <img
//                     src={cat.cover}
//                     className="h-48 w-full object-cover"
//                     alt={cat.title}
//                   />
//                   <div className="p-4 text-center bg-white dark:bg-gray-800">
//                     <h3 className="font-bold">{cat.title}</h3>
//                   </div>
//                 </motion.div>
//               ))}
//             </div>
//           </section>
//         )}

//         {/* ========================= */}
//         {/* CATEGORY GALLERY VIEW */}
//         {/* ========================= */}
//         {selectedCategory && (
//           <section className="max-w-6xl mx-auto px-6 pb-20">
//             <button
//               onClick={() => setSelectedCategory(null)}
//               className="mb-6 px-4 py-2 bg-gray-700 text-white rounded-lg"
//             >
//               ← Back
//             </button>

//             <h2 className="text-3xl font-bold text-center mb-10">
//               {selectedCategory.title}
//             </h2>

//             <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
//               {selectedCategory.items.map((src, index) => (
//                 <motion.div
//                   key={index}
//                   whileHover={{ scale: 1.03 }}
//                   className="cursor-pointer"
//                   onClick={() =>
//                     setSelectedItem({ src, type: selectedCategory.type })
//                   }
//                 >
//                   <div className="rounded-xl overflow-hidden shadow-lg bg-white dark:bg-gray-800">

//                     {/* IMAGE */}
//                     {selectedCategory.type === "image" && (
//                       <img src={src} className="w-full" alt="" />
//                     )}

//                     {/* VIDEO */}
//                     {selectedCategory.type === "video" && (
//                       <video src={src} className="w-full" controls />
//                     )}

//                     {/* DOWNLOAD BUTTON (IMAGES ONLY) */}
//                     {selectedCategory.type === "image" && (
//                       <div className="p-3 text-center">
//                         <button
//                           onClick={(e) => {
//                             e.stopPropagation();
//                             downloadImage(src);
//                           }}
//                           className="text-sm px-4 py-2 bg-purple-600 text-white rounded-lg"
//                         >
//                           ⬇ Download
//                         </button>
//                       </div>
//                     )}
//                   </div>
//                 </motion.div>
//               ))}
//             </div>
//           </section>
//         )}

//         {/* ========================= */}
//         {/* MODAL (IMAGE + VIDEO) */}
//         {/* ========================= */}
//         {selectedItem && (
//           <div
//             className="fixed inset-0 bg-black/80 flex items-center justify-center p-6 z-50"
//             onClick={() => setSelectedItem(null)}
//           >
//             {selectedItem.type === "image" ? (
//               <motion.img
//                 initial={{ scale: 0.8, opacity: 0 }}
//                 animate={{ scale: 1, opacity: 1 }}
//                 src={selectedItem.src}
//                 className="max-h-[90vh] rounded-xl"
//                 alt=""
//               />
//             ) : (
//               <motion.video
//                 initial={{ scale: 0.8, opacity: 0 }}
//                 animate={{ scale: 1, opacity: 1 }}
//                 src={selectedItem.src}
//                 controls
//                 autoPlay
//                 className="max-h-[90vh] rounded-xl"
//               />
//             )}
//           </div>
//         )}

//         {/* FOOTER */}
//         <footer className="text-center py-10 text-sm opacity-70">
//           Made with ❤️ — A.D. GBLA
//         </footer>
//       </div>
//     </div>
//   );
// }




// with videoand more new update, it is the latest.

// import { useEffect, useRef, useState } from "react";
// import confetti from "canvas-confetti";
// import { motion, AnimatePresence } from "framer-motion";

// const categories = [
//   {
//     id: "graduation",
//     type: "image",
//     title: "🎓 Graduation Day",
//     cover: "/photos/pic1.jpeg",
//     items: ["/photos/pic1.jpeg", "/photos/pic2.jpeg", "/photos/pic3.jpeg"],
//   },
//   {
//     id: "friends",
//     type: "image",
//     title: "👯 Best Friends",
//     cover: "/photos/pic2.jpeg",
//     items: ["/photos/pic2.jpeg", "/photos/pic4.jpeg", "/photos/pic5.jpeg"],
//   },
//   {
//     id: "family",
//     type: "image",
//     title: "❤️ Family Love",
//     cover: "/photos/pic4.jpeg",
//     items: ["/photos/pic4.jpeg", "/photos/pic5.jpeg", "/photos/pic6.jpeg"],
//   },
//   {
//     id: "others",
//     type: "image",
//     title: "🎉 Other Moments",
//     cover: "/photos/pic5.jpeg",
//     items: ["/photos/pic3.jpeg", "/photos/pic6.jpeg"],
//   },
//   {
//     id: "videos",
//     type: "video",
//     title: "🎥 Watch Fun",
//     cover: "/photos/pic3.jpeg",
//     items: [
//       "/videos/video1.mp4",
//       "/videos/video2.mp4",
//       "/videos/video3.mp4",
//     ],
//   },
// ];

// export default function GraduationSite() {
//   const [selectedCategory, setSelectedCategory] = useState(null);
//   const [selectedItem, setSelectedItem] = useState(null);
//   const [likes, setLikes] = useState({});
//   const [isPlayingMusic, setIsPlayingMusic] = useState(true);

//   const audioRef = useRef(null);

//   useEffect(() => {
//     confetti({ particleCount: 150, spread: 90, origin: { y: 0.6 } });
//   }, []);

//   const toggleLike = (src) => {
//     setLikes((prev) => ({
//       ...prev,
//       [src]: !prev[src],
//     }));
//   };

//   const toggleMusic = () => {
//     if (!audioRef.current) return;
//     if (isPlayingMusic) {
//       audioRef.current.pause();
//     } else {
//       audioRef.current.play();
//     }
//     setIsPlayingMusic(!isPlayingMusic);
//   };

//   // swipe support
//   let touchStartX = 0;
//   let touchEndX = 0;

//   const handleTouchStart = (e) => {
//     touchStartX = e.changedTouches[0].screenX;
//   };

//   const handleTouchEnd = (e) => {
//     touchEndX = e.changedTouches[0].screenX;
//     if (touchStartX - touchEndX > 50) setSelectedItem(null);
//   };

//   return (
//     <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200">

//       {/* MUSIC */}
//       <audio ref={audioRef} autoPlay loop>
//         <source src="/music/graduation.mp3" type="audio/mp3" />
//       </audio>

//       {/* MUSIC CONTROL */}
//       <button
//         onClick={toggleMusic}
//         className="fixed top-5 right-5 z-50 bg-purple-600 text-white px-4 py-2 rounded-full shadow"
//       >
//         {isPlayingMusic ? "🔊 Music On" : "🔇 Music Off"}
//       </button>

//       {/* HEADER */}
//       <header className="text-center py-10">
//         <h1 className="text-5xl font-bold">🎓 Mohamed A.D. Gbla</h1>
//         <p>Bachelor of Computer Science</p>
//         <div className="mt-6 flex gap-4 justify-center">
//   <a
//     href="/cv/cv.pdf"
//     target="_blank"
//     className="px-5 py-2 rounded-xl bg-gray-800 text-white"
//   >
//     👁 View CV
//   </a>

//   {/* <a
//     href="/cv/cv.pdf"
//     download
//     className="px-5 py-2 rounded-xl bg-purple-600 text-white"
//   >
//      Download CV
//   </a> */}
// </div>
//       </header>

//       {/* ================= */}
//       {/* CARDS */}
//       {/* ================= */}
//       <AnimatePresence mode="wait">
//         {!selectedCategory && (
//           <motion.div
//             key="cards"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 px-6"
//           >
//             {categories.map((cat) => (
//               <motion.div
//                 key={cat.id}
//                 whileHover={{ scale: 1.05 }}
//                 onClick={() => setSelectedCategory(cat)}
//                 className="cursor-pointer rounded-xl overflow-hidden shadow"
//               >
//                 <img src={cat.cover} className="h-40 w-full object-cover" />
//                 <div className="p-3 text-center bg-white dark:bg-gray-800">
//                   {cat.title}
//                 </div>
//               </motion.div>
//             ))}
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* ================= */}
//       {/* GALLERY */}
//       {/* ================= */}
//       <AnimatePresence mode="wait">
//         {selectedCategory && (
//           <motion.div
//             key="gallery"
//             initial={{ x: 100, opacity: 0 }}
//             animate={{ x: 0, opacity: 1 }}
//             exit={{ x: -100, opacity: 0 }}
//             className="px-6"
//           >
//             <button
//               onClick={() => setSelectedCategory(null)}
//               className="mb-4 bg-gray-700 text-white px-4 py-2 rounded"
//             >
//               ← Back
//             </button>

//             <h2 className="text-2xl mb-6 text-center">
//               {selectedCategory.title}
//             </h2>

//             <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
//               {selectedCategory.items.map((src, i) => (
//                 <div
//                   key={i}
//                   className="rounded-xl overflow-hidden shadow bg-white dark:bg-gray-800"
//                 >
//                   {/* IMAGE */}
//                   {selectedCategory.type === "image" && (
//                     <img
//                       src={src}
//                       onClick={() =>
//                         setSelectedItem({ src, type: "image" })
//                       }
//                       className="cursor-pointer"
//                     />
//                   )}

//                   {/* VIDEO */}
//                   {selectedCategory.type === "video" && (
//                     <VideoPlayer src={src} onOpen={() =>
//                       setSelectedItem({ src, type: "video" })
//                     } />
//                   )}

//                   {/* LIKE */}
//                   <div className="p-2 flex justify-between items-center">
//                     <button onClick={() => toggleLike(src)}>
//                       {likes[src] ? "❤️ Liked" : "🤍 Like"}
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* ================= */}
//       {/* MODAL */}
//       {/* ================= */}
//       <AnimatePresence>
//         {selectedItem && (
//           <motion.div
//             className="fixed inset-0 bg-black/80 flex items-center justify-center"
//             onClick={() => setSelectedItem(null)}
//             onTouchStart={handleTouchStart}
//             onTouchEnd={handleTouchEnd}
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//           >
//             {selectedItem.type === "image" ? (
//               <img
//                 src={selectedItem.src}
//                 className="max-h-[90vh] rounded"
//               />
//             ) : (
//               <video
//                 src={selectedItem.src}
//                 controls
//                 autoPlay
//                 className="max-h-[90vh]"
//               />
//             )}
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }

// /* ========================= */
// /* CUSTOM VIDEO PLAYER */
// /* ========================= */
// function VideoPlayer({ src, onOpen }) {
//   const videoRef = useRef(null);
//   const [playing, setPlaying] = useState(false);

//   const togglePlay = () => {
//     if (!videoRef.current) return;
//     if (playing) {
//       videoRef.current.pause();
//     } else {
//       videoRef.current.play();
//     }
//     setPlaying(!playing);
//   };

//   return (
//     <div className="relative">
//       <video
//         ref={videoRef}
//         src={src}
//         className="w-full"
//         onClick={onOpen}
//       />

//       <button
//         onClick={togglePlay}
//         className="absolute inset-0 flex items-center justify-center text-white text-3xl bg-black/40"
//       >
//         {playing ? "⏸" : "▶️"}
//       </button>
//     </div>
//   );
// }



// footer added
import { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { motion, AnimatePresence } from "framer-motion";

const categories = [
  {
    id: "graduation",
    type: "image",
    title: "🎓 Graduation Day",
    cover: "/photos/pic1.jpeg",
    items: ["/photos/gra1.jpeg","/photos/gra2.jpeg", "/photos/gra3.jpeg", "/photos/gra4.jpeg","/photos/pic21.jpeg","/photos/pic22.jpeg","/photos/pic1.jpeg", "/photos/pic2.jpeg", "/photos/pic3.jpeg",  ],
  },
  {
    id: "friends",
    type: "image",
    title: "👯 Best Friends",
    cover: "/photos/pic2.jpeg",
    items: ["/photos/pic5.jpeg","/photos/pic4.jpeg","/photos/pic17.jpeg", "/photos/pic18.jpeg", "/photos/pic19.jpeg","/photos/pic21.jpeg","/photos/pic22.jpeg", "/photos/pic6.jpeg", "/photos/pic7.jpeg","/photos/pic8.jpeg","/photos/pic2.jpeg", "/photos/pic4.jpeg", "/photos/pic5.jpeg"],
  },
  {
    id: "family",
    type: "image",
    title: "❤️ Family Love",
    cover: "/photos/pic4.jpeg",
    items: ["/photos/pic9.jpeg","/photos/pic10.jpeg","/photos/pic11.jpeg","/photos/pic12.jpeg","/photos/pic13.jpeg","/photos/pic14.jpeg","/photos/pic15.jpeg","/photos/pic4.jpeg", "/photos/pic5.jpeg", "/photos/pic6.jpeg"],
  },
  {
    id: "others",
    type: "image",
    title: "🎉 Other Moments",
    cover: "/photos/pic5.jpeg",
    items: ["/photos/pic22.jpeg", "/photos/pic23.jpeg"],
  },
  {
    id: "videos",
    type: "video",
    title: "🎥 Watch Fun",
    cover: "/photos/pic20.jpeg",
    items: [
      "/videos/video4.mp4",
      "/videos/video1.mp4",
      "/videos/video3.mp4",
      "/videos/video2.mp4",
      "/videos/video5.mp4",
    ],
  },
];

export default function GraduationSite() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const [likes, setLikes] = useState({});
  const [isPlayingMusic, setIsPlayingMusic] = useState(true);

  const audioRef = useRef(null);

  useEffect(() => {
    confetti({ particleCount: 150, spread: 90, origin: { y: 0.6 } });
  }, []);

  const toggleLike = (src) => {
    setLikes((prev) => ({
      ...prev,
      [src]: !prev[src],
    }));
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlayingMusic) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlayingMusic(!isPlayingMusic);
  };

  let touchStartX = 0;
  let touchEndX = 0;

  const handleTouchStart = (e) => {
    touchStartX = e.changedTouches[0].screenX;
  };

  const handleTouchEnd = (e) => {
    touchEndX = e.changedTouches[0].screenX;
    if (touchStartX - touchEndX > 50) setSelectedItem(null);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200">

      {/* MUSIC */}
      <audio ref={audioRef} autoPlay loop>
        <source src="/music/graduation.mp3" type="audio/mp3" />
      </audio>

      {/* MUSIC CONTROL */}
      <button
        onClick={toggleMusic}
        className="fixed top-5 right-5 z-50 bg-purple-600 text-white px-4 py-2 rounded-full shadow"
      >
        {isPlayingMusic ? "🔊 Music On" : "🔇 Music Off"}
      </button>

      {/* HEADER */}
      <header className="text-center py-10">
        <h1 className="text-5xl font-bold">🎓 Mohamed A.D. Gbla</h1>
        <p>Bachelor of Computer Science</p>

        <div className="mt-6 flex gap-4 justify-center">
          <a
            href="/cv/cv.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 rounded-xl bg-gray-800 text-white"
          >
            👁 View CV
          </a>
        </div>
      </header>

      {/* CARDS */}
      <AnimatePresence mode="wait">
        {!selectedCategory && (
          <motion.div
            key="cards"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 px-6"
          >
            {categories.map((cat) => (
              <motion.div
                key={cat.id}
                whileHover={{ scale: 1.05 }}
                onClick={() => setSelectedCategory(cat)}
                className="cursor-pointer rounded-xl overflow-hidden shadow"
              >
                <img src={cat.cover} className="h-40 w-full object-cover" />
                <div className="p-3 text-center bg-white dark:bg-gray-800">
                  {cat.title}
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* GALLERY */}
      <AnimatePresence mode="wait">
        {selectedCategory && (
          <motion.div
            key="gallery"
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -100, opacity: 0 }}
            className="px-6"
          >
            <button
              onClick={() => setSelectedCategory(null)}
              className="mb-4 bg-gray-700 text-white px-4 py-2 rounded"
            >
              ← Back
            </button>

            <h2 className="text-2xl mb-6 text-center">
              {selectedCategory.title}
            </h2>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
              {selectedCategory.items.map((src, i) => (
                <div
                  key={i}
                  className="rounded-xl overflow-hidden shadow bg-white dark:bg-gray-800"
                >
                  {selectedCategory.type === "image" && (
                    <img
                      src={src}
                      onClick={() =>
                        setSelectedItem({ src, type: "image" })
                      }
                      className="cursor-pointer"
                    />
                  )}

                  {selectedCategory.type === "video" && (
                    <VideoPlayer
                      src={src}
                      onOpen={() =>
                        setSelectedItem({ src, type: "video" })
                      }
                    />
                  )}

                  <div className="p-2 flex justify-between items-center">
                    <button onClick={() => toggleLike(src)}>
                      {likes[src] ? "❤️ Liked" : "🤍 Like"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            className="fixed inset-0 bg-black/80 flex items-center justify-center"
            onClick={() => setSelectedItem(null)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {selectedItem.type === "image" ? (
              <img src={selectedItem.src} className="max-h-[90vh] rounded" />
            ) : (
              <video
                src={selectedItem.src}
                controls
                autoPlay
                className="max-h-[90vh]"
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= FOOTER ================= */}
      <footer className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 mt-20">
        <div className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8 text-center md:text-left">

          <div>
            <h3 className="font-bold text-lg mb-2">🎓 Mohamed A.D. Gbla</h3>
            <p className="text-sm opacity-80">
              Bachelor of Computer Science graduate passionate about technology,
              creativity, and building impactful digital experiences.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-2">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
                  Home
                </button>
              </li>
              <li>
                <a href="/cv/cv.pdf" target="_blank" rel="noopener noreferrer">
                  View CV
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-2">Contact</h3>
            <p className="text-sm">📧 mohamedadgbla2000@email.com</p>
            <p className="text-sm">📍 Sierra Leone</p>
          </div>
        </div>

        <div className="text-center text-sm py-4 border-t border-gray-300 dark:border-gray-700">
          © {new Date().getFullYear()} Mohamed A.D. Gbla. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

/* VIDEO PLAYER */
function VideoPlayer({ src, onOpen }) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (playing) videoRef.current.pause();
    else videoRef.current.play();
    setPlaying(!playing);
  };

  return (
    <div className="relative">
      <video ref={videoRef} src={src} className="w-full" onClick={onOpen} />
      <button
        onClick={togglePlay}
        className="absolute inset-0 flex items-center justify-center text-white text-3xl bg-black/40"
      >
        {playing ? "⏸" : "▶️"}
      </button>
    </div>
  );
}