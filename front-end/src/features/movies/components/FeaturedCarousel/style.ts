import styled, { keyframes } from 'styled-components'
import { Link } from 'react-router-dom'

import { mediaQuery } from '@/shared/utils/media-query'

const shimmer = keyframes`
  0% {
    opacity: 0.5;
  }
  50% {
    opacity: 0.9;
  }
  100% {
    opacity: 0.5;
  }
`

export const CarouselWrapper = styled.div`
  position: relative;
  width: 100%;
  overflow: hidden;
  border-radius: 8px;
  background-color: var(--color-dark);
  aspect-ratio: 16 / 10;

  ${mediaQuery.tablet(`
    aspect-ratio: 16 / 9;
  `)}

  ${mediaQuery.desktop(`
    aspect-ratio: 21 / 9;
    max-height: 50rem;
  `)}

  &:focus-visible {
    outline: 2px solid var(--color-highlight);
    outline-offset: 2px;
  }
`

export const CarouselSkeleton = styled.div`
  width: 100%;
  height: 100%;
  background-color: var(--color-dark);
  animation: ${shimmer} 1.5s ease-in-out infinite;
`

export const CarouselTrack = styled.div<{ $activeIndex: number }>`
  display: flex;
  width: 100%;
  height: 100%;
  transform: translate3d(-${({ $activeIndex }) => $activeIndex * 100}%, 0, 0);
  transition: transform 0.5s ease-in-out;
`

export const CarouselSlide = styled.div`
  flex: 0 0 100%;
  width: 100%;
  height: 100%;
  position: relative;
`

export const SlideImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.4s ease;
`

export const SlideLink = styled(Link)`
  display: block;
  width: 100%;
  height: 100%;
  position: relative;
  text-decoration: none;
  color: #fff;

  &:hover ${SlideImage} {
    transform: scale(1.03);
  }
`

export const SlideOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to top,
    rgba(0, 0, 0, 0.88) 0%,
    rgba(0, 0, 0, 0.45) 45%,
    rgba(0, 0, 0, 0.1) 100%
  );
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 2rem 2rem 4.2rem;

  ${mediaQuery.tablet(`
    padding: 3.2rem 4.8rem 5rem;
  `)}

  ${mediaQuery.desktop(`
    padding: 4rem 6.4rem 5.6rem;
  `)}
`

export const SlideTitle = styled.h2`
  font-size: 2.2rem;
  font-weight: 900;
  line-height: 1.15;
  margin: 0 0 0.8rem;
  color: #fff;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.5);

  ${mediaQuery.tablet(`
    font-size: 3.4rem;
    margin-bottom: 1rem;
  `)}

  ${mediaQuery.desktop(`
    font-size: 4.4rem;
    max-width: 75%;
  `)}
`

export const SlideReleaseDate = styled.p`
  margin: 0;
  font-size: 1.3rem;
  color: rgba(255, 255, 255, 0.85);
  display: flex;
  align-items: baseline;
  gap: 0.6rem;

  strong {
    color: var(--color-highlight);
    font-weight: 900;
  }

  ${mediaQuery.tabletDesktop(`
    font-size: 1.6rem;
  `)}
`

export const NavButton = styled.button<{ $direction: 'prev' | 'next' }>`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  ${({ $direction }) => ($direction === 'prev' ? 'left: 1.2rem;' : 'right: 1.2rem;')}
  z-index: 2;
  width: 3.6rem;
  height: 3.6rem;
  border-radius: 50%;
  border: none;
  background-color: rgba(0, 0, 0, 0.55);
  color: #fff;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.2s ease, color 0.2s ease;

  &:hover {
    background-color: rgba(0, 0, 0, 0.85);
    color: var(--color-highlight);
  }

  &:focus-visible {
    outline: 2px solid var(--color-highlight);
    outline-offset: 2px;
  }

  svg {
    width: 1.8rem;
    height: 1.8rem;
  }

  ${mediaQuery.desktop(`
    width: 4.4rem;
    height: 4.4rem;

    svg {
      width: 2.2rem;
      height: 2.2rem;
    }
  `)}
`

export const DotsWrapper = styled.div`
  position: absolute;
  bottom: 1.4rem;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 0.8rem;

  ${mediaQuery.desktop(`
    bottom: 2rem;
  `)}
`

export const DotButton = styled.button<{ $active: boolean }>`
  width: ${({ $active }) => ($active ? '2.6rem' : '1rem')};
  height: 1rem;
  border-radius: 999px;
  border: none;
  padding: 0;
  cursor: pointer;
  background-color: ${({ $active }) =>
    $active ? 'var(--color-highlight)' : 'rgba(255, 255, 255, 0.45)'};
  transition: width 0.25s ease, background-color 0.25s ease;

  &:hover {
    background-color: ${({ $active }) =>
      $active ? 'var(--color-highlight)' : 'rgba(255, 255, 255, 0.8)'};
  }

  &:focus-visible {
    outline: 2px solid var(--color-highlight);
    outline-offset: 2px;
  }
`
