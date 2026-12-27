/**
 * Renders one illustrated project per magazine page.
 * Edit the project descriptions, technology tags and optional URLs here.
 */
import './SelectedWork.css'

export const projectStories = [
  {
    heading: 'DevOnboard.ai',
    visual: 'repository',
    subtitle: <>Your first day in an <em>unfamiliar repo.</em></>,
    summary: 'I built DevOnboard.ai so developers can ask questions about a GitHub repository in plain English. It finds relevant code snippets and uses them to explain how the project works.',
    technologies: [
      ['Interface', 'React.js'],
      ['Backend', 'Node.js · Express.js · MongoDB'],
      ['Code search', 'LangChain · Gemini embeddings · Pinecone'],
      ['Answers', 'Gemini 2.5 Flash'],
    ],
    repo: 'https://github.com/meenaljo2006/DevOnboard.ai.git',
    demo: 'https://devonboardai.vercel.app/',
  },
  {
    heading: 'NagarDrishti',
    visual: 'complaint',
    subtitle: <>Reporting a street issue on <em>WhatsApp.</em></>,
    summary: 'I built NagarDrishti so residents can report civic issues via WhatsApp. The platform uses AI to verify reports and assess severity. It flags duplicates and routes complaints to the right municipal department, where officials use a dashboard to track each case through resolution.',
    technologies: [
        ['Interface', 'React.js'],
        ['Backend', 'Node.js · Express.js · MongoDB'],
        ['Verification', 'Python · FastAPI · CLIP · DistilBERT'],
        ['Messaging', 'Twilio WhatsApp API'],
    ],
    repo: 'https://github.com/meenaljo2006/NagarDrishti.git',
    demo: 'https://github.com/meenaljo2006/nagardrishti-frontend',
  },
  {
    heading: 'E-Commerce Delivery Intelligence',
    visual: 'delivery',
    subtitle: <>From past orders to <em>delivery risk.</em></>,
    summary: 'I analysed 96,395 orders and trained a model to flag delivery risks. I tested it on newer orders, then built a Power BI report and a Streamlit app for what-if analysis.',
    technologies: [
        ['Data analysis', 'SQL · DuckDB · pandas · NumPy'],
        ['Prediction', 'Python · scikit-learn · Logistic Regression'],
        ['Dashboard', 'Power BI'],
        ['Web app', 'Streamlit'],
    ],
    repo: 'https://github.com/meenaljo2006/Ecommerce_Delivery_Intelligence.git',
    demo: 'https://olist-delivery-intelligence.streamlit.app/',
  },
]

function RepositoryPreview() {
  return (
    <figure className="work-preview work-repository">
      <figcaption>
        <span className="work-dots" aria-hidden="true" />
        Repository context
      </figcaption>
      <div className="work-repo-layout">
        <div className="work-tree" aria-hidden="true">
          repo/<br />├ src/<br />│ └ routes/<br />└ README.md
        </div>
        <div className="work-query">
          <strong>Ask your repository</strong>
          <p>Where are the API routes defined?</p>
          <span>Start in <code>src/routes/</code></span>
        </div>
      </div>
    </figure>
  )
}

function ComplaintPreview() {
  return (
    <figure className="work-preview work-complaint">
      <figcaption>NagarDrishti · WhatsApp</figcaption>
      <div className="work-messages">
        <p>There’s a pothole near the main gate.</p>
        <p>Report received. We’ll check for similar reports nearby.</p>
      </div>
    </figure>
  )
}

function DeliveryPreview() {
  return (
    <figure className="work-preview work-delivery">
      <figcaption>
        <span>Delivery outcomes</span>
        <span>96,395 orders</span>
      </figcaption>
      <p className="work-metric"><strong>6.78%</strong> of orders were delayed</p>
      <div className="work-track" aria-hidden="true"><span /></div>
      <div className="work-totals">
        <span>89,862 on time</span>
        <span>6,533 delayed</span>
      </div>
    </figure>
  )
}

const previews = {
  repository: RepositoryPreview,
  complaint: ComplaintPreview,
  delivery: DeliveryPreview,
}

function ProjectTitle({ project }) {
  if (project.visual === 'repository') {
    return <>DevOnboard<span>.</span><em>ai</em></>
  }
  if (project.visual === 'complaint') {
    return <>Nagar<em>Drishti</em><span>.</span></>
  }
  if (project.visual === 'delivery') {
    return <>E-Commerce <em>Delivery Intelligence</em><span>.</span></>
  }
  return project.heading
}

export default function SelectedWork({ project, headingRef }) {
  const Preview = previews[project.visual]

  const links = [
    { href: project.repo, text: 'GitHub' },
    { href: project.demo, text: 'Live Demo' },
  ].filter(link => link.href)

  return (
    <article className="ed-work" data-project={project.visual}>
      <div className="work-heading">
        <h2 ref={headingRef} tabIndex={-1}>
          <ProjectTitle project={project} />
        </h2>

        {links.length > 0 && (
          <div className="work-links">
            {links.map(link => (
              <a
                key={link.text}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${link.text} · ${project.heading}`}
              >
                {link.text}
              </a>
            ))}
          </div>
        )}
      </div>

      {project.subtitle && (
        <h3 className="work-subtitle">{project.subtitle}</h3>
      )}

      {Preview && <Preview />}

      <p className="work-summary">{project.summary}</p>

      {project.technologies?.length > 0 ? (
        <table className="work-tech" aria-label="Technologies">
          <tbody>
            {project.technologies.map(([role, tools]) => (
              <tr key={role}>
                <th scope="row">{role}</th>
                <td>{tools}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : project.tags?.length > 0 ? (
        <ul className="work-tags" aria-label="Technologies">
          {project.tags.map(tag => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      ) : null}
    </article>
  )
}
