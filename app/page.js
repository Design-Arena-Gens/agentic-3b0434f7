'use client'

import { useState, useEffect } from 'react'

export default function AnimeTracker() {
  const [animeList, setAnimeList] = useState([])
  const [title, setTitle] = useState('')
  const [episodes, setEpisodes] = useState('')
  const [rating, setRating] = useState('')
  const [status, setStatus] = useState('Completed')
  const [genre, setGenre] = useState('')
  const [notes, setNotes] = useState('')
  const [sortBy, setSortBy] = useState('dateAdded')
  const [filterStatus, setFilterStatus] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    const saved = localStorage.getItem('animeList')
    if (saved) {
      setAnimeList(JSON.parse(saved))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('animeList', JSON.stringify(animeList))
  }, [animeList])

  const addAnime = (e) => {
    e.preventDefault()
    if (!title.trim()) return

    const newAnime = {
      id: Date.now(),
      title: title.trim(),
      episodes: episodes || '-',
      rating: rating || '-',
      status,
      genre: genre || '-',
      notes: notes || '-',
      dateAdded: new Date().toISOString()
    }

    setAnimeList([...animeList, newAnime])
    setTitle('')
    setEpisodes('')
    setRating('')
    setStatus('Completed')
    setGenre('')
    setNotes('')
  }

  const deleteAnime = (id) => {
    setAnimeList(animeList.filter(anime => anime.id !== id))
  }

  const exportToCSV = () => {
    const headers = ['Title', 'Episodes', 'Rating', 'Status', 'Genre', 'Notes']
    const csv = [
      headers.join(','),
      ...animeList.map(anime =>
        [anime.title, anime.episodes, anime.rating, anime.status, anime.genre, anime.notes]
          .map(field => `"${field}"`)
          .join(',')
      )
    ].join('\n')

    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'anime-list.csv'
    a.click()
  }

  const filteredAndSorted = animeList
    .filter(anime =>
      (filterStatus === 'All' || anime.status === filterStatus) &&
      (searchTerm === '' || anime.title.toLowerCase().includes(searchTerm.toLowerCase()))
    )
    .sort((a, b) => {
      if (sortBy === 'title') return a.title.localeCompare(b.title)
      if (sortBy === 'rating') return (b.rating === '-' ? 0 : parseFloat(b.rating)) - (a.rating === '-' ? 0 : parseFloat(a.rating))
      return new Date(b.dateAdded) - new Date(a.dateAdded)
    })

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px'
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        background: 'white',
        borderRadius: '20px',
        padding: '40px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
      }}>
        <h1 style={{
          fontSize: '48px',
          margin: '0 0 30px 0',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          textAlign: 'center'
        }}>
          📺 My Anime List
        </h1>

        <form onSubmit={addAnime} style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '15px',
          marginBottom: '30px',
          padding: '25px',
          background: '#f8f9fa',
          borderRadius: '15px'
        }}>
          <input
            type="text"
            placeholder="Anime Title *"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={inputStyle}
            required
          />
          <input
            type="number"
            placeholder="Episodes"
            value={episodes}
            onChange={(e) => setEpisodes(e.target.value)}
            style={inputStyle}
          />
          <input
            type="number"
            placeholder="Rating (1-10)"
            min="1"
            max="10"
            step="0.1"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            style={inputStyle}
          />
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            style={inputStyle}
          >
            <option>Completed</option>
            <option>Watching</option>
            <option>Plan to Watch</option>
            <option>Dropped</option>
            <option>On Hold</option>
          </select>
          <input
            type="text"
            placeholder="Genre"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            style={inputStyle}
          />
          <input
            type="text"
            placeholder="Notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            style={inputStyle}
          />
          <button type="submit" style={{
            ...inputStyle,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            border: 'none',
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '16px'
          }}>
            ➕ Add Anime
          </button>
        </form>

        <div style={{
          display: 'flex',
          gap: '15px',
          marginBottom: '25px',
          flexWrap: 'wrap',
          alignItems: 'center'
        }}>
          <input
            type="text"
            placeholder="🔍 Search anime..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ ...inputStyle, flex: '1', minWidth: '200px' }}
          />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            style={inputStyle}
          >
            <option>All</option>
            <option>Completed</option>
            <option>Watching</option>
            <option>Plan to Watch</option>
            <option>Dropped</option>
            <option>On Hold</option>
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={inputStyle}
          >
            <option value="dateAdded">Sort by: Date Added</option>
            <option value="title">Sort by: Title</option>
            <option value="rating">Sort by: Rating</option>
          </select>
          <button onClick={exportToCSV} style={{
            ...inputStyle,
            background: '#28a745',
            color: 'white',
            border: 'none',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}>
            📥 Export CSV
          </button>
        </div>

        <div style={{
          fontSize: '18px',
          marginBottom: '20px',
          padding: '15px',
          background: '#e9ecef',
          borderRadius: '10px',
          textAlign: 'center'
        }}>
          Total Anime: <strong>{animeList.length}</strong> |
          Showing: <strong>{filteredAndSorted.length}</strong>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{
            width: '100%',
            borderCollapse: 'collapse',
            background: 'white'
          }}>
            <thead>
              <tr style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                <th style={headerStyle}>Title</th>
                <th style={headerStyle}>Episodes</th>
                <th style={headerStyle}>Rating</th>
                <th style={headerStyle}>Status</th>
                <th style={headerStyle}>Genre</th>
                <th style={headerStyle}>Notes</th>
                <th style={headerStyle}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAndSorted.length === 0 ? (
                <tr>
                  <td colSpan="7" style={{
                    padding: '40px',
                    textAlign: 'center',
                    color: '#6c757d',
                    fontSize: '18px'
                  }}>
                    {animeList.length === 0
                      ? '📺 No anime added yet. Start tracking your favorites!'
                      : '🔍 No anime found matching your filters.'}
                  </td>
                </tr>
              ) : (
                filteredAndSorted.map((anime, index) => (
                  <tr key={anime.id} style={{
                    background: index % 2 === 0 ? '#f8f9fa' : 'white',
                    transition: 'all 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#e9ecef'}
                  onMouseLeave={(e) => e.currentTarget.style.background = index % 2 === 0 ? '#f8f9fa' : 'white'}
                  >
                    <td style={cellStyle}>{anime.title}</td>
                    <td style={cellStyle}>{anime.episodes}</td>
                    <td style={cellStyle}>
                      {anime.rating !== '-' && (
                        <span style={{
                          padding: '4px 12px',
                          background: parseFloat(anime.rating) >= 8 ? '#28a745' : parseFloat(anime.rating) >= 6 ? '#ffc107' : '#dc3545',
                          color: 'white',
                          borderRadius: '20px',
                          fontWeight: 'bold'
                        }}>
                          ⭐ {anime.rating}
                        </span>
                      )}
                      {anime.rating === '-' && '-'}
                    </td>
                    <td style={cellStyle}>
                      <span style={{
                        padding: '6px 14px',
                        background: getStatusColor(anime.status),
                        color: 'white',
                        borderRadius: '20px',
                        fontSize: '13px',
                        fontWeight: 'bold'
                      }}>
                        {anime.status}
                      </span>
                    </td>
                    <td style={cellStyle}>{anime.genre}</td>
                    <td style={cellStyle}>{anime.notes}</td>
                    <td style={cellStyle}>
                      <button
                        onClick={() => deleteAnime(anime.id)}
                        style={{
                          padding: '8px 16px',
                          background: '#dc3545',
                          color: 'white',
                          border: 'none',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          fontWeight: 'bold',
                          fontSize: '14px'
                        }}
                      >
                        🗑️ Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function getStatusColor(status) {
  const colors = {
    'Completed': '#28a745',
    'Watching': '#007bff',
    'Plan to Watch': '#6c757d',
    'Dropped': '#dc3545',
    'On Hold': '#ffc107'
  }
  return colors[status] || '#6c757d'
}

const inputStyle = {
  padding: '12px 16px',
  border: '2px solid #dee2e6',
  borderRadius: '10px',
  fontSize: '15px',
  outline: 'none',
  transition: 'all 0.2s'
}

const headerStyle = {
  padding: '16px',
  textAlign: 'left',
  color: 'white',
  fontWeight: 'bold',
  fontSize: '15px',
  borderBottom: '3px solid rgba(255,255,255,0.3)'
}

const cellStyle = {
  padding: '14px 16px',
  borderBottom: '1px solid #dee2e6',
  fontSize: '14px'
}
