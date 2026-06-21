"use client";

export const htmlParser = (html: string) => {
  if (typeof window === "undefined") {
    return null;
  }

  const virtualDom = new window.DOMParser().parseFromString(html, "text/html");

  return virtualDom;
};
