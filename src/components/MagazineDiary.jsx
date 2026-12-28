/**
 * Displays the portfolio as a magazine with an index and chapters.
 * Splits long stories across pages and supports page turns through
 * buttons, keyboard arrows, and mobile swipes.
 */

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import portrait from '../assets/meenal.webp'
import './Magazine.css'
import './MagazineDesk.css'
import './MagazineFlip.css'
import './MagazineDiary.css'
import SelectedWork, { projectStories } from './SelectedWork'
import { experienceStories } from './experienceStories'
import { learningStories } from './learningStories'
import { ConnectPage, appendConnectPages } from './ConnectPages'

const chapters = [
  { key: 'Inside this edition.', title: 'Contents' },
  { key: 'About me', title: 'Behind the pages', description: 'Get to know me' },
  { key: 'Education', title: 'Education & skills', description: 'My academic background and toolkit' },
  { key: 'Projects', title: 'Selected work', description: 'Projects and practical explorations' },
  { key: 'Experience', title: 'Experience', description: 'Roles and responsibilities' },
  { key: 'Learnings', title: 'Learnings', description: 'What I learned, what I tried' },
  { key: 'Connect', title: "Let’s connect", description: 'Contact and professional links' },
]

const github = 'https://github.com/meenaljo2006'
const numberText = n => String(n).padStart(2, '0')

function useMedia(query) {
  const [matches, setMatches] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia(query).matches
  )

  useEffect(() => {
    const media = window.matchMedia(query)
    const update = () => setMatches(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [query])

  return matches
}

function RunningHead({ label }) {
  return (
    <div className="ed-running">
      <span>The Personal Edition</span>
      <span>{label}</span>
    </div>
  )
}

function OpeningPage({ headingRef }) {
  return (
    <>
      <h1 className="ed-masthead" ref={headingRef} tabIndex={-1}>MEENAL<span>.</span></h1>
      <p className="ed-kicker">Data · Web · Code · Intelligence</p>
      <figure className="ed-portrait">
        <img src={portrait} alt="Meenal Joshi" width="734" height="1002" />
        <figcaption>The art of <em>learning.</em></figcaption>
      </figure>
      <p className="ed-caption">A work in progress.</p>
    </>
  )
}

function Contents({ pages, goTo, locked, headingRef }) {
  return (
    <>
      <h1 className="ed-inside" tabIndex={-1} ref={headingRef}>
        Inside this <em>edition.</em>
      </h1>
      <p className="ed-intro">
        A personal collection of things I build, learn, and explore.
        Choose a chapter or turn the page.
      </p>
      <nav className="ed-contents" aria-label="Magazine contents">
        {chapters.slice(1).map((chapter, index) => (
          <button
            type="button"
            key={chapter.key}
            disabled={locked}
            onClick={() => goTo(index + 1)}
          >
            <span className="ed-number">{numberText(index + 1)}</span>
            <span className="ed-entry">
              <strong>{chapter.title}</strong>
              <small>{chapter.description}</small>
            </span>
            <span className="ed-arrow">
              {numberText(pages.findIndex(leaf => leaf.chapter === index + 1) + 1)}
            </span>
          </button>
        ))}
      </nav>
    </>
  )
}

function ExternalLink({ href, children }) {
  return (
    <a className="ed-link" href={href} target="_blank" rel="noopener noreferrer">
      {children} <span aria-hidden="true">↗</span>
    </a>
  )
}

const stories = {
  'About me': [
    {
      kicker: 'A little about me',
      heading: 'I’m Meenal Joshi.',
      lead: 'I’m a Computer Science & Engineering Student.',
      body: 'I started this magazine to keep the small discoveries that usually get lost between a notebook and a finished project.\n\nMy interest in software development led me to build full-stack web applications with the MERN stack, create REST APIs, and manage databases.\n\nMore recently, I’ve been exploring data analytics, machine learning, and AI through hands-on projects.\n\nI enjoy solving problems and turning ideas into something people can use.\n\nAlways curious to learn, build, and improve. 🚀',
    },
  ],
  Education: [
    {
      kicker: 'Academic background',
      heading: 'Education.',
      layout: 'education',
      lead: 'My academic journey so far.',
      body: [
        'B.Tech in Computer Science and Engineering · 2023–2027\nSpecialization in Data Science and Artificial Intelligence\nSRM University Delhi-NCR, Sonepat, Haryana, India\nCGPA: 8.91/10',
        'Senior Secondary (Class XII) · 2022–2023\nSt. Froebel Sr. Sec. School · 90%',
        'Secondary (Class X) · 2020–2021\nSt. Froebel Sr. Sec. School · 91%',
      ].join('\n\n'),
    },
    {
      heading: 'On my',
      accent: 'shelf.',
      books: [
        ['Languages', 'Java · Python · JavaScript'],
        ['Web development', 'HTML · CSS · React.js · Node.js · Express.js'],
        ['Data analytics', 'SQL · pandas · NumPy · Matplotlib · Power BI'],
        ['Machine learning', 'scikit-learn · Regression · Classification · Feature engineering'],
        ['AI applications', 'RAG · Embeddings · Semantic search · LLM API integration'],
        ['Databases', 'MySQL · MongoDB'],
      ],
      tools: 'Git · GitHub · Postman · Jupyter Notebook · VS Code',
    }
  ],
  Projects: projectStories,
  Experience: experienceStories,
  Learnings: learningStories,
}

function linksFor(chapter, story, linkedinUrl, learningUrl) {
  if (chapter.key === 'Experience') {
    return [
      { href: story.repo, text: 'GitHub' },
      { href: story.href, text: story.link },
    ].filter((link, index) =>
      link.href && link.text && (index === 0 || link.href !== story.repo)
    )
  }

  const links = []
  if (story.link) {
    const note = chapter.key === 'Learnings'
    links.push({
      href: note && learningUrl ? learningUrl : github,
      text: note ? (learningUrl ? 'Read the full note' : 'GitHub profile') : story.link,
    })
  }
  if (chapter.key === 'Connect' && story.link && linkedinUrl) {
    links.push({ href: linkedinUrl, text: 'LinkedIn' })
  }
  return links
}

function fitPrefix(text, fits) {
  if (!text || fits(text)) return text.length
  const chars = Array.from(text)
  let lo = 0
  let hi = chars.length
  while (lo + 1 < hi) {
    const mid = Math.floor((lo + hi) / 2)
    if (fits(chars.slice(0, mid).join(''))) lo = mid
    else hi = mid
  }
  const prefix = chars.slice(0, lo).join('')
  const boundary = prefix.search(/\s+\S*$/u)
  return boundary > 0 ? boundary + 1 : prefix.length
}


function measureStory(probe, page) {
  const parts = probe.querySelectorAll('[data-part]')
  const values = [
    page.story.kicker,
    page.story.heading,
    page.continued ? '' : page.story.lead,
    page.body,
    ...page.links.map(link => link.text + ' ↗'),
  ]
  parts.forEach((node, i) => {
    node.hidden = !values[i]
    node.textContent = values[i] || ''
  })
  const article = probe.querySelector('.ed-story')
  const available = probe.querySelector('.ed-window').clientHeight
  return article.getBoundingClientRect().height <= available - 2
}

function buildPages({ mobile, probe, linkedinUrl, learningUrl }) {
  const pages = [
    { kind: 'opening', chapter: 0, part: 0, start: 0 },
    { kind: 'contents', chapter: 0, part: 1, start: 0 },
  ]
  const canMeasure = probe && probe.querySelector('.ed-window').clientHeight > 0

  chapters.slice(1).forEach((chapter, i) => {
    const chapterNumber = i + 1
    if (chapter.key === 'Connect') {
      appendConnectPages(pages, chapterNumber, mobile)
      return
    }
    stories[chapter.key].forEach((story, part) => {
      if (story.visual) {
        pages.push({ kind: 'story', chapter: chapterNumber, part, start: 0, story })
        return
      }
      const text = story.body || ''
      const links = linksFor(chapter, story, linkedinUrl, learningUrl)
      let start = 0
      let continued = false

      do {
        const rest = text.slice(start)
        const page = {
          kind: 'story', chapter: chapterNumber, part, start, story,
          continued, body: rest, links,
        }
        if (canMeasure && !measureStory(probe, page)) {
          const length = fitPrefix(rest, body =>
            measureStory(probe, { ...page, body, links: [] })
          )
          if (length > 0) {
            page.body = rest.slice(0, length)
            page.links = []
          } else if (!continued && rest) {
            page.body = ''
            page.links = []
          }
        }
        pages.push(page)
        start += page.body.length
        continued = true
        if (start === text.length && page.links === links) break
      } while (true)
    })
  })

  if (!mobile && pages.length % 2) {
    const last = pages[pages.length - 1]
    pages.push({ kind: 'end', chapter: last.chapter, part: -1, start: 0 })
  }
  
  return pages
}

function Article({ leaf, headingRef }) {
  const { story, continued, body, links } = leaf
  const isExperience = chapters[leaf.chapter]?.key === 'Experience'
  const heading = (
    <h2 className="ed-heading" tabIndex={-1} ref={headingRef}>
      {story.heading}
    </h2>
  )
  if (story.visual) {
    return <SelectedWork project={story} headingRef={headingRef} />
  }
  return (
    <article className={'ed-story' + (continued ? ' ed-continued' : '')}>
      {story.kicker && <p className="ed-kicker">{story.kicker}</p>}
      {isExperience && links.length > 0 ? (
        <div className="ed-experience-heading">
          {heading}
          <div className="ed-experience-links">
            {links.map(link => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.text}
              </a>
            ))}
          </div>
        </div>
      ) : heading}

      {!continued && story.lead && <p className="ed-lead">{story.lead}</p>}
      {story.certificates && (
        <div className="ed-body ed-education ed-certificates">
          {story.certificates.map(cert => (
            <section key={cert.href} className="ed-qualification">
              <div className="ed-qualification-title">
                <strong>{cert.title}</strong>
                <span>{cert.date}</span>
              </div>

              <div className="ed-certificate-meta">
                <span>{cert.issuer}</span>
                {cert.href && (
                  <a
                    href={cert.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View certificate for ${cert.title}`}
                  >
                    View certificate
                  </a>
                )}
              </div>
            </section>
          ))}
        </div>
      )}

      {story.books && (
        <div className="ed-shelf">
          <ul aria-label="Technical skills">
            {story.books.map(([title, skills]) => (
              <li key={title}>
                <strong>{title}</strong>
                <span>{skills}</span>
              </li>
            ))}
          </ul>
          <p><strong>Tools</strong> {story.tools}</p>
        </div>
      )}
      
      {body && (story.layout === 'education' ? (
        <div className="ed-body ed-education">
          {body.split('\n\n').map(entry => {
            const [firstLine, ...details] = entry.split('\n')
            const [title, years] = firstLine.split(' · ')

            return (
              <section key={firstLine} className="ed-qualification">
                <div className="ed-qualification-title">
                  <strong>{title}</strong>
                  <span>{years}</span>
                </div>
                <div>{details.join('\n')}</div>
              </section>
            )
          })}
        </div>
      ) : (
        <p className="ed-body">{body}</p>
      ))}
      {!isExperience && links.map(link => (
        <ExternalLink key={link.href} href={link.href}>{link.text}</ExternalLink>
      ))}
    </article>
  )
}

function PageMeasure({ measureRef }) {
  return (
    <div className="magazine-right ed-paper ed-measure" aria-hidden="true" ref={measureRef}>
      <RunningHead label="Learnings" />
      <div className="ed-window">
        <div className="ed-story">
          <p data-part className="ed-kicker" />
          <h2 data-part className="ed-heading" />
          <p data-part className="ed-lead" />
          <p data-part className="ed-body" />
          <span data-part className="ed-link" />
          <span data-part className="ed-link" />
        </div>
      </div>
      <div className="ed-foot" />
    </div>
  )
}

function usePages({ mobile, linkedinUrl, learningUrl }) {
  const measureRef = useRef(null)
  const [pages, setPages] = useState(() => buildPages({ mobile, linkedinUrl, learningUrl }))

  useLayoutEffect(() => {
    const probe = measureRef.current
    if (!probe) return
    let active = true
    let frame = 0

    function layout() {
      if (active) setPages(buildPages({ mobile, probe, linkedinUrl, learningUrl }))
    }

    function schedule() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(layout)
    }

    layout()
    const resize = new ResizeObserver(schedule)
    resize.observe(probe.querySelector('.ed-window'))
    document.fonts?.ready.then(() => { if (active) schedule() })
    document.fonts?.addEventListener('loadingdone', schedule)
    return () => {
      active = false
      cancelAnimationFrame(frame)
      resize.disconnect()
      document.fonts?.removeEventListener('loadingdone', schedule)
    }
  }, [mobile, linkedinUrl, learningUrl])

  return { pages, measureRef }
}

function PageControls({ index, last, step, locked, goTo }) {
  const contents = step === 1 ? 1 : 0
  return (
    <nav className="ed-nav" aria-label="Turn pages">
      <button type="button" disabled={locked || index === 0} onClick={() => goTo(index - step)}>
        Previous
      </button>
      <button type="button" disabled={locked || index === contents} onClick={() => goTo(contents)}>
        Index
      </button>
      <button type="button" disabled={locked || index >= last} onClick={() => goTo(index + step)}>
        {index >= last ? 'End of edition' : 'Next'}
      </button>
    </nav>
  )
}

function DiaryPage({ leaf, pages, index, mobile, controls, copy, headingRef, goTo, openChapter, locked }) {
  const label = leaf.kind === 'opening' ? 'Vol. 01' : chapters[leaf.chapter].title
  const showNav = mobile || index % 2 === 1
  const titleRef = copy ? undefined : headingRef

  if (leaf.kind === 'closing') {
    return (
      <ConnectPage
        leaf={leaf}
        index={index}
        mobile={mobile}
        locked={locked}
        goTo={goTo}
        headingRef={titleRef}
        navigation={<PageControls {...controls} locked={locked} goTo={goTo} />}
      />
    )
  }

  return (
    <>
      <RunningHead label={label} />
      <div className="ed-window">
        {leaf.kind === 'opening' && <OpeningPage headingRef={titleRef} />}
        {leaf.kind === 'contents' && (
          <Contents pages={pages} goTo={openChapter} locked={locked} headingRef={titleRef} />
        )}
        {leaf.kind === 'story' && <Article leaf={leaf} headingRef={titleRef} />}
        {leaf.kind === 'end' && (
          <div className="ed-end">
            <button type="button" disabled={locked} onClick={() => goTo(0)}>
              {chapters[leaf.chapter + 1]?.title || 'Back to contents'} →
            </button>
          </div>
        )}
      </div>
      <div className="ed-foot">
        {showNav ? (
          <PageControls {...controls} locked={locked} goTo={goTo} />
        ) : (
          <div className="ed-folio">
            <span>{leaf.kind === 'opening'
              ? 'Projects, discoveries, and everything in between.'
              : 'Chapter ' + numberText(leaf.chapter)}</span>
            <span>{numberText(index + 1)}</span>
          </div>
        )}
      </div>
    </>
  )
}

function locate(pages, chapter, anchor) {
  const first = pages.findIndex(leaf => leaf.chapter === chapter)
  if (!anchor || anchor.chapter !== chapter) return Math.max(0, first)
  let pos = first
  pages.forEach((leaf, i) => {
    if (leaf.chapter === chapter && leaf.part === anchor.part && leaf.start <= anchor.start) pos = i
  })
  return Math.max(0, pos)
}

function MagazineDiary({ page, onSelect, linkedinUrl, learningUrl }) {
  const mobile = useMedia('(max-width: 700px)')
  const reduced = useMedia('(prefers-reduced-motion: reduce)')
  const { pages, measureRef } = usePages({ mobile, linkedinUrl, learningUrl })
  const chapter = Math.max(0, chapters.findIndex(item => item.key === page))
  const [anchor, setAnchor] = useState(null)
  const [opening, setOpening] = useState(() => !reduced)
  const [shown, setShown] = useState(0)
  const headingRef = useRef(null)
  const touch = useRef(null)
  const step = mobile ? 1 : 2
  const last = pages.length - step
  const target = Math.floor(locate(pages, chapter, anchor) / step) * step
  const current = Math.min(last, Math.floor(shown / step) * step)
  const turning = !opening && !reduced && current !== target
  const busy = opening || turning
  const forward = target > current
  const next = current + Math.sign(target - current) * step
  const duration = Math.abs(target - current) > step ? 300 : 540
  const base = reduced ? target : current
  const left = turning && !forward ? next : base
  const right = (turning && forward ? next : base) + 1
  const controls = { index: target, last, step }

  useEffect(() => {
    if (reduced) {
      setOpening(false)
      setShown(target)
    }
    if (!busy) {
      headingRef.current?.focus({ preventScroll: true })
      return
    }
    const timer = window.setTimeout(() => {
      if (opening) setOpening(false)
      else setShown(next)
    }, opening ? 1800 : duration + 140)
    return () => window.clearTimeout(timer)
  }, [opening, busy, reduced, target, next, duration])

  function goTo(index) {
    if (busy || index < 0 || index >= pages.length) return
    const nextLeaf = pages[index]
    setAnchor({ chapter: nextLeaf.chapter, part: nextLeaf.part, start: nextLeaf.start })
    if (nextLeaf.chapter !== chapter) onSelect(chapters[nextLeaf.chapter].key)
    if (mobile) window.scrollTo({ top: 0, behavior: 'instant' })
  }

  useEffect(() => {
    function handleKeyDown(event) {
      if (busy || event.repeat || event.defaultPrevented) return
      if (event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return
      if (event.target?.isContentEditable ||
          event.target?.closest?.('input, textarea, select')) return

      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault()
        goTo(target + (event.key === 'ArrowRight' ? step : -step))
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [busy, target, step, goTo])

  function openChapter(n) {
    goTo(pages.findIndex(leaf => leaf.chapter === n))
  }

  function handleAnimationEnd(event) {
    if (opening && ['turn-cover', 'mobile-cover'].includes(event.animationName)) setOpening(false)
    if (turning && ['flip-sheet', 'diary-phone-turn', 'diary-phone-back'].includes(event.animationName)) setShown(next)
  }

  function startTouch(event) {
    if (!mobile || busy || event.touches.length !== 1) return
    const point = event.touches[0]
    touch.current = { x: point.clientX, y: point.clientY }
  }

  function endTouch(event) {
    const start = touch.current
    touch.current = null
    if (!start || !mobile || busy) return
    const point = event.changedTouches[0]
    const dx = point.clientX - start.x
    const dy = point.clientY - start.y
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      goTo(target + (dx < 0 ? 1 : -1))
    }
  }

  function renderLeaf(index, copy = false) {
    const leaf = pages[index]
    if (!leaf) return null
    return (
      <DiaryPage
        leaf={leaf}
        pages={pages}
        index={index}
        mobile={mobile}
        controls={controls}
        copy={copy}
        locked={busy || copy}
        headingRef={mobile || index === target ? headingRef : undefined}
        goTo={goTo}
        openChapter={openChapter}
      />
    )
  }

  return (
    <div
      className={'magazine-reader edition-reader diary-reader'
        + (opening ? ' opening-cover' : '') + (turning ? ' turning-page' : '')}
      aria-busy={busy}
    >
      <div
        className="magazine-spread"
        onAnimationEnd={handleAnimationEnd}
        onTouchStart={startTouch}
        onTouchEnd={endTouch}
        onTouchCancel={() => { touch.current = null }}
      >
        <div className="magazine-leaf">
          <div className="magazine-left ed-paper">
            {renderLeaf(mobile ? (turning ? next : base) : left)}
          </div>
          {opening && (
            <div className="magazine-cover" aria-hidden="true">
              <p className="magazine-title">MEENAL.</p>
              <p className="magazine-edition">The Personal Edition</p>
            </div>
          )}
        </div>
        {!mobile && (
          <div className="magazine-right ed-paper">
            {renderLeaf(right)}
          </div>
        )}
        {turning && (
          <div
            key={current + '-' + next}
            className={'flip-sheet' + (forward ? '' : ' flip-backward')}
            style={{ '--flip-time': duration + 'ms' }}
            aria-hidden="true"
            inert
          >
            <div className="magazine-right ed-paper flip-face">
              {renderLeaf(mobile ? current : (forward ? current : next) + 1, true)}
            </div>
            {!mobile && (
              <div className="magazine-left ed-paper flip-reverse">
                {renderLeaf(forward ? next : current, true)}
              </div>
            )}
          </div>
        )}
      </div>
      <PageMeasure measureRef={measureRef} />
    </div>
  )
}

export default MagazineDiary
