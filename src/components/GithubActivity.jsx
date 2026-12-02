import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { profile } from '../data/profile.js';
import './GithubActivity.css';

// Change this value if the GitHub account shown in the activity section changes.
const GITHUB_USERNAME = 'sohailalam001';
const CACHE_KEY = `github-activity:${GITHUB_USERNAME}`;
const CACHE_DURATION = 10 * 60 * 1000;
const fallbackDescription = 'Full-stack engineering & open-source codebase.';

function readCache() {
  try {
    const cached = JSON.parse(window.sessionStorage.getItem(CACHE_KEY));
    if (cached?.savedAt && Date.now() - cached.savedAt < CACHE_DURATION && cached.data?.user && Array.isArray(cached.data.repos)) {
      return cached.data;
    }
  } catch {
    // Continue with a live request when session storage is unavailable or invalid.
  }
  return null;
}

function relativeUpdatedAt(dateString) {
  const elapsedSeconds = Math.max(0, Math.floor((Date.now() - new Date(dateString).getTime()) / 1000));
  if (!Number.isFinite(elapsedSeconds)) return 'Updated recently';
  if (elapsedSeconds < 3600) return 'Updated recently';
  const units = [
    ['year', 31_536_000],
    ['month', 2_592_000],
    ['day', 86_400],
    ['hour', 3_600],
  ];
  const [unit, seconds] = units.find(([, size]) => elapsedSeconds >= size) ?? ['hour', 3_600];
  const amount = Math.floor(elapsedSeconds / seconds);
  return `Updated ${amount} ${unit}${amount === 1 ? '' : 's'} ago`;
}

const languageColors = {
  JavaScript: '#F3D34A',
  TypeScript: '#1D4ED8',
  HTML: '#F46A25',
  CSS: '#8B7BFF',
  Python: '#4AA3DF',
};

function LoadingDashboard() {
  return (
    <div aria-label="Loading GitHub activity" className="github-dashboard is-loading" role="status">
      <div className="github-summary-card github-skeleton-card">
        <div className="github-skeleton github-skeleton-avatar" />
        <div className="github-skeleton github-skeleton-line is-wide" />
        <div className="github-skeleton-stats">
          <div className="github-skeleton-stat"><div className="github-skeleton github-skeleton-number" /><div className="github-skeleton github-skeleton-line" /></div>
          <div className="github-skeleton-stat"><div className="github-skeleton github-skeleton-number" /><div className="github-skeleton github-skeleton-line" /></div>
        </div>
      </div>
      <div className="github-repositories-grid">
        {Array.from({ length: 4 }, (_, index) => (
          <div aria-hidden="true" className="github-repository-card github-skeleton-card" key={index}>
            <div className="github-skeleton github-skeleton-line is-wide" />
            <div className="github-skeleton github-skeleton-description" />
            <div className="github-skeleton github-skeleton-line is-short" />
          </div>
        ))}
      </div>
      <span className="github-sr-only">Loading GitHub profile and recent repositories.</span>
    </div>
  );
}

function GithubActivity() {
  const [activity, setActivity] = useState(() => readCache());
  const [status, setStatus] = useState(() => (activity ? 'ready' : GITHUB_USERNAME === 'YOUR_GITHUB_USERNAME' ? 'unconfigured' : 'loading'));
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (GITHUB_USERNAME === 'YOUR_GITHUB_USERNAME') {
      setStatus('unconfigured');
      return undefined;
    }
    const cached = readCache();
    if (cached) {
      setActivity(cached);
      setStatus('ready');
      return undefined;
    }

    const controller = new AbortController();
    setStatus('loading');
    Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
        headers: { Accept: 'application/vnd.github+json' },
        signal: controller.signal,
      }),
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=pushed&per_page=4`, {
        headers: { Accept: 'application/vnd.github+json' },
        signal: controller.signal,
      }),
    ])
      .then(async ([userResponse, reposResponse]) => {
        if (!userResponse.ok || !reposResponse.ok) throw new Error('GitHub activity is unavailable.');
        const [user, repos] = await Promise.all([userResponse.json(), reposResponse.json()]);
        const data = {
          user: {
            public_repos: user.public_repos,
            followers: user.followers,
            avatar_url: user.avatar_url,
            html_url: user.html_url,
          },
          repos: repos.filter((repo) => !repo.fork).slice(0, 4).map((repo) => ({
            name: repo.name,
            description: repo.description,
            language: repo.language,
            stargazers_count: repo.stargazers_count,
            updated_at: repo.updated_at,
            html_url: repo.html_url,
          })),
        };
        setActivity(data);
        setStatus('ready');
        try {
          window.sessionStorage.setItem(CACHE_KEY, JSON.stringify({ savedAt: Date.now(), data }));
        } catch {
          // Display the fetched data even if this browser blocks session storage.
        }
      })
      .catch((error) => {
        if (error.name !== 'AbortError') setStatus('offline');
      });

    return () => controller.abort();
  }, []);

  const githubUrl = activity?.user?.html_url || profile.githubUrl;
  const dashboardVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: prefersReducedMotion ? 0 : 0.08 } },
  };
  const cardVariants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 24 },
    visible: { opacity: 1, y: 0, transition: { duration: prefersReducedMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section aria-labelledby="github-activity-heading" className="github-activity-section" id="github-activity">
      <div className="github-activity-inner">
        <header className="github-activity-header">
          <div>
            <p className="github-activity-eyebrow"><i /> LIVE GITHUB PULSE</p>
            <h2 id="github-activity-heading">SHIPPING CODE<br />IN PUBLIC.</h2>
          </div>
          <a className="github-follow-link" href={githubUrl} rel="noreferrer" target="_blank">
            Follow on GitHub <span aria-hidden="true">↗</span>
          </a>
        </header>

        {status === 'loading' ? <LoadingDashboard /> : status === 'ready' ? (
          <motion.div
            className="github-dashboard"
            initial="hidden"
            variants={dashboardVariants}
            viewport={{ once: true, amount: 0.12 }}
            whileInView="visible"
          >
            <motion.article className="github-summary-card" variants={cardVariants} whileHover={prefersReducedMotion ? undefined : { y: -5 }}>
              <div className="github-profile-top">
                <img alt="" className="github-avatar" height="56" src={activity.user.avatar_url} width="56" />
                <a aria-label="Open GitHub profile" className="github-profile-icon" href={githubUrl} rel="noreferrer" target="_blank">↗</a>
              </div>
              <p className="github-summary-label">PUBLIC PROFILE</p>
              <div className="github-stats-grid">
                <div className="github-stat"><span className="github-stat-number">{activity.user.public_repos.toLocaleString()}</span><span className="github-stat-label">Public Repositories</span></div>
                <div className="github-stat"><span className="github-stat-number">{activity.user.followers.toLocaleString()}</span><span className="github-stat-label">Followers</span></div>
              </div>
              <span className="github-active-badge"><i /> ACTIVE</span>
            </motion.article>

            <div aria-label="Recently updated repositories" className="github-repositories-grid">
              {activity.repos.length ? activity.repos.map((repo) => (
                <motion.a
                  className="github-repository-card"
                  href={repo.html_url}
                  key={repo.name}
                  rel="noreferrer"
                  target="_blank"
                  variants={cardVariants}
                  whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                >
                  <span className="github-repository-title">{repo.name}<span aria-hidden="true">↗</span></span>
                  <span className="github-repository-description">{repo.description || fallbackDescription}</span>
                  <span className="github-repository-meta">
                    {repo.language && <span className="github-language-pill"><i style={{ '--language-color': languageColors[repo.language] || '#F3D34A' }} />{repo.language}</span>}
                    <span className="github-updated-at">{relativeUpdatedAt(repo.updated_at)}</span>
                  </span>
                </motion.a>
              )) : <p className="github-empty-state">No public repositories to show yet.</p>}
            </div>
          </motion.div>
        ) : (
          <div className="github-fallback" role="status">
            <span className="github-fallback-mark" aria-hidden="true">GH</span>
            <div>
              <h3>{status === 'unconfigured' ? 'Add a GitHub username to connect this section.' : 'GitHub activity is taking a breather.'}</h3>
              <p>{status === 'unconfigured' ? 'Set GITHUB_USERNAME in GithubActivity.jsx to your public profile name.' : 'Live stats are unavailable right now. Visit the profile to see the latest work.'}</p>
            </div>
            <a href={profile.githubUrl} rel="noreferrer" target="_blank">Open profile <span aria-hidden="true">↗</span></a>
          </div>
        )}
      </div>
    </section>
  );
}

export default GithubActivity;
