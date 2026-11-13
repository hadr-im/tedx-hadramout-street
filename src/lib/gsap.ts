import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register plugins once, in one place. Import from '@/lib/gsap' everywhere else
// so registration is guaranteed before any animation runs.
gsap.registerPlugin(useGSAP, DrawSVGPlugin, ScrollTrigger)

export { DrawSVGPlugin, gsap, ScrollTrigger, useGSAP }
