"use client";
import Image from "next/image";
import { useState } from "react";
export default function ProductImage({src, alt, availability}: {src?: string; alt: string; availability?: string}) {
 const [failedSrc, setFailedSrc] = useState<string>();
 const placeholder = !src || failedSrc === src || availability === "out-of-stock";
 return <div className="relative w-full h-32 sm:h-36 overflow-hidden rounded-xl bg-gray-50"><Image src={placeholder ? "/toner-placeholder.svg" : src!} alt={placeholder ? `${alt} — representative toner image` : alt} fill className="object-contain p-2" sizes="(min-width: 1280px) 300px, (min-width: 768px) 40vw, 80vw" onError={() => { if (!placeholder) setFailedSrc(src); }} /></div>;
}
