@extends('layouts.app')

@section('title', 'Artists')

@section('content')
    <link href="{{ asset('css/artists-showcase.css') }}" rel="stylesheet">

    <section class="artists-band" id="artistsBand" aria-label="Artists" aria-roledescription="carousel">
        <div class="container text-center">
            <p class="eyebrow mb-2">MEET THE CREATORS</p>
            <h1 class="artists-title">Our Artists</h1>
            @if ($artists->isNotEmpty())
                <p class="artists-count" id="artistCount" aria-live="polite">1 / {{ $artists->count() }}</p>
            @endif
        </div>

        @if ($artists->isEmpty())
            <p class="text-center text-white-50 py-5 mb-0">No artists yet. Please check back soon.</p>
        @else
            <div class="artists-stage">
                <button type="button" class="artists-arrow artists-arrow--prev" id="artistPrev" aria-label="Previous artist">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>
                </button>

                <div class="artists-viewport" id="artistViewport">
                    <div class="artists-track" id="artistTrack">
                        @foreach ($artists as $artist)
                            <article class="artist-slide tone-{{ $loop->index % 3 }} {{ $loop->first ? 'is-active' : '' }}"
                                     aria-roledescription="slide" aria-label="{{ $loop->iteration }} of {{ $artists->count() }}"
                                     data-artist-name="{{ $artist->name }}"
                                     data-artist-photo="{{ $artist->photo_url }}"
                                     data-artist-count="{{ $artist->artworks_count }}">
                                <div class="artist-photo" aria-hidden="true">
                                    @if ($artist->photo_url)
                                        <img src="{{ $artist->photo_url }}" alt="" loading="lazy" draggable="false">
                                    @else
                                        <span class="artist-initial">{{ \Illuminate\Support\Str::upper(\Illuminate\Support\Str::substr($artist->name, 0, 1)) }}</span>
                                    @endif
                                </div>
                                <div class="artist-info">
                                    <h2 class="artist-name">{{ $artist->name }}</h2>
                                    <p class="artist-meta">{{ $artist->artworks_count }} {{ \Illuminate\Support\Str::plural('artwork', $artist->artworks_count) }}</p>
                                    <button type="button" class="artist-portfolio-trigger artist-cta"
                                            aria-controls="artistPortfolio" aria-expanded="false">View portfolio</button>
                                </div>
                                <template class="artist-artwork-data">
                                    @foreach ($artist->artworks as $art)
                                        <article class="portfolio-art-card">
                                            <a href="{{ route('artwork.show', $art->id) }}" class="portfolio-art-media" aria-label="View {{ $art->title }}">
                                                @if ($art->image_url)
                                                    <img src="{{ $art->image_url }}" alt="{{ $art->title }}" loading="lazy">
                                                @else
                                                    <span>Artwork</span>
                                                @endif
                                            </a>
                                            <div class="portfolio-art-body">
                                                <div class="portfolio-art-heading">
                                                    <div>
                                                        <h3><a href="{{ route('artwork.show', $art->id) }}">{{ $art->title }}</a></h3>
                                                        <p>by {{ $art->artist->name }}</p>
                                                    </div>
                                                    <span class="portfolio-art-price">₱{{ number_format($art->price, 2) }}</span>
                                                </div>
                                                <div class="portfolio-art-actions">
                                                    <form action="{{ route('cart.add', $art->id) }}" method="post">
                                                        @csrf
                                                        <input type="hidden" name="license" value="Personal use">
                                                        <button type="submit" class="portfolio-add-btn" aria-label="Add {{ $art->title }} to cart">Add to cart</button>
                                                    </form>
                                                    <form action="{{ route('wishlist.toggle', $art->id) }}" method="post">
                                                        @csrf
                                                        <button type="submit" class="portfolio-heart-btn" aria-label="Save {{ $art->title }} to wishlist">
                                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/>
                                                            </svg>
                                                        </button>
                                                    </form>
                                                </div>
                                            </div>
                                        </article>
                                    @endforeach
                                </template>
                            </article>
                        @endforeach
                    </div>
                </div>

                <button type="button" class="artists-arrow artists-arrow--next" id="artistNext" aria-label="Next artist">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>
                </button>

                <div class="artists-platform" aria-hidden="true"></div>
            </div>

            <section class="artist-portfolio" id="artistPortfolio" inert aria-hidden="true" aria-live="polite" aria-label="Artist portfolio">
                <div class="container">
                    <div class="artist-portfolio-head">
                        <div>
                            <p>ARTIST PORTFOLIO</p>
                            <h2 id="artistPortfolioName"></h2>
                            <span id="artistPortfolioCount"></span>
                        </div>
                        <button type="button" class="artist-portfolio-close" id="artistPortfolioClose" aria-label="Close portfolio">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
                        </button>
                    </div>
                    <div class="artist-portfolio-layout">
                        <div class="artist-portfolio-grid" id="artistPortfolioGrid"></div>
                        <div class="artist-portfolio-card-slot" id="artistPortfolioCardSlot" aria-label="Selected artist"></div>
                    </div>
                </div>
            </section>
        @endif
    </section>

    <script src="{{ asset('js/artists-showcase.js') }}" defer></script>
@endsection
