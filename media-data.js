/* ==========================================================
   ELORA MEDIA: EDIT THIS FILE TO ADD CONTENT. No other code needed.
   Upload videos to YouTube (public or unlisted), then paste the ID
   (the part after v= in the link). Replace every YOUR_VIDEO_ID.
   ========================================================== */
window.ELORA_MEDIA = {

  /* LIVE STREAM: use ONE of these. Channel ID shows whatever you are streaming
     live right now. videoId pins one specific stream. Both empty = countdown. */
  live: {
    title: "ELORA Live: Next Broadcast",
    channelId: "",                 // e.g. "UCxxxxxxxxxxxxxxxxxxxxxx"
    videoId: "",                   // e.g. "dQw4w9WgXcQ"
    startsAt: "2026-12-20T18:00:00+03:00"
  },

  /* DOCUMENTARIES + LIVE REPLAYS.  type: "doc" | "live"
     members:true = viewers must be signed in to watch */
  items: [
    { type: "doc",  title: "Building ELORA: The Documentary", desc: "How a small team set out to build ethical AI.", date: "2026-11-10", duration: "24:10", youtube: "YOUR_VIDEO_ID", members: false },
    { type: "doc",  title: "Inside the ELORA Lab", desc: "A look at our research and engineering work.", date: "2026-10-02", duration: "12:45", youtube: "YOUR_VIDEO_ID", members: true },
    { type: "live", title: "Launch Event: Live Replay", desc: "Full replay of our launch stream.", date: "2026-09-18", duration: "1:02:30", youtube: "YOUR_VIDEO_ID", members: false }
  ],

  /* NEWS: link is optional */
  news: [
    { tag: "Announcement", title: "Replace this with your ELORA news", desc: "Short summary of the story, two lines is ideal.", date: "2026-11-28", link: "" },
    { tag: "Milestone",    title: "Another news headline goes here", desc: "Short summary of the story.", date: "2026-11-15", link: "" },
    { tag: "Event",        title: "Upcoming event or partnership", desc: "Short summary of the story.", date: "2026-11-01", link: "" }
  ]
};
