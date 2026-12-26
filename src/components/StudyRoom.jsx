import { useLayoutEffect, useRef, useState } from 'react'
import roomImage from '../assets/study-diorama-transparent.webp'
import portrait from '../assets/meenal.webp'
import './StudyRoom.css'

const objects = [
  {
    id: 'magazine', name: 'The magazine', text: 'Browse my entire portfolio',
    page: 'Inside this edition.', label: 'Magazine', x: '79%', y: '69.5%',
  },
  {
    id: 'laptop', name: 'Laptop', text: "What I've built",
    page: 'Projects', label: 'Projects', x: '60%', y: '41%',
  },
  {
    id: 'notebook', name: 'Notebook', text: "What I'm learning",
    page: 'Learnings', label: 'Learnings', x: '23.5%', y: '68%',
  },
  {
    id: 'bookshelf', name: 'Bookshelf', text: 'Education & skills',
    page: 'Education', label: 'Bookshelf', x: '23%', y: '35%',
  },
  {
    id: 'photo', name: 'Photo frame', text: 'A little about me',
    page: 'About me', label: 'About me', x: '49.5%', y: '31.5%',
  },
]

const MIN_ZOOM = 1
const MAX_ZOOM = 2
const ZOOM_STEP = 0.25

function StudyRoom({ onSelect }) {
  const [zoom, setZoom] = useState(MIN_ZOOM)
  const [active, setActive] = useState(null)
  const viewport = useRef(null)
  const center = useRef({ x: 0.5, y: 0.5 })

  const [isPanning, setIsPanning] = useState(false)
  const pan = useRef(null)
  const suppressClick = useRef(false)

  function startPan(event) {
    if (!event.isPrimary) return
    suppressClick.current = false

    // Keep native touch scrolling and regular clicks at the full-room view.
    if (zoom <= MIN_ZOOM || event.pointerType !== 'mouse' || event.button !== 0) return

    const box = event.currentTarget
    const pin = event.target.closest('.room-pin')
    pan.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      left: box.scrollLeft,
      top: box.scrollTop,
      moved: false,
    }

    // Capture on the original pin so a normal click can still open its chapter.
    if (pin) {
      pin.setPointerCapture(event.pointerId)
    } else {
      event.preventDefault()
      box.setPointerCapture(event.pointerId)
      setIsPanning(true)
    }
  }

  function movePan(event) {
    const start = pan.current
    if (!start || start.pointerId !== event.pointerId) return

    const dx = event.clientX - start.x
    const dy = event.clientY - start.y
    if (!start.moved && Math.hypot(dx, dy) < 5) return

    if (!start.moved) {
      start.moved = true
      suppressClick.current = true
      setIsPanning(true)
    }

    const box = event.currentTarget
    box.scrollLeft = start.left - dx
    box.scrollTop = start.top - dy
  }

  function endPan(event) {
    if (pan.current?.pointerId !== event.pointerId) return
    pan.current = null
    setIsPanning(false)
  }

  function preventDragClick(event) {
    // A drag ending on a pin must not open it. Keep keyboard clicks working.
    if (!suppressClick.current || event.detail === 0) return
    suppressClick.current = false
    event.preventDefault()
    event.stopPropagation()
  }

  function changeZoom(next) {
    const box = viewport.current
    if (!box || next === zoom) return

    // Keep the current view centered on the same part of the room.
    center.current = {
      x: (box.scrollLeft + box.clientWidth / 2) / box.scrollWidth,
      y: (box.scrollTop + box.clientHeight / 2) / box.scrollHeight,
    }
    setZoom(Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, next)))
  }

  useLayoutEffect(() => {
    const box = viewport.current
    if (!box) return

    box.scrollLeft = center.current.x * box.scrollWidth - box.clientWidth / 2
    box.scrollTop = center.current.y * box.scrollHeight - box.clientHeight / 2
  }, [zoom])

  function objectActions(item) {
    return {
      onClick: () => onSelect(item.page),
      onPointerEnter: () => setActive(item.id),
      onPointerLeave: () => setActive(null),
      onFocus: () => setActive(item.id),
      onBlur: () => setActive(null),
      'data-active': active === item.id,
    }
  }

  return (
    <section className="study-spread">
      <div className="study-intro">
        <p className="study-kicker">HELLO, I'M MEENAL</p>
        <h1>Welcome to <em>my study.</em></h1>
        <p className="study-description">
          My little corner of the internet. A space for projects,
          learning, and things I'm curious about.
        </p>
      </div>

      <div className="study-room">
        <div className="room-screen">
          <div
            ref={viewport}
            className="room-viewport"
            data-zoomed={zoom > MIN_ZOOM}
            data-panning={isPanning}
            onPointerDown={startPan}
            onPointerMove={movePan}
            onPointerUp={endPan}
            onPointerCancel={endPan}
            onLostPointerCapture={endPan}
            onClickCapture={preventDragClick}
            role="region"
            aria-label="Study room"
            tabIndex={zoom > MIN_ZOOM ? 0 : -1}
          >
            <div className="room-scene" style={{ width: zoom * 100 + '%' }}>
              <img
                src={roomImage}
                alt="A study with a bookshelf, laptop, notebook and blue magazine"
                width="1536"
                height="1024"
                draggable={false}
              />
              <span
                className="room-portrait"
                role="img"
                aria-label="Meenal Joshi"
                style={{ backgroundImage: 'url(' + portrait + ')' }}
              />
              {objects.map(item => (
                <button
                  key={item.id}
                  type="button"
                  className={'room-pin pin-' + item.id}
                  style={{ left: item.x, top: item.y }}
                  aria-label={item.name + ': ' + item.text}
                  {...objectActions(item)}
                >
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="room-zoom" role="group" aria-label="Room zoom">
            <button
              type="button"
              aria-label="Zoom out"
              title="Zoom out"
              disabled={zoom === MIN_ZOOM}
              onClick={() => changeZoom(zoom - ZOOM_STEP)}
            >−</button>
            <button
              type="button"
              aria-label="Zoom in"
              title="Zoom in"
              disabled={zoom === MAX_ZOOM}
              onClick={() => changeZoom(zoom + ZOOM_STEP)}
            >+</button>
            <button
              type="button"
              aria-label="Reset zoom"
              title="Reset view"
              disabled={zoom === MIN_ZOOM}
              onClick={() => changeZoom(MIN_ZOOM)}
            >↺</button>
          </div>
        </div>
      </div>

      <nav className="room-list" aria-label="Explore the room">
        <h2>EXPLORE THE ROOM</h2>
        {objects.map(item => (
          <button
            key={item.id}
            type="button"
            className={'room-card card-' + item.id}
            {...objectActions(item)}
          >
            <span className="object-icon" aria-hidden="true" />
            <span>
              <strong>{item.name}</strong>
              <small>{item.text}</small>
            </span>
            <span className="card-plus" aria-hidden="true">+</span>
          </button>
        ))}
      </nav>
    </section>
  )
}

export default StudyRoom
