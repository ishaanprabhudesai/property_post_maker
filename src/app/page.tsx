"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  Download,
  MapPin,
  Phone,
  Mail,
  Sparkles,
  Building2,
  RefreshCw,
  Save,
  FolderOpen,
} from "lucide-react";

const BRAND = {
  name: "HAVEN & CO.",
  subtitle: "REALTY",
  phone: "+91 98765 43210",
  email: "hello@havenandco.in",
  website: "www.havenandco.in",
};

const DEFAULT_PROPERTY = {
  property: "4 BHK Luxury Villa, Ansal Golf City",
  location: "Sushant Golf City, Lucknow",
  price: "₹2.5 Cr onwards",
  highlights: "3000 sq.ft · Corner plot · Ready to move",
};

function splitHighlights(text: string) {
  return text
    .split(/[·•,|]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const propertyOptions = ["1 BHK", "2 BHK", "3 BHK", "4 BHK", "Luxury Villa"];
  const cityOptions = [
    "Mumbai",
    "Delhi",
    "Bengaluru",
    "Hyderabad",
    "Chennai",
    "Pune",
    "Kolkata",
    "Ahmedabad",
    "Jaipur",
    "Lucknow",
  ];
  const plotSizeOptions = ["500 sq.ft.", "1000 sq.ft.", "1500 sq.ft.", "2000 sq.ft.", "2500 sq.ft.", "3000 sq.ft."];
  const plotPositionOptions = ["East Facing", "West Facing", "North Facing", "South Facing", "Corner Plot"];
  const featureOptions = ["Ready to Move", "With Furniture"];

  const [property, setProperty] = useState("4 BHK");
  const [location, setLocation] = useState("Lucknow");
  const [priceValue, setPriceValue] = useState(250);
  const [selectedHighlights, setSelectedHighlights] = useState<string[]>([
    "3000 sq.ft.",
    "Corner Plot",
    "Ready to Move",
  ]);

  const [generated, setGenerated] = useState(true);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  const price = priceValue >= 100 ? `₹${(priceValue / 100).toFixed(2).replace(/\\.00$/, "")} Cr` : `₹${priceValue} Lakh`;
  const highlights = selectedHighlights.join(" · ");
  const highlightItems = selectedHighlights;

  function toggleHighlight(item: string) {
    setSelectedHighlights((current) =>
      current.includes(item)
        ? current.filter((highlight) => highlight !== item)
        : [...current, item]
    );
  }

  // Draw once on initial load so the preview isn't blank.
  // After that, the poster only redraws when the user clicks "Generate".
  useEffect(() => {
    drawPost();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function roundedRect(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    width: number,
    height: number,
    radius: number
  ) {
    ctx.beginPath();
    ctx.roundRect(x, y, width, height, radius);
  }

  function wrapText(
    ctx: CanvasRenderingContext2D,
    text: string,
    x: number,
    y: number,
    maxWidth: number,
    lineHeight: number
  ) {
    const words = text.split(" ");
    let line = "";
    let currentY = y;

    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + " ";
      const metrics = ctx.measureText(testLine);

      if (metrics.width > maxWidth && n > 0) {
        ctx.fillText(line.trim(), x, currentY);
        line = words[n] + " ";
        currentY += lineHeight;
      } else {
        line = testLine;
      }
    }

    ctx.fillText(line.trim(), x, currentY);

    return currentY;
  }

  function drawPost() {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    const W = 1080;
    const H = 1350;

    canvas.width = W;
    canvas.height = H;

    ctx.clearRect(0, 0, W, H);

    // --------------------------------------------------
    // Background
    // --------------------------------------------------

    const background = ctx.createLinearGradient(0, 0, W, H);

    background.addColorStop(0, "#101827");
    background.addColorStop(0.5, "#182438");
    background.addColorStop(1, "#0B111C");

    ctx.fillStyle = background;
    ctx.fillRect(0, 0, W, H);

    // Decorative circles

    ctx.globalAlpha = 0.12;

    ctx.fillStyle = "#D7B56D";

    ctx.beginPath();
    ctx.arc(930, 140, 220, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(80, 1240, 250, 0, Math.PI * 2);
    ctx.fill();

    ctx.globalAlpha = 1;

    // --------------------------------------------------
    // Top brand strip
    // --------------------------------------------------

    ctx.fillStyle = "#D7B56D";
    ctx.fillRect(0, 0, W, 12);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 42px Arial";

    ctx.fillText(BRAND.name, 70, 92);

    ctx.fillStyle = "#D7B56D";
    ctx.font = "600 20px Arial";

    ctx.letterSpacing = "5px";

    ctx.fillText(BRAND.subtitle, 73, 125);

    // --------------------------------------------------
    // Property badge
    // --------------------------------------------------

    ctx.fillStyle = "#D7B56D";
    roundedRect(ctx, 70, 190, 220, 55, 28);
    ctx.fill();

    ctx.fillStyle = "#101827";
    ctx.font = "700 22px Arial";
    ctx.fillText("PREMIUM PROPERTY", 95, 226);

    // --------------------------------------------------
    // Property title
    // --------------------------------------------------

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 58px Arial";

    let titleY = wrapText(
      ctx,
      property || "Your Property",
      70,
      335,
      900,
      72
    );

    // --------------------------------------------------
    // Location
    // --------------------------------------------------

    const locationY = titleY + 85;

    ctx.fillStyle = "#D7B56D";

    ctx.beginPath();
    ctx.arc(82, locationY - 8, 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#D4DAE4";
    ctx.font = "400 28px Arial";

    wrapText(
      ctx,
      location || "Property Location",
      110,
      locationY,
      850,
      40
    );

    // --------------------------------------------------
    // Price card
    // --------------------------------------------------

    const priceY = locationY + 100;

    ctx.fillStyle = "#FFFFFF";

    roundedRect(ctx, 70, priceY, 940, 170, 28);
    ctx.fill();

    ctx.fillStyle = "#6B7280";
    ctx.font = "600 20px Arial";
    ctx.fillText("ASKING PRICE", 105, priceY + 48);

    ctx.fillStyle = "#111827";
    ctx.font = "700 52px Arial";

    wrapText(
      ctx,
      price || "Price on request",
      105,
      priceY + 110,
      850,
      62
    );

    // --------------------------------------------------
    // Highlights
    // --------------------------------------------------

    const highlightsY = priceY + 220;

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 26px Arial";

    ctx.fillText("PROPERTY HIGHLIGHTS", 70, highlightsY);

    let cardX = 70;
    let cardY = highlightsY + 35;

    highlightItems.slice(0, 4).forEach((item) => {
      const cardWidth = 440;
      const cardHeight = 80;

      ctx.fillStyle = "rgba(255,255,255,0.08)";

      roundedRect(ctx, cardX, cardY, cardWidth, cardHeight, 18);
      ctx.fill();

      ctx.fillStyle = "#D7B56D";

      ctx.beginPath();
      ctx.arc(cardX + 30, cardY + 40, 7, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#F4F5F7";
      ctx.font = "500 24px Arial";

      wrapText(
        ctx,
        item,
        cardX + 55,
        cardY + 48,
        cardWidth - 75,
        30
      );

      if (cardX === 70) {
        cardX = 540;
      } else {
        cardX = 70;
        cardY += 100;
      }
    });

    // --------------------------------------------------
    // Bottom CTA
    // --------------------------------------------------

    const footerY = 1160;

    ctx.fillStyle = "#D7B56D";

    roundedRect(ctx, 70, footerY, 940, 2, 1);
    ctx.fill();

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 27px Arial";

    ctx.fillText("SCHEDULE A SITE VISIT", 70, footerY + 65);

    ctx.fillStyle = "#D4DAE4";
    ctx.font = "400 22px Arial";

    ctx.fillText(BRAND.phone, 70, footerY + 105);
    ctx.fillText(BRAND.email, 330, footerY + 105);

    ctx.fillStyle = "#9CA3AF";
    ctx.font = "400 18px Arial";

    ctx.fillText(BRAND.website, 70, footerY + 145);

    // --------------------------------------------------
    // Bottom branding
    // --------------------------------------------------

    ctx.textAlign = "right";

    ctx.fillStyle = "#D7B56D";
    ctx.font = "700 23px Arial";

    ctx.fillText(BRAND.name, 1010, footerY + 65);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "500 17px Arial";

    ctx.fillText("YOUR NEXT ADDRESS STARTS HERE", 1010, footerY + 98);

    ctx.textAlign = "left";
  }

  function generatePost() {
    if (!property || !location || selectedHighlights.length === 0) {
      alert("Please select a property, location and at least one highlight.");
      return;
    }

    setGenerated(false);

    setTimeout(() => {
      drawPost();
      setGenerated(true);
    }, 50);
  }

  function loadSample() {
    setProperty("4 BHK");
    setLocation("Lucknow");
    setPriceValue(250);
    setSelectedHighlights(["3000 sq.ft.", "Corner Plot", "Ready to Move"]);
  }

  async function downloadPost() {
    const canvas = canvasRef.current;

    if (!canvas) return;

    setIsDownloading(true);

    try {
      const link = document.createElement("a");

      link.download = "property-post.png";
      link.href = canvas.toDataURL("image/png");

      link.click();
    } finally {
      setTimeout(() => {
        setIsDownloading(false);
      }, 500);
    }
  }

  async function savePost() {
    const canvas = canvasRef.current;

    if (!canvas) return;

    if (!property || !location || selectedHighlights.length === 0) {
      alert("Please select a property, location and at least one highlight before saving.");
      return;
    }

    setIsSaving(true);
    setSaveMessage(null);

    try {
      const response = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          property,
          location,
          price,
          highlights: selectedHighlights,
          image: canvas.toDataURL("image/png"),
        }),
      });

      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        throw new Error(body.error || "Failed to save post.");
      }

      setSaveMessage("Saved!");
    } catch (error) {
      setSaveMessage(
        error instanceof Error ? error.message : "Failed to save post."
      );
    } finally {
      setIsSaving(false);
      setTimeout(() => setSaveMessage(null), 3000);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Header */}

      <header className="border-b border-white/10 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div>
            <div className="text-lg font-bold tracking-[0.2em]">
              HAVEN & CO.
            </div>

            <div className="text-xs tracking-[0.4em] text-amber-300">
              PROPERTY POST MAKER
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden text-right sm:block">
              <div className="text-sm text-slate-400">
                Professional property marketing
              </div>

              <div className="text-sm font-medium">
                Generate • Preview • Download
              </div>
            </div>

            <Link
              href="/posts"
              className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium transition hover:bg-white/10"
            >
              <FolderOpen size={16} />
              Saved Posts
            </Link>
          </div>
        </div>
      </header>

      {/* Main */}

      <section className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        <div className="mb-10 max-w-3xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-300/20 bg-amber-300/10 px-4 py-2 text-sm text-amber-200">
            <Sparkles size={16} />
            Automatic Property Post Maker
          </div>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Turn property details into a{" "}
            <span className="text-amber-300">ready-to-share post.</span>
          </h1>

          <p className="mt-4 text-lg leading-8 text-slate-400">
            Choose a few property details. The app automatically creates a
            professionally branded property post for Instagram, WhatsApp and
            social media.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[420px_1fr]">
          {/* Form */}

          <section className="h-fit rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl">
            <div className="mb-7">
              <h2 className="text-xl font-semibold">
                Property information
              </h2>

              <p className="mt-1 text-sm text-slate-400">
                Choose the property, city, price and highlights you want to feature.
              </p>
            </div>

            <div className="space-y-5">
              {/* Property */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-200">
                  Property & Type
                </label>
                <div className="relative">
                  <Building2
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                    size={18}
                  />
                  <select
                    value={property}
                    onChange={(e) => setProperty(e.target.value)}
                    className="w-full appearance-none rounded-2xl border border-white/10 bg-slate-900 px-11 py-4 text-sm outline-none transition focus:border-amber-300/60"
                  >
                    {propertyOptions.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Location */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-200">
                  Location
                </label>
                <div className="relative">
                  <MapPin
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                    size={18}
                  />
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full appearance-none rounded-2xl border border-white/10 bg-slate-900 px-11 py-4 text-sm outline-none transition focus:border-amber-300/60"
                  >
                    {cityOptions.map((city) => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Price Range */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="block text-sm font-medium text-slate-200">Price Range</label>
                  <span className="rounded-lg bg-amber-300/10 px-2.5 py-1 text-xs font-semibold text-amber-200">{price}</span>
                </div>
                <input
                  type="range"
                  min="40"
                  max="400"
                  step="5"
                  value={priceValue}
                  onChange={(e) => setPriceValue(Number(e.target.value))}
                  className="w-full accent-amber-300"
                />
                <div className="mt-1 flex justify-between text-xs text-slate-500">
                  <span>₹40 Lakh</span>
                  <span>₹4 Cr</span>
                </div>
              </div>

              {/* Highlight selectors */}
              <div>
                <div className="mb-3">
                  <label className="block text-sm font-medium text-slate-200">Property Highlights</label>
                  <p className="mt-1 text-xs text-slate-500">Select square boxes to add them automatically to the post.</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">Plot measurement</div>
                    <div className="grid grid-cols-3 gap-2">
                      {plotSizeOptions.map((option) => (
                        <button
                          type="button"
                          key={option}
                          onClick={() => toggleHighlight(option)}
                          aria-pressed={selectedHighlights.includes(option)}
                          className={`min-h-[64px] rounded-xl border px-2 py-2 text-xs font-semibold transition ${
                            selectedHighlights.includes(option)
                              ? "border-amber-300 bg-amber-300 text-slate-950 shadow-lg shadow-amber-300/10"
                              : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-amber-300/40 hover:bg-white/[0.07]"
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">Plot position</div>
                    <div className="grid grid-cols-2 gap-2">
                      {plotPositionOptions.map((option) => (
                        <button
                          type="button"
                          key={option}
                          onClick={() => toggleHighlight(option)}
                          aria-pressed={selectedHighlights.includes(option)}
                          className={`min-h-[58px] rounded-xl border px-2 py-2 text-xs font-semibold transition ${
                            selectedHighlights.includes(option)
                              ? "border-amber-300 bg-amber-300 text-slate-950 shadow-lg shadow-amber-300/10"
                              : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-amber-300/40 hover:bg-white/[0.07]"
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">Availability & furnishing</div>
                    <div className="grid grid-cols-2 gap-2">
                      {featureOptions.map((option) => (
                        <button
                          type="button"
                          key={option}
                          onClick={() => toggleHighlight(option)}
                          aria-pressed={selectedHighlights.includes(option)}
                          className={`min-h-[58px] rounded-xl border px-2 py-2 text-xs font-semibold transition ${
                            selectedHighlights.includes(option)
                              ? "border-amber-300 bg-amber-300 text-slate-950 shadow-lg shadow-amber-300/10"
                              : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-amber-300/40 hover:bg-white/[0.07]"
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-4 rounded-2xl border border-amber-300/15 bg-amber-300/5 p-3">
                  <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-amber-200/70">Selected highlights</div>
                  <div className="flex flex-wrap gap-2">
                    {selectedHighlights.length ? selectedHighlights.map((item) => (
                      <span key={item} className="rounded-full bg-amber-300 px-3 py-1.5 text-xs font-bold text-slate-950">
                        {item}
                      </span>
                    )) : (
                      <span className="text-xs text-slate-500">Choose a box above.</span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Buttons */}

            <div className="mt-7 grid grid-cols-2 gap-3">
              <button
                onClick={generatePost}
                className="flex items-center justify-center gap-2 rounded-2xl bg-amber-300 px-4 py-4 text-sm font-bold text-slate-950 transition hover:bg-amber-200"
              >
                <Sparkles size={17} />
                Generate
              </button>

              <button
                onClick={loadSample}
                className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm font-medium transition hover:bg-white/10"
              >
                <RefreshCw size={17} />
                Sample
              </button>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-3">
              <button
                onClick={downloadPost}
                disabled={isDownloading}
                className="flex items-center justify-center gap-2 rounded-2xl border border-amber-300/30 bg-amber-300/10 px-4 py-4 text-sm font-semibold text-amber-200 transition hover:bg-amber-300/20 disabled:opacity-50"
              >
                <Download size={18} />
                {isDownloading ? "Preparing..." : "Download"}
              </button>

              <button
                onClick={savePost}
                disabled={isSaving}
                className="flex items-center justify-center gap-2 rounded-2xl border border-emerald-300/30 bg-emerald-300/10 px-4 py-4 text-sm font-semibold text-emerald-200 transition hover:bg-emerald-300/20 disabled:opacity-50"
              >
                <Save size={18} />
                {isSaving ? "Saving..." : "Save Post"}
              </button>
            </div>

            {saveMessage && (
              <p className="mt-2 text-center text-xs text-slate-400">
                {saveMessage}
              </p>
            )}

            {/* Brand config */}

            <div className="mt-7 rounded-2xl border border-white/10 bg-black/20 p-4">
              <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
                Automatic branding
              </div>

              <div className="space-y-2 text-sm text-slate-300">
                <div className="font-semibold text-white">
                  {BRAND.name}
                </div>

                <div className="flex items-center gap-2">
                  <Phone size={14} />
                  {BRAND.phone}
                </div>

                <div className="flex items-center gap-2">
                  <Mail size={14} />
                  {BRAND.email}
                </div>
              </div>
            </div>
          </section>

          {/* Preview */}

          <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-4 sm:p-6">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold">Live preview</h2>

                <p className="mt-1 text-sm text-slate-400">
                  1080 × 1350 px • Instagram 4:5
                </p>
              </div>

              <div className="rounded-full bg-emerald-400/10 px-3 py-1.5 text-xs font-medium text-emerald-300">
                {generated ? "Ready" : "Updating"}
              </div>
            </div>

            <div className="flex justify-center rounded-3xl bg-slate-900 p-3 sm:p-8">
              <canvas
                ref={canvasRef}
                className="h-auto w-full max-w-[540px] rounded-2xl shadow-2xl"
              />
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-400">
                Instagram
              </span>

              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-400">
                WhatsApp
              </span>

              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-400">
                Facebook
              </span>

              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-400">
                PNG Export
              </span>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}