import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap, useGsap, MOTION_OK } from '../../lib/gsap';
import { ArrowRight } from './Icons';

/**
 * Slanted button that follows the cursor slightly (magnetic) on fine pointers.
 * - `to`   -> client-side route (react-router Link)
 * - `href` -> plain anchor (used for hash links, mailto, external URLs, so
 *             their original behaviour is untouched)
 * - neither -> <button>
 */
export default function Button({
  to,
  href,
  variant = 'primary',
  size,
  arrow = true,
  magnetic = true,
  className = '',
  children,
  ...rest
}) {
  const ref = useRef(null);

  useGsap((_, mm) => {
    if (!magnetic || !ref.current) return;
    mm.add(`${MOTION_OK} and (pointer: fine)`, () => {
      const el = ref.current;
      const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.5)' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.5)' });
      const move = (e) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - (r.left + r.width / 2)) * 0.18);
        yTo((e.clientY - (r.top + r.height / 2)) * 0.3);
      };
      const leave = () => { xTo(0); yTo(0); };
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerleave', leave);
      return () => {
        el.removeEventListener('pointermove', move);
        el.removeEventListener('pointerleave', leave);
      };
    });
  }, ref, [magnetic]);

  const cls = `btn btn-${variant} ${size === 'sm' ? 'btn-sm' : ''} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      {arrow && <ArrowRight className="btn-arrow w-4 h-4" />}
    </>
  );

  if (to) return <Link ref={ref} to={to} className={cls} {...rest}>{inner}</Link>;
  if (href !== undefined) return <a ref={ref} href={href} className={cls} {...rest}>{inner}</a>;
  return <button ref={ref} className={cls} {...rest}>{inner}</button>;
}
