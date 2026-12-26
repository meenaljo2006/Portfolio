/**
 * Displays the portfolio header and the magazine toggle.
 * Lets visitors open the magazine or return to the study room.
 */

function StudioHeader({ isOpen, onToggle }) {
  return (
    <header className="studio-header">
      <span className="studio-logo">
        MEENAL<span>.</span>
      </span>

      <span className="edition-name">THE PERSONAL EDITION</span>

      <button
        type="button"
        className="magazine-button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls="magazine-preview"
      >
        {isOpen ? '← Back to study' : 'Open magazine'}
        <span className="book-icon" aria-hidden="true" />
      </button>
    </header>
  )
}

export default StudioHeader