import { useState, useEffect } from 'react';
import './GitHubStats.css';

/**
 * Composant affichant les statistiques GitHub en temps réel
 */
const GitHubStats = ({ username = 'ben97100', className = '' }) => {
  const [stats, setStats] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchGitHubData = async () => {
      try {
        setLoading(true);
        
        // Fetch user data
        const userResponse = await fetch(`https://api.github.com/users/${username}`);
        if (!userResponse.ok) throw new Error('User not found');
        const userData = await userResponse.json();

        // Fetch repos
        const reposResponse = await fetch(
          `https://api.github.com/users/${username}/repos?sort=updated&per_page=6`
        );
        const reposData = await reposResponse.json();

        // Calculate total stars
        const totalStars = reposData.reduce((acc, repo) => acc + repo.stargazers_count, 0);

        setStats({
          avatar: userData.avatar_url,
          name: userData.name || username,
          bio: userData.bio,
          publicRepos: userData.public_repos,
          followers: userData.followers,
          following: userData.following,
          totalStars,
          profileUrl: userData.html_url,
        });

        setRepos(reposData);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchGitHubData();
  }, [username]);

  if (loading) {
    return (
      <div className={`github-stats github-stats--loading ${className}`}>
        <div className="github-stats__loader">
          <div className="github-stats__spinner" />
          <span>Chargement des stats GitHub...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={`github-stats github-stats--error ${className}`}>
        <p>Impossible de charger les stats GitHub</p>
      </div>
    );
  }

  return (
    <div className={`github-stats ${className}`}>
      <div className="github-stats__header">
        <img 
          src={stats.avatar} 
          alt={stats.name}
          className="github-stats__avatar"
        />
        <div className="github-stats__info">
          <h3 className="github-stats__name">{stats.name}</h3>
          <a 
            href={stats.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="github-stats__username"
          >
            @{username}
          </a>
        </div>
      </div>

      {stats.bio && (
        <p className="github-stats__bio">{stats.bio}</p>
      )}

      <div className="github-stats__metrics">
        <div className="github-stats__metric">
          <span className="github-stats__metric-value">{stats.publicRepos}</span>
          <span className="github-stats__metric-label">Repos</span>
        </div>
        <div className="github-stats__metric">
          <span className="github-stats__metric-value">{stats.totalStars}</span>
          <span className="github-stats__metric-label">Stars</span>
        </div>
        <div className="github-stats__metric">
          <span className="github-stats__metric-value">{stats.followers}</span>
          <span className="github-stats__metric-label">Followers</span>
        </div>
        <div className="github-stats__metric">
          <span className="github-stats__metric-value">{stats.following}</span>
          <span className="github-stats__metric-label">Following</span>
        </div>
      </div>

      <div className="github-stats__repos">
        <h4 className="github-stats__repos-title">Derniers projets</h4>
        <div className="github-stats__repos-list">
          {repos.map((repo) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="github-stats__repo"
            >
              <div className="github-stats__repo-header">
                <span className="github-stats__repo-name">{repo.name}</span>
                {repo.language && (
                  <span className="github-stats__repo-lang" data-lang={repo.language.toLowerCase()}>
                    {repo.language}
                  </span>
                )}
              </div>
              {repo.description && (
                <p className="github-stats__repo-desc">{repo.description}</p>
              )}
              <div className="github-stats__repo-meta">
                <span>⭐ {repo.stargazers_count}</span>
                <span>🍴 {repo.forks_count}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GitHubStats;
