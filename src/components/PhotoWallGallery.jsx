import React from 'react';

const images = [
  '/swa1.png',
  '/swa3.png',
  '/swa5.png',
  '/saw14.png',
  '/saw15.png',
  '/swa9.png',
  '/12.png',
  '/swwa6.png',
  '/swwa7.png',
  '/swa11.png',
  '/swwa5.png',
  '/swa11.png',
  '/swwa5.png',
];

const NUM_COLUMNS = 6;

function splitIntoColumns(list, numColumns) {
  const columns = Array.from({ length: numColumns }, () => []);
  list.forEach((src, i) => {
    columns[i % numColumns].push(src);
  });
  return columns;
}

function WallColumn({ images: colImages, duration, direction }) {
  // Images are duplicated so the loop can wrap seamlessly at the halfway point
  const doubled = [...colImages, ...colImages];

  return (
    <div className="mb-wall-column">
      <div
        className={`mb-wall-track ${direction === 'down' ? 'mb-wall-down' : 'mb-wall-up'}`}
        style={{ animationDuration: `${duration}s` }}
      >
        {doubled.map((src, i) => (
          <div className="mb-wall-tile" key={`${src}-${i}`}>
            <img src={src} alt="Hairstyle showcase" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PhotoWallGallery() {
  const columns = splitIntoColumns(images, NUM_COLUMNS);

  return (
    <div className="mb-wall-gallery">
      {columns.map((colImages, i) => (
        <WallColumn
          key={i}
          images={colImages.length ? colImages : images}
          duration={16 + i * 3}
          direction={i % 2 === 0 ? 'up' : 'down'}
        />
      ))}
    </div>
  );
}
