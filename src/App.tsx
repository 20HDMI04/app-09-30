import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [imageUrl, setImageUrl] = useState('https://i.imgur.com/O89vfci.jpeg')
  const [imageWidth, setImageWidth] = useState('300')
  const [borderWidth, setBorderWidth] = useState('2')
  const [borderColor, setBorderColor] = useState('#000000')
  const [darkMode, setDarkMode] = useState(false)

  const [currentImageUrl, setCurrentImageUrl] = useState(' https://i.imgur.com/O89vfci.jpeg')
  const [currentImageWidth, setCurrentImageWidth] = useState('300')
  const [currentBorderWidth, setCurrentBorderWidth] = useState('2')
  const [currentBorderColor, setCurrentBorderColor] = useState('#000000')

  useEffect(() => {
    if (darkMode) {
      document.body.setAttribute('data-bs-theme', 'dark')
      document.body.classList.add('bg-dark', 'text-light')
    } else {
      document.body.setAttribute('data-bs-theme', 'light')
      document.body.classList.remove('bg-dark', 'text-light')
    }
  }, [darkMode])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setCurrentImageUrl(imageUrl)
    setCurrentImageWidth(imageWidth)
    setCurrentBorderWidth(borderWidth)
    setCurrentBorderColor(borderColor)
  }

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  return (
    <div className={`min-vh-100 d-flex flex-column ${darkMode ? 'bg-dark text-light' : 'bg-light'}`}>
      <div className="container-fluid flex-grow-1 py-4">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-10 col-xl-8">
            <h1 className="text-center mb-4">Kép Beállító Alkalmazás</h1>
            
            <form onSubmit={handleSubmit} className="mb-5">
              <div className="row g-3">
                <div className="col-12 col-md-6">
                  <label htmlFor="imageUrl" className="form-label">Kép URL-je:</label>
                  <input
                    type="url"
                    id="imageUrl"
                    className="form-control"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="https://example.com/image.jpg"
                    required
                  />
                </div>
                
                <div className="col-12 col-md-6">
                  <label htmlFor="imageWidth" className="form-label">Kép szélessége (px):</label>
                  <input
                    type="number"
                    id="imageWidth"
                    className="form-control"
                    value={imageWidth}
                    onChange={(e) => setImageWidth(e.target.value)}
                    min="0"
                    required
                  />
                </div>
                
                <div className="col-12 col-md-6">
                  <label htmlFor="borderWidth" className="form-label">Képkeret vastagsága (px):</label>
                  <input
                    type="number"
                    id="borderWidth"
                    className="form-control"
                    value={borderWidth}
                    onChange={(e) => setBorderWidth(e.target.value)}
                    min="0"
                    required
                  />
                </div>
                
                <div className="col-12 col-md-6">
                  <label htmlFor="borderColor" className="form-label">Képkeret színe:</label>
                  <input
                    type="color"
                    id="borderColor"
                    className="form-control form-control-color"
                    value={borderColor}
                    onChange={(e) => setBorderColor(e.target.value)}
                    title="Válassz színt"
                  />
                </div>
                
                <div className="col-12 text-center mt-4">
                  <button type="submit" className="btn btn-primary btn-lg px-5">
                    Mehet
                  </button>
                </div>
              </div>
            </form>

            <div className="text-center">
              <div className="d-inline-block">
                <img
                  src={currentImageUrl}
                  alt="Beállított kép"
                  style={{
                    width: `${currentImageWidth}px`,
                    border: `${currentBorderWidth}px solid ${currentBorderColor}`,
                    maxWidth: '100%',
                    height: 'auto'
                  }}
                  className="img-fluid"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'https://via.placeholder.com/300x200/cccccc/000000?text=Kep+nem+talalhato';
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className={`py-3 mt-auto ${darkMode ? 'bg-dark border-top border-secondary' : 'bg-light border-top'}`}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-12 col-md-6">
              <p className="mb-0">
                <strong>Név:</strong> Balogh János Péter (Claude Sonnet 4.0)<br />
                <strong>Osztály:</strong> 13. E
              </p>
            </div>
            <div className="col-12 col-md-6 text-md-end mt-2 mt-md-0">
              <button 
                onClick={toggleDarkMode}
                className={`btn ${darkMode ? 'btn-outline-light' : 'btn-outline-dark'}`}
              >
                {darkMode ? '☀️ Világos mód' : '🌙 Sötét mód'}
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
