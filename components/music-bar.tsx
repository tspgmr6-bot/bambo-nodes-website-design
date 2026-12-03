'use client'

import { useRef, useState, type FormEvent } from 'react'
import { ArrowUpRight, ChevronDown, Music2, Pause, Play, Trash2, X } from 'lucide-react'

type YouTubeSource = { videoId?: string; playlistId?: string }

function parseYouTubeUrl(url: URL): YouTubeSource | null {
  const hostname = url.hostname.toLowerCase()
  const youtubeHosts = ['youtube.com', 'www.youtube.com', 'm.youtube.com', 'music.youtube.com', 'youtube-nocookie.com', 'www.youtube-nocookie.com']
  if (hostname !== 'youtu.be' && !youtubeHosts.includes(hostname)) return null

  const parts = url.pathname.split('/').filter(Boolean)
  const videoId = hostname === 'youtu.be'
    ? parts[0]
    : url.pathname === '/watch'
      ? url.searchParams.get('v')
      : ['embed', 'shorts', 'live'].includes(parts[0]) ? parts[1] : undefined
  const playlistId = url.searchParams.get('list')
  const validVideo = videoId && /^[\w-]{11}$/.test(videoId) ? videoId : undefined
  const validPlaylist = playlistId && /^[\w-]+$/.test(playlistId) ? playlistId : undefined
  if (videoId && !validVideo) return {}
  return { videoId: validVideo, playlistId: validPlaylist }
}

function YouTubePlayer({ source, onClear, alongsideLyrics }: { source: YouTubeSource; onClear: () => void; alongsideLyrics: boolean }) {
  const params = new URLSearchParams({ playsinline: '1' })
  if (source.playlistId) params.set('list', source.playlistId)
  const embedUrl = `https://www.youtube-nocookie.com/embed/${source.videoId || 'videoseries'}?${params}`

  return (
    <section className={`music-youtube${alongsideLyrics ? ' music-youtube-with-lyrics' : ''}`} aria-label="YouTube music player">
      <div className="music-youtube-heading"><strong>YouTube player</strong><button type="button" className="music-action" onClick={onClear} aria-label="Close YouTube player and clear music"><X size={16} /></button></div>
      <iframe title="YouTube music player" src={embedUrl} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
    </section>
  )
}

export function MusicBar() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [open, setOpen] = useState(false)
  const [url, setUrl] = useState('')
  const [name, setName] = useState('')
  const [track, setTrack] = useState('')
  const [playing, setPlaying] = useState(false)
  const [youtube, setYoutube] = useState<YouTubeSource | null>(null)
  const [showLyrics, setShowLyrics] = useState(false)
  const [lyrics, setLyrics] = useState('')
  const [error, setError] = useState('')

  async function playTrack(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    let parsed: URL
    try {
      parsed = new URL(url.trim())
      if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') throw new Error('Invalid URL')
    } catch {
      setError('Please enter a valid YouTube or direct audio URL.')
      return
    }

    const source = parseYouTubeUrl(parsed)
    if (source) {
      if (!source.videoId && !source.playlistId) {
        setError('Please use a YouTube video or playlist link.')
        return
      }
      const audio = audioRef.current
      if (audio) { audio.pause(); audio.removeAttribute('src'); audio.load() }
      setPlaying(false)
      setYoutube(source)
      setTrack(name.trim() || (source.playlistId && !source.videoId ? 'YouTube playlist' : 'YouTube music'))
      setError('')
      setOpen(false)
      return
    }

    const audio = audioRef.current
    if (!audio) return
    setYoutube(null)
    audio.src = parsed.href
    setTrack(name.trim() || parsed.pathname.split('/').pop() || 'Your music')
    setError('')
    try {
      await audio.play()
      setOpen(false)
    } catch {
      setError('Could not play this link. Use a direct, publicly accessible audio file.')
    }
  }

  async function togglePlayback() {
    const audio = audioRef.current
    if (!audio) return
    if (!audio.paused) audio.pause()
    else {
      try { await audio.play(); setError('') }
      catch { setError('Could not play this link. Try another audio file.'); setOpen(true) }
    }
  }

  function clearTrack() {
    const audio = audioRef.current
    if (audio) { audio.pause(); audio.removeAttribute('src'); audio.load() }
    setYoutube(null); setTrack(''); setUrl(''); setName(''); setPlaying(false); setShowLyrics(false); setLyrics(''); setError('')
  }

  return (
    <div className="music-topbar">
      <div className="music-topbar-inner">
        <div className="music-controls">
          <Music2 size={14} aria-hidden="true" />
          <button className="music-open" type="button" aria-expanded={open} aria-controls="music-settings" onClick={() => setOpen(!open)}>
            <span>{track || 'Enjoy music while visiting'}</span><ChevronDown size={13} aria-hidden="true" />
          </button>
          {track && <>{!youtube && <button type="button" className="music-action" onClick={togglePlayback} aria-label={playing ? 'Pause music' : 'Play music'}>{playing ? <Pause size={14} /> : <Play size={14} />}</button>}<button type="button" className="music-action" onClick={clearTrack} aria-label="Clear music"><Trash2 size={14} /></button></>}
        </div>
        <a className="music-panel-link" href="https://gp.bambonodes.com" target="_blank" rel="noopener noreferrer">Visit our Game Panel <ArrowUpRight size={13} aria-hidden="true" /></a>
      </div>
      <audio ref={audioRef} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} onError={() => { if (audioRef.current?.getAttribute('src')) { setError('Could not play this link. Use a direct, publicly accessible audio file.'); setOpen(true) } }} />
      {youtube && <YouTubePlayer source={youtube} onClear={clearTrack} alongsideLyrics={Boolean(track && showLyrics)} />}
      {track && showLyrics && <aside className={`music-lyrics${youtube ? ' music-lyrics-with-youtube' : ''}`} aria-label="Music lyrics">
        <div className="music-lyrics-heading"><div><span>LYRICS · NOW PLAYING</span><strong>{track}</strong></div><button type="button" className="music-action" onClick={() => setShowLyrics(false)} aria-label="Close lyrics"><X size={16} aria-hidden="true" /></button></div>
        <p className={`music-lyrics-text${lyrics.trim() ? '' : ' music-lyrics-empty'}`}>{lyrics.trim() || 'Add lyrics in music settings to see them here.'}</p>
      </aside>}
      {open && <div className="music-popover" id="music-settings">
        <div className="music-popover-heading"><div><strong>Your music</strong><span>Bring your own soundtrack.</span></div><button type="button" className="music-action" aria-label="Close music settings" onClick={() => setOpen(false)}><X size={16} /></button></div>
        <p className="music-instructions">Paste a YouTube video or playlist link, or a direct audio file link (MP3, WAV or OGG). Audio files play in the background. YouTube requires a visible player; use it to start playback. Spotify links are not supported.</p>
        <form onSubmit={playTrack} className="music-form">
          <label htmlFor="music-url">YouTube or audio link</label>
          <input id="music-url" type="url" placeholder="https://youtube.com/watch?v=..." value={url} onChange={(event) => setUrl(event.target.value)} required />
          <label htmlFor="music-name">Music name <span>(optional)</span></label>
          <input id="music-name" type="text" maxLength={80} placeholder="Name your track" value={name} onChange={(event) => setName(event.target.value)} />
          <label className="music-lyrics-toggle"><input type="checkbox" checked={showLyrics} onChange={(event) => setShowLyrics(event.target.checked)} /> Show lyrics on the side</label>
          {showLyrics && <><label htmlFor="music-lyrics">Your lyrics <span>(paste your own)</span></label><textarea id="music-lyrics" rows={4} maxLength={10000} placeholder="Paste lyrics here..." value={lyrics} onChange={(event) => setLyrics(event.target.value)} /><p className="music-lyrics-hint">Lyrics are not fetched automatically.</p></>}
          {error && <p className="music-error" role="alert">{error}</p>}
          <div className="music-form-actions"><button type="submit"><Play size={13} aria-hidden="true" /> {track ? 'Change music' : 'Add music'}</button>{track && <button type="button" className="music-clear" onClick={clearTrack}>Clear</button>}</div>
        </form>
      </div>}
    </div>
  )
}
