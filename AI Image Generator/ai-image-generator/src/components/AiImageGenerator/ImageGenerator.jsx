import React, { useRef, useState } from "react";
import "./ImageGenerator.css";
import default_image from "../Assests/default_image.svg";

const GEMINI_API_KEY = "AIzaSyCDklP19ML9UAvx5hbEnYCosM1LXKyUz1o"; // ⚠️ practice only

const ImageGenerator = () => {
  const [image_url, setImage_url] = useState("/");
  const inputRef = useRef(null);
    const[loading,setLoading] = useState(false);
const generateImage = async () => {
  if (!inputRef.current) return;   // ✅ FIX
    setLoading(true);
  const prompt = inputRef.current.value;
  if (!prompt.trim()) return;


    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text:
                    prompt +
                    ". Generate ONE image only. Square aspect ratio. High quality.",
                },
              ],
            },
          ],
        }),
      }
    );

    const data = await res.json();
    console.log(data);

    
    // 🚨 Handle Gemini errors
if (!res.ok) {
  console.error("Gemini error:", data.error);
  alert(data.error?.message || "Gemini request failed");
  return;
}

// 🚨 Defensive check
if (!data.candidates || !data.candidates.length) {
  alert("No image returned by Gemini");
  return;
}

// ✅ Safe to read image now
const parts = data.candidates[0].content.parts;
for (let part of parts) {
  if (part.inlineData) {
    setImage_url(`data:image/png;base64,${part.inlineData.data}`);
  }
}
setLoading(false);
  };

  return (
    <div className="ai-image-generator">
      <div className="header">
        AI Image <span>generator</span>
      </div>
      <div className="img-loading">
        <div className="image">
          <img
            src={image_url === "/" ? default_image : image_url}
            alt=""
          />
        </div>
        <div className="loading">
            <div className={loading?"loading-bar-full":"loading-bar"}></div>
            <div className={loading?"loading-text":"display-none"}>Loading....</div>
        </div>
      </div>

      <div className="search-box">
        <input
          type="text"
          ref={inputRef}
          className="search-input"
          placeholder="Describe What You Want To See"
        />
        <div className="generate-btn" onClick={generateImage}>
          Generate
        </div>
      </div>
    </div>
  );
};

export default ImageGenerator;
