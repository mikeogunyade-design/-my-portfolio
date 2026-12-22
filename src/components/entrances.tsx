"use client";
import {useEffect} from 'react';import {inView} from 'motion';
export function Entrances(){useEffect(()=>{const media=matchMedia('(prefers-reduced-motion: reduce)');if(media.matches)return;const stop=inView('.project',element=>{element.classList.add('diagram-play')},{amount:.35});return stop},[]);return null}
