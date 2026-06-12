import { useInView } from 'react-intersection-observer'
import { useState } from 'react'
import styled from 'styled-components'

interface LazyImageProps {
  src: string
  alt: string
  placeholder?: string
}

const ImageWrapper = styled.div`
  position: relative;
  overflow: hidden;
`

const StyledImage = styled.img<{ loaded: boolean }>`
  width: 100%;
  height: auto;
  transition: opacity 0.3s ease;
  opacity: ${({ loaded }) => (loaded ? 1 : 0)};
`

const Placeholder = styled.div`
  position: absolute;
  inset: 0;
  background: ${({ theme }) => theme.colors.surface};
  animation: pulse 1.5s infinite;

  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }
`

export function LazyImage({ src, alt, placeholder }: LazyImageProps) {
  const [loaded, setLoaded] = useState(false)
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <ImageWrapper ref={ref}>
      {!loaded && <Placeholder />}
      {inView && (
        <StyledImage
          src={src}
          alt={alt}
          loaded={loaded}
          onLoad={() => setLoaded(true)}
        />
      )}
    </ImageWrapper>
  )
}
