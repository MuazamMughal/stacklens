import type { TopicDefinition } from '@/types/curriculum';

export const LARAVEL_VUE_TOPICS: TopicDefinition[] = [
  {
    id: 39,
    slug: 'laravel-n-plus-one-eager-loading',
    track: 'laravel-vue',
    section: 'B. Eloquent, SQL & Database Performance',
    title: 'N+1 Query Problem (with(), load(), preventLazyLoading())',
    summary:
      'How an innocent API Resource loop fires 101+ SQL queries per page load, and how eager loading + strict mode eliminate it permanently.',
    priority: 'Production Gotcha',
    engine: 'QueryProfiler',
    estimatedMinutes: 7,
    visual: {
      engine: 'QueryProfiler',
      variants: [
        {
          id: 'n-plus-one',
          label: 'Before: Lazy Loading (N+1 Explosion)',
          status: 'slow',
          code: {
            language: 'php',
            filename: 'OrderController.php',
            code: `$orders = Order::latest()->take(50)->get(); // 1 query

return OrderResource::collection($orders);
// Inside OrderResource: $this->customer->name (50 queries)
// + $this->items->count() (50 more queries!)`,
          },
          metrics: [
            { label: 'Total SQL Queries', value: '101 queries', bad: true },
            { label: 'DB Round-Trip Time', value: '340 ms', bad: true },
            { label: 'Connection Saturation', value: 'High (chatty)', bad: true },
          ],
          planRows: [
            {
              stage: 'Query #1',
              detail: 'SELECT * FROM orders ORDER BY created_at DESC LIMIT 50',
              costNote: '2.1 ms',
              highlight: 'neutral',
            },
            {
              stage: 'Queries #2..#51',
              detail: 'SELECT * FROM customers WHERE id = ? (repeated 50×)',
              costNote: '165 ms network RTT',
              highlight: 'danger',
            },
            {
              stage: 'Queries #52..#101',
              detail: 'SELECT * FROM order_items WHERE order_id = ? (repeated 50×)',
              costNote: '173 ms network RTT',
              highlight: 'danger',
            },
          ],
          explanation:
            'Every loop iteration triggers two fresh network round-trips to MySQL/Postgres. Even fast 3ms indexed queries compound into 340ms+ per HTTP request.',
        },
        {
          id: 'eager-loaded',
          label: 'After: Eager Loading + withCount()',
          status: 'optimized',
          code: {
            language: 'php',
            filename: 'OrderController.php',
            code: `$orders = Order::query()
    ->with(['customer:id,name']) // 1 batched WHERE IN query
    ->withCount('items')         // SQL COUNT subquery, 0 item hydration
    ->latest()
    ->take(50)
    ->get();`,
          },
          metrics: [
            { label: 'Total SQL Queries', value: '2 queries' },
            { label: 'DB Round-Trip Time', value: '6.4 ms' },
            { label: 'Memory Saved', value: '~72% less hydration' },
          ],
          planRows: [
            {
              stage: 'Query #1',
              detail: 'SELECT orders.*, (SELECT count(*) FROM order_items...) AS items_count FROM orders LIMIT 50',
              costNote: '4.2 ms',
              highlight: 'success',
            },
            {
              stage: 'Query #2',
              detail: 'SELECT id, name FROM customers WHERE id IN (12, 18, 29, ...)',
              costNote: '2.2 ms',
              highlight: 'success',
            },
          ],
          explanation:
            'Eloquent batches all 50 foreign keys into a single `WHERE id IN (...)` query and computes item counts directly in SQL without hydrating child models.',
        },
      ],
    },
    gotcha: {
      title: 'Hidden N+1 inside Vue/API Resources & `$this->whenLoaded()` omissions',
      symptom:
        'Local dev with 5 seeded rows feels instant (`12ms`), then staging/prod with 100 rows crawls at `1.8s` and spikes RDS CPU.',
      rootCause:
        'API Resources or Blade views access relationship properties that weren’t eager-loaded by the controller—or eager load an entire relation just to call `->count()`.',
      badCode: {
        language: 'php',
        filename: 'AppServiceProvider.php & OrderResource.php',
        code: `// No lazy-loading guard in non-prod!
public function toArray($request): array {
    return [
        'customer' => $this->customer->name, // silently fires SQL query!
        'item_count' => $this->items->count(), // loads ALL item models into RAM!
    ];
}`,
      },
      goodCode: {
        language: 'php',
        filename: 'AppServiceProvider.php & OrderResource.php',
        code: `// In AppServiceProvider::boot()
Model::preventLazyLoading(! app()->isProduction());

// In OrderResource::toArray()
return [
    'customer' => $this->whenLoaded('customer', fn () => $this->customer->name),
    'item_count' => $this->whenCounted('items'),
];`,
      },
      takeaway:
        'Enable `Model::preventLazyLoading(! app()->isProduction())` in every Laravel project so N+1s throw exceptions during local tests instead of shipping to production.',
    },
    stackBridge: {
      mern: {
        toolOrPattern: 'Mongoose `.populate()` / DataLoader (GraphQL) / Prisma `include`',
        summary:
          'MongoDB lacks native server-side SQL joins in simple finds; Mongoose `.populate()` performs a batched `$in` query similar to Laravel `with()`, while GraphQL resolvers use `DataLoader` to batch N+1s.',
      },
      laravelVue: {
        toolOrPattern: 'Eloquent `with()` / `loadMissing()` / `withCount()` + `preventLazyLoading()`',
        summary:
          'Laravel executes batched `WHERE IN` queries and maps child models in PHP memory; `whenLoaded()` keeps API Resources safe across different endpoints.',
      },
    },
    handsOnChecklist: [
      'Add `Model::preventLazyLoading(! app()->isProduction());` in `AppServiceProvider::boot()` and run your PHPUnit/Pest suite.',
      'Replace `->relation->count()` loops with `->withCount("relation")` + `$this->whenCounted()`.',
      'Always include foreign/primary key columns (`id,user_id`) when specifying column constraints in `with("user:id,name")`.',
    ],
    interviewQuestions: [
      {
        question: 'Why does `with("user:name")` fail silently or return `null` in Laravel?',
        whatInterviewersLookFor:
          'Knowing how Eloquent matches parent and child models in PHP memory using the foreign/primary key.',
        modelAnswer:
          'Eloquent runs two separate queries (`orders` and `users WHERE id IN (...)`) and stitches them together in PHP using the `id` key. If you omit `id` from `with("user:id,name")`, Eloquent cannot match the user back to the order.',
      },
      {
        question: 'When is `with()` worse than a SQL `JOIN` or `Cursor`?',
        whatInterviewersLookFor:
          'Understanding memory hydration limits and sorting/filtering by related table columns.',
        modelAnswer:
          'You cannot `ORDER BY` a child column using `with()` because it runs a separate query—you need a `JOIN` or subquery. Also, if a parent has 50,000 child rows, eager loading hydrates all 50,000 Eloquent models into RAM; use `withCount()`, `chunkById()`, or Query Builder instead.',
      },
    ],
    relatedSlugs: ['eloquent-hydration-vs-chunk-cursor', 'sql-indexing-left-prefix-covering'],
  },
];
