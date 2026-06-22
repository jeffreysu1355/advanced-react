interface TextBlockProps {
  children: React.ReactNode
}

export default function TextBlock({ children }: TextBlockProps) {
  return (
    <div style={{
      fontSize: '16px',
      lineHeight: '1.7',
      color: '#cdd6f4',
    }}>
      {children}
    </div>
  )
}
