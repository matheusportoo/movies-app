import { useState, useEffect, useCallback, useRef } from 'react'
import type { KeyboardEvent, TouchEvent } from 'react'

import { IMAGE_PATH } from '@/features/movies/api/constants'
import type { Movie } from '@/features/movies/api/types'
import { formatDate } from '@/shared/utils/format-date'
import * as S from './style'

const AUTO_PLAY_INTERVAL_MS = 6000
const SWIPE_THRESHOLD_PX = 50

interface FeaturedCarouselProps {
  movies: Movie[]
  isFetching?: boolean
}

const getMovieImageUrl = (movie: Movie): string | null => {
  if (movie.backdrop_path) {
    return `${IMAGE_PATH('backdrop')}${movie.backdrop_path}`
  }

  if (movie.poster_path) {
    return `${IMAGE_PATH('poster2x')}${movie.poster_path}`
  }

  return null
}

const FeaturedCarousel = ({ movies, isFetching = false }: FeaturedCarouselProps) => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const touchStartX = useRef<number | null>(null)

  const totalSlides = movies.length

  const goToNext = useCallback(() => {
    if (totalSlides <= 1) return
    setActiveIndex((prev) => (prev + 1) % totalSlides)
  }, [totalSlides])

  const goToPrev = useCallback(() => {
    if (totalSlides <= 1) return
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides)
  }, [totalSlides])

  useEffect(() => {
    if (activeIndex >= totalSlides && totalSlides > 0) {
      setActiveIndex(0)
    }
  }, [activeIndex, totalSlides])

  useEffect(() => {
    if (isFetching || isPaused || totalSlides <= 1) return

    const timer = window.setInterval(goToNext, AUTO_PLAY_INTERVAL_MS)
    return () => window.clearInterval(timer)
  }, [isFetching, isPaused, totalSlides, goToNext])

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      goToNext()
    } else if (event.key === 'ArrowLeft') {
      goToPrev()
    }
  }

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null
  }

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return

    const touchEndX = event.changedTouches[0]?.clientX
    if (typeof touchEndX === 'number') {
      const delta = touchStartX.current - touchEndX
      if (Math.abs(delta) >= SWIPE_THRESHOLD_PX) {
        if (delta > 0) {
          goToNext()
        } else {
          goToPrev()
        }
      }
    }

    touchStartX.current = null
  }

  if (isFetching) {
    return (
      <S.CarouselWrapper aria-busy="true" aria-label="Featured playing movies">
        <S.CarouselSkeleton />
      </S.CarouselWrapper>
    )
  }

  if (totalSlides === 0) {
    return null
  }

  return (
    <S.CarouselWrapper
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured playing movies"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <S.CarouselTrack $activeIndex={activeIndex}>
        {movies.map((movie) => {
          const imageUrl = getMovieImageUrl(movie)
          const formattedDate = formatDate(movie.release_date)

          return (
            <S.CarouselSlide key={movie.id}>
              <S.SlideLink to={`/movies/${movie.id}`}>
                {imageUrl && <S.SlideImage src={imageUrl} alt={movie.title} />}
                <S.SlideOverlay>
                  <S.SlideTitle>{movie.title}</S.SlideTitle>
                  {formattedDate && (
                    <S.SlideReleaseDate>
                      <span>release date:</span>
                      <strong>{formattedDate}</strong>
                    </S.SlideReleaseDate>
                  )}
                </S.SlideOverlay>
              </S.SlideLink>
            </S.CarouselSlide>
          )
        })}
      </S.CarouselTrack>

      {totalSlides > 1 && (
        <>
          <S.NavButton
            type="button"
            $direction="prev"
            onClick={goToPrev}
            aria-label="Previous movie"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </S.NavButton>

          <S.NavButton
            type="button"
            $direction="next"
            onClick={goToNext}
            aria-label="Next movie"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </S.NavButton>

          <S.DotsWrapper role="tablist" aria-label="Select featured movie">
            {movies.map((movie, index) => (
              <S.DotButton
                key={movie.id}
                type="button"
                role="tab"
                $active={index === activeIndex}
                aria-selected={index === activeIndex}
                aria-label={`Show ${movie.title}`}
                onClick={() => setActiveIndex(index)}
              />
            ))}
          </S.DotsWrapper>
        </>
      )}
    </S.CarouselWrapper>
  )
}

export default FeaturedCarousel
