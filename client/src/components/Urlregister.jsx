import React from "react";
import axios from "axios";
import { useState } from "react";
function UrlRegister() {
  const [longUrl, setLongUrl] = useState({ url: "" });
  const [shortUrl, setShortUrl] = useState("");
  const [directUrl, setDirectUrl] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:3000/url/register", {
        ...longUrl,
      });
      setShortUrl(response.data);
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
        <div className="bg-white shadow-lg rounded-lg p-8 max-w-md w-full">
          <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
            URL Shortener
          </h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Enter URL here..."
              value={longUrl.url}
              onChange={(e) => setLongUrl({ ...longUrl, url: e.target.value })}
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
              type="submit"
              className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-lg transition-colors"
            >
              Shorten URL
            </button>
          </form>

          {shortUrl && (
            <div className="mt-6 bg-gray-50 border border-gray-200 rounded-lg p-4 text-center">
              <p className="text-gray-700 mb-2">Your Short URL:</p>
              <a
                href={`http://localhost:3000/url/getOne/${shortUrl._id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 font-medium hover:underline break-all"
              >
                {shortUrl.ShortUrl}
              </a>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default UrlRegister;
