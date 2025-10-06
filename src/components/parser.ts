"use client";
export const htmlParser = (html: string) => {
  const virtualDom = new DOMParser().parseFromString(html, "text/html");

  return virtualDom;
};
