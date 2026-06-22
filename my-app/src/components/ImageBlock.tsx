interface ImageBlockProps {
  src: string
  alt: string
  caption?: string
}

export default function ImageBlock({ src, alt, caption }: ImageBlockProps) {
  return (
    <figure style={{ margin: 0 }}>
      <img
        src={src}
        alt={alt}
        style={{ width: '100%', borderRadius: '8px', display: 'block' }}
      />
      {caption && (
        <figcaption style={{
          marginTop: '8px',
          fontSize: '14px',
          color: '#a6adc8',
          textAlign: 'center',
        }}>
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
