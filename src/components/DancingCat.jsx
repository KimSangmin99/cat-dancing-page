import catSvg from '../assets/images/cat.svg'
import '../styles/animations.css'

export default function DancingCat({ isPlaying, speed }) {
  const duration = (1 / speed).toFixed(2)

  return (
    <div className="dancing-cat-wrapper">
      <div
        className={`cat-stage ${isPlaying ? 'dancing' : 'paused'}`}
        style={{ '--dance-duration': `${duration}s` }}
      >
        <img
          src={catSvg}
          alt="춤추는 고양이"
          className="cat-image"
          draggable={false}
        />
        <div className="music-notes" aria-hidden="true">
          {isPlaying && (
            <>
              <span className="note note-1">♪</span>
              <span className="note note-2">♫</span>
              <span className="note note-3">♬</span>
              <span className="note note-4">♩</span>
            </>
          )}
        </div>
      </div>
      <div className="stage-shadow" />
    </div>
  )
}
