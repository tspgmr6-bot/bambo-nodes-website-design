'use client'

import { useRef, useState, type FormEvent } from 'react'
import { ArrowUpRight, ChevronDown, Music2, Pause, Play, Trash2, X } from 'lucide-react'

export function MusicBar() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [open, setOpen] = useState(false)
  const [url, setUrl] = useState('')
  const [name, setName] = useState('')
  const [track, setTrack] = useState('')
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState('')

  async function playTrack(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    let parsed: URL
    try {
      parsed = new URL(url.trim())
      if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') throw new Error('Invalid URL')
    } catch {
      setError('Please enter a valid direct audio URL.')
      return
    }
    const audio = audioRef.current
    if (!audio) return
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
    setTrack(''); setUrl(''); setName(''); setPlaying(false); setError('')
  }

  return (
    <div className="music-topbar">
      <div className="music-topbar-inner">
        <div className="music-controls">
          <Music2 size={14} aria-hidden="true" />
          <button className="music-open" type="button" aria-expanded={open} aria-controls="music-settings" onClick={() => setOpen(!open)}>
            <span>{track || 'Enjoy music while visiting'}</span><ChevronDown size={13} aria-hidden="true" />
          </button>
          {track && <><button type="button" className="music-action" onClick={togglePlayback} aria-label={playing ? 'Pause music' : 'Play music'}>{playing ? <Pause size={14} /> : <Play size={14} />}</button><button type="button" className="music-action" onClick={clearTrack} aria-label="Clear music"><Trash2 size={14} /></button></>}
        </div>
        <a className="music-panel-link" href="https://gp.bambonodes.com" target="_blank" rel="noopener noreferrer">Visit our Game Panel <ArrowUpRight size={13} aria-hidden="true" /></a>
      </div>
      <audio ref={audioRef} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} onError={() => { if (audioRef.current?.getAttribute('src')) { setError('Could not play this link. Use a direct, publicly accessible audio file.'); setOpen(true) } }} />
      {open && <div className="music-popover" id="music-settings">
        <div className="music-popover-heading"><div><strong>Your music</strong><span>Bring your own soundtrack.</span></div><button type="button" className="music-action" aria-label="Close music settings" onClick={() => setOpen(false)}><X size={16} /></button></div>
        <p className="music-instructions">1. Copy a direct link to an audio file (MP3, WAV or OGG). 2. Paste it below and press Play. You can change or clear it anytime. YouTube and Spotify page links are not supported.</p>
        <form onSubmit={playTrack} className="music-form">
          <label htmlFor="music-url">Audio link</label>
          <input id="music-url" type="url" placeholder="https://example.com/song.mp3" value={url} onChange={(event) => setUrl(event.target.value)} required />
          <label htmlFor="music-name">Music name <span>(optional)</span></label>
          <input id="music-name" type="text" maxLength={80} placeholder="Name your track" value={name} onChange={(event) => setName(event.target.value)} />
          {error && <p className="music-error" role="alert">{error}</p>}
          <div className="music-form-actions"><button type="submit"><Play size={13} aria-hidden="true" /> {track ? 'Change & play' : 'Play music'}</button>{track && <button type="button" className="music-clear" onClick={clearTrack}>Clear</button>}</div>
        </form>
      </div>}
    </div>
  )
}
