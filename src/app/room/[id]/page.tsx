

"use client";

import { useParams } from "next/navigation";
import { useEffect, useRef } from "react";
import { ZegoUIKitPrebuilt } from "@zegocloud/zego-uikit-prebuilt";

export default function RoomPage() {
  const params = useParams();
  const meetingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const roomID = params?.id; // URL se id get ho rahi hai

    if (!roomID || Array.isArray(roomID)) return;

    const appID = 1405416516; // Apna Zego App ID
    const serverSecret = "66b52192fc6bf5f0929e73479a713dc9"; // Apna Server Secret

    // Har user ka unique ID, but roomID same for all
    const userID = String(Math.floor(Math.random() * 10000));

    const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
      appID,
      serverSecret,
      String(roomID), // SAME for all in this meeting
      userID,
      "Guest" + userID
    );

    const zp = ZegoUIKitPrebuilt.create(kitToken);
    zp.joinRoom({
      container: meetingRef.current!,
      sharedLinks: [
        {
          name: "Personal link",
          url: `${window.location.origin}/room/${roomID}`,
        },
      ],
      scenario: { mode: ZegoUIKitPrebuilt.GroupCall },
      maxUsers: 4, // 4 log max
      showScreenSharingButton: true,
    });
  }, [params]);

  return   <div>
    {/* Meeting container */}
  <div ref={meetingRef} style={{ width: "100%", height: "100vh" }}>
       <h1>Meeting Room</h1>
    </div>;

    
  
  </div> 
}
