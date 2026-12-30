import React from 'react';
import siteConfig from '../site.config';

export function AboutDialog() {
  return (
    <wa-dialog id="about-zach" label="About Zach" without-header light-dismiss>
      <article className="wa-stack wa-gap-l">
        <div className="az-identity">
          <img src="/assets/zach-williams.jpg" loading="lazy" alt="" width="112" height="112" />
          <div>
            <h2 tabIndex={-1} autoFocus>Zach Williams</h2>
            <p>Portland Trail Blazers</p>
          </div>
        </div>

        <CareerTimeline />

        <div className="az-links wa-stack wa-gap-s">
          <wa-button href={`mailto:${siteConfig.social.email}`} appearance="accent" variant="brand" with-start>
            <svg {...{ slot: 'start' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 6 9 7 9-7" />
            </svg>
            {siteConfig.social.email}
          </wa-button>
          <wa-button
            href="https://www.nba.com/blazers/zach-williams"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Trail Blazers Bio (opens in a new tab)"
            appearance="accent"
            variant="neutral"
            with-start
          >
            <img slot="start" src="/assets/blazers.svg" loading="lazy" alt="" width="26" height="26" />
            Trail Blazers Bio
          </wa-button>
        </div>
      </article>
    </wa-dialog>
  );
}

function CareerTimeline() {
  return (
    <ol className="az-timeline" role="list" aria-label="Career timeline">
      <li>
        <h3 className="az-job">Director of Data Science</h3>
        <span className="az-date">Jan 2022–present</span>
        <div className="az-overlap">
          <strong>G League Liaison · Rip City Remix</strong>
          <span className="az-date">Dec 2022–Jun 2023</span>
          <p className="az-detail">Helped launch Portland’s G League team.</p>
        </div>
      </li>
      <li>
        <h3 className="az-job">Director of Basketball Analytics</h3>
        <span className="az-date">Jun 2014–Jan 2022</span>
        <p className="az-detail">Led the analytics staff, budget, and strategy across coaching, the draft, and free agency.</p>
      </li>
      <li>
        <h3 className="az-job">Basketball Data Analyst</h3>
        <span className="az-date">Jan 2013–Jun 2014</span>
        <p className="az-detail">Built Portland’s first coaching apps, scouting database, and live stats site.</p>
      </li>
      <li>
        <h3 className="az-job">Code for America Fellow</h3>
        <span className="az-date">Jan–Nov 2012</span>
        <p className="az-detail">Built civic apps for local governments.</p>
      </li>
    </ol>
  );
}
