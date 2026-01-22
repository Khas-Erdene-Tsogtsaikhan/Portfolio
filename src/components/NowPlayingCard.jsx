const NowPlayingCard = ({ url = "#" }) => {
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="now-playing-card-link">
      <div className="now-playing-card">
        <div className="album-art"></div>
        <div>
          <div className="song-title">Color Violet</div>
          <div className="artist-name">Tory Lanez</div>
          <div className="last-played">LAST PLAYED</div>
        </div>
      </div>
    </a>
  );
};

export default NowPlayingCard;