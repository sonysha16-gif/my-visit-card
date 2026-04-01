import React from 'react';

const FeatheredImage = ({ src, alt, className, featherRadius = 20 }) => {
  // Уникальный ID для фильтра, чтобы не конфликтовать, если несколько изображений
  const filterId = `feather-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className="relative w-full h-full">
      <svg className="absolute inset-0 w-full h-full" style={{ pointerEvents: 'none' }}>
        <defs>
          <filter id={filterId} x="-50%" y="-50%" width="200%" height="200%">
            {/* Размытие по Гауссу */}
            <feGaussianBlur in="SourceGraphic" stdDeviation={featherRadius} result="blur" />
            {/* Маска: градиент от центра к краям */}
            <feComponentTransfer in="blur" result="mask">
              <feFuncR type="linear" slope="1" intercept="0" />
              <feFuncG type="linear" slope="1" intercept="0" />
              <feFuncB type="linear" slope="1" intercept="0" />
              <feFuncA type="table" tableValues="0 0 1 1" />
            </feComponentTransfer>
            {/* Композиция: оригинал + размытие по краям */}
            <feComposite in="SourceGraphic" in2="mask" operator="atop" />
          </filter>
        </defs>
      </svg>
      <img
        src={src}
        alt={alt}
        className={className}
        style={{ filter: `url(#${filterId})` }}
      />
    </div>
  );
};

export default FeatheredImage;