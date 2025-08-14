// 'use client';

// import Button from '../shared/ui/Button';
// import { useState } from "react";
// import { useRouter } from "next/navigation";

// const Hero = () => {
//    const [code, setCode] = useState("");
//      const [joinLink, setJoinLink] = useState("");
//   const router = useRouter();

//     // Create new meeting
// const handleCreateMeeting = () => {
//   const roomID = Math.random().toString(36).substring(2, 8);
//   const meetingUrl = `${window.location.origin}/room/${roomID}`;

//   // Naye tab me open karo
//   window.open(meetingUrl, "_blank");
// };


//     // Join by link
//   const handleJoinByLink = () => {
//     try {
//       const url = new URL(joinLink); // Validate link
//       const pathParts = url.pathname.split("/");
//       const roomID = pathParts[pathParts.length - 1]; // Last part as ID

//       if (roomID) {
//         router.push(`/room/${roomID}`);
//       } else {
//         alert("Invalid link format");
//       }
//     } catch (error) {
//       alert("Please enter a valid meeting link");
//     }
//   };


//   return (
//     <section className="relative py-10 flex flex-col items-center">
//       <div className="container text-center flex flex-col items-center justify-center space-y-6 relative z-10">
//         <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[85px] text-dark-900 leading-tight">
//           Meeting with  <br className="hidden sm:block" />
//           <span className="text-dark-900">AI-Powered Recording</span>
//         </h1>

//         <p className="text-base sm:text-lg md:text-p text-neutral-800">
//           Effortlessly capture, transcribe, and analyze every meeting for <br className="hidden sm:block" />
//           improved productivity and clarity.
//         </p>

      

//          <div className="flex items-center gap-3 p-4">
//         <Button onClick={handleCreateMeeting}>Start 30 days free trial</Button>

//       {/* Input box */}
//       <input
//         type="text"
//         placeholder="Enter a code or link"
//        value={joinLink}
//         onChange={(e) => setJoinLink(e.target.value)}
//         className="border rounded-lg px-4 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
//       />

//       {/* Join button */}
//       <button
//         className={`px-4 py-2 rounded-lg font-medium ${
//           code.trim()
//             ? "text-blue-600 hover:bg-blue-100"
//             : "text-gray-400 cursor-not-allowed"
//         }`}
//         disabled={!code.trim()}
//       >
//         Join
//       </button>
//     </div>
//       </div>

//       {/* 💥 Gradient Background Behind Video */}
//       <div className="absolute inset-0 z-0 pointer-events-none">
//         <div className="custom-glow-gradient"/>
//       </div>

//       {/* 📹 Video Content */}
//       <div className="relative w-full mt-4.5 px-4 sm:px-6 lg:px-8 z-10">
//         <iframe
//           src="https://www.youtube.com/embed/rarYIUnuGa0?autoplay=1&mute=1&controls=1&rel=0"
//           title="YouTube video player"
//           allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
//           referrerPolicy="strict-origin-when-cross-origin"
//           allowFullScreen
//           className="w-[1540px] mx-auto h-[520px] sm:h-[600px] mt-10 md:h-[720px] lg:h-[800px] xl:h-[700px] rounded-3xl relative z-10"
//         />
//       </div>
//     </section>
//   );
// };

// export default Hero;




'use client';

import Button from '../shared/ui/Button';
import { useState } from "react";

const Hero = () => {
  const [joinLink, setJoinLink] = useState("");

  // Create new meeting
  const handleCreateMeeting = () => {
    const roomID = Math.random().toString(36).substring(2, 8);
    const meetingUrl = `${window.location.origin}/room/${roomID}`;

    // Naye tab me open karo
    window.open(meetingUrl, "_blank");
  };

  // Join by link
  const handleJoinByLink = () => {
    try {
      const url = new URL(joinLink.trim()); // Validate link
      window.open(url.href, "_blank"); // direct open in new tab
    } catch (error) {
      alert("Please enter a valid meeting link");
    }
  };

  return (
    <section className="relative py-10 flex flex-col items-center">
      <div className="container text-center flex flex-col items-center justify-center space-y-6 relative z-10">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[85px] text-dark-900 leading-tight">
          Meeting with <br className="hidden sm:block" />
          <span className="text-dark-900">AI-Powered Recording</span>
        </h1>

        <p className="text-base sm:text-lg md:text-p text-neutral-800">
          Effortlessly capture, transcribe, and analyze every meeting for <br className="hidden sm:block" />
          improved productivity and clarity.
        </p>

        <div className="flex items-center gap-3 p-4">
          <Button onClick={handleCreateMeeting}>Start 30 days free trial</Button>

          {/* Input box */}
          <input
            type="text"
            placeholder="Enter a code or link"
            value={joinLink}
            onChange={(e) => setJoinLink(e.target.value)}
            className="border rounded-lg px-4 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Join button */}
          <button
            onClick={handleJoinByLink}
            className={`px-4 py-2 rounded-lg font-medium ${
              joinLink.trim()
                ? "text-blue-600 hover:bg-blue-100"
                : "text-gray-400 cursor-not-allowed"
            }`}
            disabled={!joinLink.trim()}
          >
            Join
          </button>
        </div>
      </div>

      {/* 💥 Gradient Background Behind Video */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="custom-glow-gradient"/>
      </div>

      {/* 📹 Video Content */}
      <div className="relative w-full mt-4.5 px-4 sm:px-6 lg:px-8 z-10">
        <iframe
          src="https://www.youtube.com/embed/rarYIUnuGa0?autoplay=1&mute=1&controls=1&rel=0"
          title="YouTube video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="w-[1540px] mx-auto h-[520px] sm:h-[600px] mt-10 md:h-[720px] lg:h-[800px] xl:h-[700px] rounded-3xl relative z-10"
        />
      </div>
    </section>
  );
};

export default Hero;
   