import { Link } from 'react-router-dom'
import summary from '../data/self-paced-summary.json'
import '../course.css'

export default function SelfPaced() {
  return <div className="course-syllabus cognita-offer">
    <section className="offer-hero" aria-labelledby="offer-title">
      <div>
        <p className="offer-kicker">APPLIED AI FOR EVERYDAY WORK / SELF-PACED</p>
        <h1 id="offer-title">Use AI at work. Know what to trust.</h1>
        <p className="offer-deck">Learn to turn a rough AI draft into work you can verify, explain, and confidently put your name on.</p>
        <div className="course-actions">
          <Link className="button offer-primary" to="/classroom/lesson">Try a free lesson</Link>
          <a className="button offer-secondary" href="#what-you-build">See what you’ll build</a>
        </div>
        <p className="offer-status">Try the sample without an account. Your practice stays in this browser. Enrollment and payment are not yet open.</p>
      </div>
      <figure className="offer-case">
        <figcaption><span>THE WORK</span><strong>Can you send this customer reply?</strong><small>Illustrative practice example</small></figcaption>
        <div className="offer-before"><b>AI DRAFT</b><p>“₱60 each, with free delivery tomorrow.”</p></div>
        <div className="offer-after"><b>CHECKED AGAINST THE SOURCE</b><p>“₱80 po each. Message us to check stock for Saturday pickup.”</p></div>
        <p className="offer-case-note">The price changed. The unsupported promise came out.</p>
      </figure>
    </section>
    <dl className="offer-stats" aria-label="Course at a glance">
      <div><dt>16</dt><dd>short lessons</dd></div>
      <div><dt>7</dt><dd>portfolio outputs</dd></div>
      <div><dt>1</dt><dd>final project</dd></div>
      <div><dt>4–6</dt><dd>weeks, at your pace</dd></div>
    </dl>
    <section className="offer-section" id="what-you-build" aria-labelledby="build-title">
      <p className="section-label">WHAT YOU’LL BUILD</p>
      <h2 id="build-title">Leave with work you can explain.</h2>
      <p>For professionals, freelancers, and small-business owners who need AI to help with real work, without handing it their judgment or private information.</p>
      <div className="offer-outcomes">
        <article><span>01 / BEFORE YOU DRAFT</span><h3>A safer brief</h3><p>Define the task, choose what’s safe to share, and tell the tool what not to invent.</p></article>
        <article><span>02 / BEFORE YOU SEND</span><h3>A checked draft</h3><p>Verify important facts and adapt a message for two channels without changing its meaning.</p></article>
        <article><span>03 / BEFORE YOU REPEAT</span><h3>A workflow you can defend</h3><p>Build a repeatable workflow for one task and show where a person still needs to decide.</p></article>
      </div>
    </section>
    <section className="offer-section" aria-labelledby="pace-title">
      <p className="section-label">HOW IT WORKS</p>
      <h2 id="pace-title">Read. Try. Check. Build.</h2>
      <p>Set aside about {summary.hours} hours across four to six weeks, excluding review wait and extra revisions. Lessons are text-first and phone-friendly. Use English, Filipino, or Taglish when it helps you explain your work.</p>
      <p>The free sample lets you try the format. The planned course adds worksheets, practice checks, portfolio work, and a capstone. Finishing a quiz is not the same as demonstrating competence.</p>
      <details className="offer-syllabus"><summary>See the eight units</summary>
        <div className="course-grid">{summary.units.map((unit, i) => <article key={unit.id}><span>UNIT {String(i+1).padStart(2,'0')}</span><h3>{unit.title}</h3><p><strong>You produce:</strong> {unit.output}</p></article>)}</div>
        <div className="course-actions"><a className="button button--ghost" href="/resources/cognita-self-paced-syllabus.md" download>Download syllabus</a></div>
      </details>
    </section>
    <section className="offer-section offer-next" aria-labelledby="next-title">
      <p className="section-label">NEXT STEP</p>
      <h2 id="next-title">Try the work before you decide.</h2>
      <p>When admissions open, you’ll apply first. Approved applicants take the Cognita Entrance Examination (CEE). Placement determines eligible programs before you review access terms, price, and payment.</p>
      <div className="course-actions"><Link className="button" to="/classroom/lesson">Try a free lesson</Link><Link className="button button--ghost" to="/cee">See how admissions works</Link><Link className="button button--ghost" to="/contact?topic=self-paced">Ask about future intake</Link></div>
      <p>Private, non-degree professional training. No payment is accepted through this preview.</p>
    </section>
  </div>
}
