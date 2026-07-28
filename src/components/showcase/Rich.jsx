/**
 * Renders a dictionary string that carries inline markup (<br/>, <em>, <strong>).
 *
 * The values come from a static, build-time dictionary bundled with the app —
 * never from user input or a network response — so injecting them is safe.
 */
export default function Rich({ html, as: Tag = 'span', className = '' }) {
  return <Tag className={className} dangerouslySetInnerHTML={{ __html: html }} />
}
