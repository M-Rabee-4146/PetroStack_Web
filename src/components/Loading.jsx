import { motion } from 'framer-motion'
import mark from '../assets/logo-mark.png'

export default function Loading({ full = true }) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
      className={
        full
          ? 'fixed inset-0 z-50 flex flex-col items-center justify-center bg-paper'
          : 'flex w-full flex-col items-center justify-center p-12'
      }
      role="status"
      aria-live="polite"
      aria-label="Loading PetroStack"
    >
      <div className="relative grid size-14 place-items-center">
        <span
          className="absolute inset-0 animate-spin rounded-full border-2 border-rule border-t-crimson"
          aria-hidden="true"
        />
        <img src={mark} alt="" className="h-6 w-auto" />
      </div>
      <p className="mt-4 font-display text-xs font-semibold tracking-widest text-muted uppercase">PetroStack</p>
    </motion.div>
  )
}
