import { Link } from "react-router-dom";
import "./AlbumTiles.css";

const AlbumTiles = ( { title, albumsArr }) => {

  const cardListJSX = albumsArr.map((album, index) => (
    <Link to={`/album/${album.idAlbum}`} key={album.idAlbum}>
      <img
        className="album-tiles__img"
        alt={album.strAlbum}
        src={album.strAlbumThumb}
      />
    </Link>
  ));

  return (
    <>
      <h3>{title}</h3>
      <div className="album-tiles">{cardListJSX}</div>
    </>
  );
};

export default AlbumTiles;
