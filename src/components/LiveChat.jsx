import { useEffect } from "react";

const LiveChat = () => {
  useEffect(() => {
    const s = document.createElement("script");
    s.src = "https://embed.tawk.to/687a4021f5f188191405d82d/1j0eol1d0";
    s.async = true;
    s.charset = "UTF-8";
    s.setAttribute("crossorigin", "*");
    document.body.appendChild(s);
  }, []);

  return null;          // Nothing to render in the DOM
};

export default LiveChat;
