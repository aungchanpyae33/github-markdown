import { useState, useEffect, useRef } from 'react';
import './App.css';
import 'github-markdown-css/github-markdown-dark.css';
import LogoIcon from './CustomIcon/Icon';

function App() {
  const [markdown, setMarkdown] = useState('');
  const [html, setHtml] = useState('');
  const [pat, setPat] = useState(localStorage.getItem('github_markdown_pat') || '');
  const [apiStatus, setApiStatus] = useState<'idle' | 'typing' | 'loading' | 'success' | 'error' | 'ratelimited'>('idle');
  const [isTokenSaved, setIsTokenSaved] = useState(!!localStorage.getItem('github_markdown_pat'));

  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Replicate initial data loading
  useEffect(() => {
    checkRateLimit();
    // Start with empty markdown
  }, []);

  const handleMarkdownChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value;
    setMarkdown(text);

    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    if (!text.trim()) {
      setHtml('');
      setApiStatus('idle');
      return;
    }

    setApiStatus('typing');

    debounceTimer.current = setTimeout(() => {
      renderMarkdown(text);
    }, 700);
  };

  const checkRateLimit = async () => {
    try {
      const headers: Record<string, string> = {
        'Accept': 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28'
      };
      if (pat) {
        headers['Authorization'] = `Bearer ${pat}`;
      }

      const response = await fetch('https://api.github.com/rate_limit', { headers });
      const data = await response.json();
      if (response.ok) {
        const limit = data.resources.core;
        console.log(`Rate Limit: ${limit.remaining}/${limit.limit}`);
      }
    } catch (err) {
      console.error("Could not check rate limit on load", err);
    }
  };

  const renderMarkdown = async (text: string) => {
    setApiStatus('loading');
    try {
      const headers: Record<string, string> = {
        'Accept': 'application/vnd.github+json',
        'Content-Type': 'application/json',
        'X-GitHub-Api-Version': '2022-11-28'
      };
      if (pat) {
        headers['Authorization'] = `Bearer ${pat}`;
      }

      const response = await fetch('https://api.github.com/markdown', {
        method: 'POST',
        headers: headers,
        body: JSON.stringify({
          text: text,
          mode: 'gfm'
        })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP ${response.status}`);
      }

      const renderedHtml = await response.text();
      setHtml(renderedHtml);
      setApiStatus('success');
    } catch (error: any) {
      console.error('API Error:', error);
      if (error?.message?.includes('API rate limit exceeded') || error?.message?.includes('403')) {
        setHtml(`
          <div style="padding: 24px; color: var(--error-color); border: 1px solid var(--error-color); border-radius: 6px; background-color: rgba(248, 81, 73, 0.1);">
              <h3>⚠️ API Rate Limit Exceeded</h3>
              <p>You have hit GitHub's unauthenticated API limit (60 requests/hour).</p>
              <p>Please enter a GitHub Personal Access Token in the top right to increase your limit to 5,000 requests/hour.</p>
          </div>
        `);
        setApiStatus('ratelimited');
      } else {
        setApiStatus('error');
      }
    }
  };

  const handleSavePat = () => {
    const token = pat.trim();
    if (token) {
      localStorage.setItem('github_markdown_pat', token);
      setIsTokenSaved(true);
      checkRateLimit().then(() => {
        if (markdown.trim()) {
          renderMarkdown(markdown);
        }
      });
    } else {
      localStorage.removeItem('github_markdown_pat');
      setIsTokenSaved(false);
    }
  };

  return (
    <div className="app-container">
      <header className="navbar">
        <div className="navbar-brand">
          <LogoIcon />
          <h1 className='header-title'>Markdown Editor</h1>

          {apiStatus === 'idle' && <span className="status-indicator">Idle</span>}
          {apiStatus === 'typing' && <span className="status-indicator loading">Typing...</span>}
          {apiStatus === 'loading' && <span className="status-indicator loading">Rendering...</span>}
          {apiStatus === 'success' && <span className="status-indicator success">Rendered GFM</span>}
          {apiStatus === 'error' && <span className="status-indicator error">Error</span>}
          {apiStatus === 'ratelimited' && <span className="status-indicator error">Rate Limited</span>}

        </div>
        <div className="navbar-actions">
          <div className="pat-container tooltipper">
            <input
              type="password"
              placeholder="GitHub PAT (Optional, avoids rate limits)"
              value={pat}
              onChange={(e) => {
                setPat(e.target.value);
                setIsTokenSaved(false);
              }}
            />
            <button
              className="btn"
              onClick={handleSavePat}
              style={{ backgroundColor: isTokenSaved ? 'var(--bg-secondary)' : 'var(--success-color)' }}
            >
              {isTokenSaved ? 'Token Saved' : 'Save Token'}
            </button>
            <div className="tooltip">Bypass 60 req/hr limit for 5000 req/hr</div>
          </div>
        </div>
      </header>

      <main className="editor-container">
        <div className="pane editor-pane">
          <div className="pane-header">
            <span>Markdown Input</span>
            <div className={`loader ${apiStatus !== 'loading' && apiStatus !== 'typing' ? 'hidden' : ''}`}></div>
          </div>
          <textarea
            spellCheck="false"
            placeholder="Type some markdown here...&#10;&#10;# Hello GitHub!&#10;&#10;- [x] Supports task lists&#10;- [ ] Uses GitHub styling&#10;&#10;```javascript&#10;console.log('Made By Aung Chan Pyae(bubble)');&#10;```"
            value={markdown}
            onChange={handleMarkdownChange}
          />
        </div>

        <div className="pane preview-pane">
          <div className="pane-header">
            <span>Preview</span>
          </div>
          <div
            className="markdown-body"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
