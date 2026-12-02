"use client";
import React from "react";

// Mask lets the white SVG be recoloured with a background colour.
function Icon({
  href,
  label,
  src,
  size,
}: {
  href: string;
  label: string;
  src: string;
  size: string;
}) {
  const mask = `url(${src})`;
  return (
    <a href={href} aria-label={label} className="group">
      <span
        className={`block ${size} bg-white transition-colors group-hover:bg-yellow-200`}
        style={{
          maskImage: mask,
          WebkitMaskImage: mask,
          maskSize: "contain",
          WebkitMaskSize: "contain",
          maskRepeat: "no-repeat",
          WebkitMaskRepeat: "no-repeat",
          maskPosition: "center",
          WebkitMaskPosition: "center",
        }}
      />
    </a>
  );
}

export default function Nav() {
  return (
    <div className="mt-10 mb-10 md:mt-64 w-full md:w-80 shrink-0">
      <div className="flex flex-col items-center justify-between h-auto md:h-16">
        <div className="flex flex-col justify-center items-center py-2 text-m text-zinc-100">
          <span className="text-4xl font-bold text-white p-5 text-center">
            <a href="/" className="transition-colors hover:text-yellow-200">
              BENNY MANSELL{" "}
            </a>
          </span>
          <span className="flex flex-row items-center space-x-6">
            <Icon
              href="/photography"
              label="Photography"
              src="/photo.svg"
              size="w-8 h-8"
            />

            <Icon
              href="https://www.youtube.com/@BennyFranksss"
              label="YouTube"
              src="/youtube.svg"
              size="w-8 h-8"
            />
            <Icon
              href="https://www.linkedin.com/in/benny-mansell/"
              label="LinkedIn"
              src="/linkedin.svg"
              size="w-7 h-7"
            />
            <Icon
              href="mailto:bennymansell49@gmail.com"
              label="Email"
              src="/email.svg"
              size="w-8 h-8"
            />
          </span>
        </div>
        <div className="mt-5">
          <img
            src="/Images/website front page.jpg"
            alt="Main Page Photo"
            className="w-32 h-32 rounded-full object-cover scale-125"
          />
        </div>
      </div>
    </div>
  );
}
