import React, { useState } from 'react';
import { FaBookmark, FaRegBookmark, FaThumbsUp, FaRegThumbsUp } from 'react-icons/fa';

function CatalogItem(props) {
  const [image] = useState(props.book[0]);
  const [title] = useState(props.book[1]);
  const [author] = useState(props.book[2]);
  const [publisher] = useState(props.book[3]);
  const [year] = useState(props.book[4]);

  const [bookmark, setBookmark] = useState(false);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(() => Math.floor(Math.random() * 11));

  function checkBookmark() {
    setBookmark(!bookmark);
  }

  function toggleLike() {
    if (!liked) {
      setLiked(true);
      setLikeCount(likeCount + 1);
    } else {
      setLiked(false);
      setLikeCount(likeCount - 1);
    }
  }

  return (
    <div className="card text-center h-100 shadow-sm">
      <div className="card-body">
        <img
          src={"/img/" + image}
          alt={title}
          width="150px"
          height="200px"
          style={{ marginBottom: "10px", objectFit: "cover" }}
        />
        <h5 className="card-title title" style={{ fontSize: "1rem", fontWeight: "bold" }}>
          {title}
        </h5>
        <p className="card-text author text-secondary mb-1" style={{ fontSize: "0.9rem" }}>
          {author}
        </p>
        <p className="card-text text-muted publisher" style={{ fontSize: "0.8rem" }}>
          {publisher} <small className="year">({year})</small>
        </p>
      </div>

      <div className="card-footer text-muted d-flex justify-content-between align-items-center">

        <div
          className="d-flex align-items-center"
          onClick={toggleLike}
          style={{ cursor: "pointer", gap: "5px", fontSize: "0.9rem" }}
        >
          {liked ? <FaThumbsUp className="text-primary" /> : <FaRegThumbsUp />}
          <span>{likeCount} Like(s)</span>
        </div>

        <div
          className="d-flex align-items-center"
          onClick={checkBookmark}
          style={{ cursor: "pointer", gap: "5px", fontSize: "0.9rem" }}
        >
          <span className="text-success">
            {bookmark ? "Bookmark!" : ""}
          </span>
          {bookmark ? <FaBookmark className="text-warning" /> : <FaRegBookmark />}
        </div>

      </div>
    </div>
  );
}

export default CatalogItem;
