'use client';

import { useEffect, useState } from 'react';
import { Image } from '../image';

const MOUSE_X_OFFSET = 57;
const MOUSE_Y_OFFSET = 41;

const CatGif = () => {
  const [scrollOffset, setScrollOffset] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [counter, setCounter] = useState(5);

  useEffect(() => {
    // Don't show on touchscreens and the location gets weird
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
      return () => {};
    }

    const onScroll = () => {
      setCounter(5);
      setScrollOffset(document.scrollingElement?.scrollTop ?? 0);
    };
    const onMouseMove = (e: MouseEvent) => {
      setCounter(5);
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    const onKeyDown = () => {
      setCounter(5);
    };

    document.addEventListener('scroll', onScroll);
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('keydown', onKeyDown);

    const interval = setInterval(() => {
      setCounter((time) => (time > 0 ? time - 1 : 0));
    }, 1000);

    return () => {
      clearInterval(interval);
      document.removeEventListener('scroll', onScroll);
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const shouldShow = !counter && !!mousePosition.y && !!mousePosition.x;
  const top = Math.max(0, scrollOffset + mousePosition.y - MOUSE_Y_OFFSET);
  const left = Math.max(0, mousePosition.x - MOUSE_X_OFFSET);

  return (
    <div
      style={{ top, left }}
      className={`absolute z-20 ${shouldShow ? 'opacity-100 transition-opacity duration-[3s]' : 'opacity-0 invisible'}`}
      aria-hidden="true"
    >
      <Image
        src="/images/cat.webp"
        alt=""
        className="justify-self-center w-[165px] h-[114px]"
        height={114}
        width={165}
      />
    </div>
  );
};

export default CatGif;
