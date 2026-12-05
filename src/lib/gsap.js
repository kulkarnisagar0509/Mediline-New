import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export { gsap, ScrollTrigger, useGSAP }

/** Shared easing language for the whole page. */
export const EASE = {
  out: 'power3.out',
  soft: 'power2.out',
  inOut: 'power2.inOut',
}