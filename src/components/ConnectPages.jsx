/**
 * Finishes the magazine with Meenal's thank-you page and contact details.
 * The two pages share a desktop spread and turn individually on phones.
 */
import './ConnectPages.css'

const email = 'meenaljoshi2006@gmail.com'
const contacts = [
  { label: 'GitHub', detail: '@meenaljo2006', href: 'https://github.com/meenaljo2006' },
  { label: 'LinkedIn', detail: 'linkedin.com/in/meenaljoshi2006', href: 'https://www.linkedin.com/in/meenaljoshi2006/' },
  { label: 'Email', detail: email, href: 'mailto:' + email },
]

export function appendConnectPages(pages, chapter, mobile) {
  // Keep the blue page on the left, even if a previous chapter grows.
  if (!mobile && pages.length % 2 !== 0) {
    const previous = pages[pages.length - 1]
    pages.push({ kind: 'end', chapter: previous.chapter, part: -1, start: 0 })
  }

  pages.push(
    { kind: 'closing', chapter, part: 0, start: 0 },
    { kind: 'closing', chapter, part: 1, start: 0 },
  )
}

export function ConnectPage({ leaf, index, mobile, locked, goTo, headingRef,navigation}) {
  const isCover = leaf.part === 0
  const pageNumber = String(index + 1).padStart(2, '0')

  return (
    <>
      <div className={isCover ? 'ed-running ed-back-cover' : 'ed-running ed-contact-head'}>
        <span>{isCover ? 'The Personal Edition' : 'Let’s connect'}</span>
        <span>{isCover ? 'Back cover' : 'Contact'}</span>
      </div>

      <div className={isCover ? 'ed-window ed-goodbye' : 'ed-window ed-contact-page'}>
        {isCover ? (
          <>
            <h2 tabIndex={-1} ref={headingRef}>Thanks for <em>stopping by.</em></h2>
            <p>The best part? This edition is never quite finished. As I learn and build, these pages will grow with me.</p>
            <p className="ed-signature">Meenal<span>.</span></p>
            {mobile && (
              <nav className="ed-closing-nav" aria-label="Turn pages">
                <button type="button" disabled={locked} onClick={() => goTo(index - 1)}>Previous</button>
                <button type="button" disabled={locked} onClick={() => goTo(index + 1)}>Next</button>
              </nav>
            )}
          </>
        ) : (
          <>
            <h2 tabIndex={-1} ref={headingRef}>Until the <em>next page.</em></h2>
            <p>I’m interested in learning, research, and building meaningful technology.</p>

            <ul className="ed-contact-list">
              {contacts.map(({ label, detail, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={label === 'Email' ? undefined : '_blank'}
                    rel={label === 'Email' ? undefined : 'noopener noreferrer'}
                    tabIndex={locked ? -1 : undefined}
                  >
                    <strong>{label}</strong>
                    <span>{detail}</span>
                  </a>
                </li>
              ))}
            </ul>

            
          </>
        )}
      </div>

      <div className="ed-foot">
        {isCover ? (
          <div className="ed-folio">
            <span>Meenal Joshi</span>
            <span>{pageNumber}</span>
          </div>
        ) : (
          navigation
        )}
      </div>

    </>
  )
}
