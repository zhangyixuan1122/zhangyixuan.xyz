'use client';

import { useState, type KeyboardEvent } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const plates = [
  { file: 'beijing-hackathon', width: 1680, height: 1120,
    title: '北京跨年黑客松 · 团队二等奖', detail: '2026.12',
    alt: '星巡 4climbing 在北京 AI 原点社区的颁奖合影', url: '/awards/#beijing-hackathon-2026' },
  { file: 'thinkbridge', width: 1280, height: 800, title: 'ThinkBridge · 静电场练习', detail: '原型画面',
    alt: 'ThinkBridge 访客模式下的电场方向练习与示意图', url: '/projects/#thinkbridge' },
  { file: 'earthrise', width: 1440, height: 1440, title: '地出 · 阿波罗 8 号', detail: 'NASA / Bill Anders',
    alt: '地球从月球地平线上升起，航天项目题图', url: '/projects/#ai-resource-manager' },
];

export function SkyGallery() {
  const [index, select] = useState(0);
  const current = plates[index];
  const move = (step: number) => select(i => (i + step + plates.length) % plates.length);
  function step(e: KeyboardEvent<HTMLElement>) {
    if (e.key === 'ArrowLeft') move(-1);
    if (e.key === 'ArrowRight') move(1);
  }
  return (
    <figure className="sky" aria-label="项目与现场" aria-roledescription="轮播图" onKeyDown={step}>
      <a className="plates" href={current.url} aria-label={current.title}>
        {plates.map(({ file, alt, width, height }, i) => (
          <img key={file} className={index === i ? 'active' : ''} aria-hidden={i !== index}
            src={`/images/${file}.webp`} width={width} height={height} alt={alt}
            fetchPriority={i === 0 ? 'high' : 'low'} />
        ))}
      </a>
      <figcaption>
        <a aria-live="polite" aria-atomic="true" href={current.url}>
          {current.title} <span>{current.detail}</span>
        </a>
        <div className="plate-controls">
          <button type="button" aria-label="上一张照片" onClick={() => move(-1)}><ArrowLeft size={19} /></button>
          <span>0{index+1} / 0{plates.length}</span>
          <button type="button" aria-label="下一张照片" onClick={() => move(1)}><ArrowRight size={19} /></button>
        </div>
      </figcaption>
    </figure>
  );
}
