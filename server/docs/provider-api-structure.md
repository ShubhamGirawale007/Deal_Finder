# DealFinder Provider API Structure

This folder structure is for fetching search results from approved product APIs, affiliate feeds, or partner endpoints.

```text
server/
├── models/
│   └── SearchCache.js
├── services/
│   ├── productSearchService.js
│   ├── productNormalizer.js
│   ├── providerHttpClient.js
│   └── providers/
│       ├── affiliateFeedProviderFactory.js
│       ├── amazonProvider.js
│       ├── flipkartProvider.js
│       ├── cromaProvider.js
│       └── demoProvider.js
└── controllers/
    └── searchController.js
```

## Request Flow

```text
React search page
  ↓
GET /api/search?q=headphones
  ↓
searchController.js
  ↓
productSearchService.js
  ↓
Configured providers run in parallel
  ↓
Normalize products into DealFinder format
  ↓
Save/update products in MongoDB
  ↓
Cache response in SearchCache
  ↓
Return combined products to frontend
```

## Environment Variables

Example for a provider:

```env
AMAZON_SEARCH_URL=https://your-approved-provider.example/search
AMAZON_API_KEY=your_api_key
AMAZON_QUERY_PARAM=q
AMAZON_RESULTS_PATH=items
```

If your API returns:

```json
{
  "data": {
    "products": []
  }
}
```

then set:

```env
AMAZON_RESULTS_PATH=data.products
```

## Expected Product Fields

The normalizer accepts common API fields like:

```js
{
  title: 'Product title',
  image: 'https://...',
  price: 26990,
  originalPrice: 34990,
  rating: 4.5,
  brand: 'Sony',
  category: 'Headphones',
  url: 'https://...',
  discount: 23
}
```

It converts them into the DealFinder product model.

## Important

Do not scrape Amazon, Flipkart, Croma, or any e-commerce website unless their terms clearly allow it. Use official APIs, affiliate APIs, partner feeds, or licensed product datasets.
