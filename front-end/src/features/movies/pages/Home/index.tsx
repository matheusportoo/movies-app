import Container from '@/shared/components/Container'
import FeaturedCarousel from '@/features/movies/components/FeaturedCarousel'
import ListingMoviesByCategory from '@/features/movies/components/ListingMoviesByCategory'
import { useHomeCategories } from '@/features/movies/hooks/useHomeCategories'
import * as S from './style'

const FEATURED_MOVIES_LIMIT = 5

const HomePage = () => {
  const { categories, isFetching } = useHomeCategories()

  const playingCategory = categories.find(({ slug }) => slug === 'playing')
  const featuredMovies = (playingCategory?.items ?? []).slice(0, FEATURED_MOVIES_LIMIT)

  return (
    <Container>
      <S.PageHomeFeatured>
        <FeaturedCarousel movies={featuredMovies} isFetching={isFetching} />
      </S.PageHomeFeatured>

      {categories.map(({ title, items, slug }, index) => (
        <S.PageHomeListingCategories key={`movies-by-category-${index}`}>
          <ListingMoviesByCategory
            title={title}
            movies={items}
            slug={slug}
            seeMore={`/movies?modality=${slug}`}
            isFetching={isFetching}
          />
        </S.PageHomeListingCategories>
      ))}
    </Container>
  )
}

export default HomePage
