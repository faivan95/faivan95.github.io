import { useState } from 'react';
import { FiArrowUpRight, FiLock, FiRefreshCw } from 'react-icons/fi';
import Reveal from './Reveal.jsx';
import { useGithubRepos } from '../hooks/useGithubRepos.js';
import { useI18n } from '../i18n/I18nProvider.jsx';

const INITIAL = 6;

function relative(ts, g) {
  if (!ts) return g.never;
  const mins = Math.round((Date.now() - ts) / 60000);
  if (mins < 1) return g.justNow;
  if (mins < 60) return g.minAgo(mins);
  return g.hAgo(Math.round(mins / 60));
}

function Row({ repo, g }) {
  const date = new Date(repo.pushed_at).toLocaleDateString(g.dateLocale, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  const cells = (
    <>
      <span className="repo-row__name">
        {repo.name}
        {repo.private && (
          <span className="pill" style={{ marginLeft: 8, padding: '3px 7px', fontSize: 10 }}>
            <FiLock size={10} style={{ marginRight: 4 }} />
            {g.private}
          </span>
        )}
      </span>
      <span className="repo-row__desc">{repo.description || g.noDescription}</span>
      <span className="repo-row__lang">
        {repo.language && (
          <>
            <i />
            {repo.language}
          </>
        )}
      </span>
      <span className="repo-row__date">{date}</span>
      <span className="repo-row__go">{repo.private ? '' : <FiArrowUpRight />}</span>
    </>
  );
  // Private repos have no public page to link to.
  return repo.private ? (
    <div className="repo-row">{cells}</div>
  ) : (
    <a className="repo-row" href={repo.html_url} target="_blank" rel="noopener noreferrer">
      {cells}
    </a>
  );
}

export default function RepoIndex() {
  const { t, content } = useI18n();
  const g = t.projects.github;
  const { repos, loading, error, lastSynced, sync } = useGithubRepos();
  const [all, setAll] = useState(false);
  const shown = all ? repos : repos.slice(0, INITIAL);

  return (
    <Reveal className="repo-index">
      <div className="repo-index__head">
        <div>
          <h3 className="repo-index__title">{g.title}</h3>
          <p className="lead" style={{ marginTop: 8 }}>
            {g.subtitle}
          </p>
        </div>
        <div className="repo-index__sync">
          <span>
            {g.synced} {relative(lastSynced, g)}
          </span>
          <button type="button" className="btn btn--ghost" style={{ height: 40 }} onClick={sync} disabled={loading}>
            <FiRefreshCw className={loading ? 'spin' : undefined} />
            {loading ? g.syncing : g.sync}
          </button>
        </div>
      </div>

      {error && repos.length === 0 ? (
        <div className="repo-table" style={{ padding: 20 }}>
          {g.errorPrefix} {error}{' '}
          <a className="arrow-link" href={content.personal.github} target="_blank" rel="noopener noreferrer">
            {g.errorLink}
          </a>
        </div>
      ) : (
        <div className="repo-table">
          <div className="repo-row repo-row--head" aria-hidden="true">
            <span>{g.colRepo}</span>
            <span />
            <span>{g.colLang}</span>
            <span>{g.colUpdated}</span>
            <span />
          </div>
          {loading && repos.length === 0
            ? [0, 1, 2].map((n) => (
                <div className="repo-row" key={n}>
                  <span className="skeleton" style={{ width: '60%' }} />
                  <span className="skeleton" style={{ width: '80%' }} />
                </div>
              ))
            : shown.map((r) => <Row key={r.id} repo={r} g={g} />)}
        </div>
      )}

      {repos.length > INITIAL && (
        <div className="repo-index__more">
          <button type="button" className="btn btn--ghost" onClick={() => setAll(!all)}>
            {all ? g.showLess : g.showAll(repos.length)}
          </button>
        </div>
      )}
    </Reveal>
  );
}
