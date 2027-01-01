'use client';

import { useState, type KeyboardEvent } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const plates = [
  {
    file: 'apollo-17',
    width: 1560,
    height: 1560,
    title: '阿波罗 17 号，月面考察',
    alt: '月球车旁，宇航员正在巨石前考察月表',
    credit: 'NASA',
    url: 'https://science.nasa.gov/resource/harrison-jack-schmitt-busy-on-the-moon-apollo-17/',
  },
  {
    file: 'earthrise',
    width: 1440,
    height: 1440,
    title: '阿波罗 8 号，地出',
    alt: '蓝色地球从灰色的月球地平线上升起',
    credit: 'NASA / Bill Anders',
    url: 'https://science.nasa.gov/resource/apollo-8s-iconic-earthrise/',
  },
  {
    file: 'meridiani',
    width: 1440,
    height: 900,
    title: '火星，子午线高原沙丘',
    alt: '双色火星沙丘的增强色轨道影像',
    credit: 'NASA / JPL-Caltech / UArizona',
    url: 'https://science.nasa.gov/photojournal/two-color-dunes-in-meridiani-terra/',
  },
];

export function SkyGallery() {
  const [index, select] = useState(0);
  const current = plates[index];
  function move(step: number) {
    select((i) => (i + step + plates.length) % plates.length);
  }
  function stepWithArrows(e: KeyboardEvent<HTMLButtonElement>) {
    if (e.key === 'ArrowLeft') move(-1);
    if (e.key === 'ArrowRight') move(1);
  }
  return (
    <figure className="sky" aria-label="航天影像" aria-roledescription="轮播图">
      <div className="plates">
        {plates.map(({ file, alt, width, height }, i) => (
          <img
            key={file}
            className={index === i ? 'active' : ''}
            aria-hidden={i !== index}
            src={`/images/${file}.webp`}
            width={width}
            height={height}
            alt={alt}
            fetchPriority={i === 0 ? 'high' : 'low'}
          />
        ))}
      </div>
      <figcaption>
        <a
          aria-live="polite"
          aria-atomic="true"
          href={current.url}
          target="_blank"
          rel="noreferrer"
        >
          {current.title} <span>· {current.credit}</span>
        </a>
        <div className="plate-controls">
          <button
            type="button"
            onKeyDown={stepWithArrows}
            aria-label="上一张航天影像"
            onClick={() => move(-1)}
          >
            <ArrowLeft size={19} />
          </button>
          <span>
            {index + 1} / {plates.length}
          </span>
          <button
            type="button"
            onKeyDown={stepWithArrows}
            aria-label="下一张航天影像"
            onClick={() => move(1)}
          >
            <ArrowRight size={19} />
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
