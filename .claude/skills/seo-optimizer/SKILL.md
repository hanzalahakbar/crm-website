# SEO Optimizer

Help optimize web pages for search engines with meta tags, technical SEO audits, and content recommendations.

## Triggers

Use this skill when the user:
- `/seo` - Run SEO optimization
- `/meta` - Generate meta tags
- `/og` - Generate Open Graph tags
- "Optimize for SEO"
- "Add meta tags"
- "SEO audit"
- "Make this page SEO friendly"
- "Generate Open Graph tags"
- "Check SEO"
- Asks about titles, descriptions, keywords, or search optimization

## Capabilities

| Feature | Description |
|---------|-------------|
| Meta Tags | Title, description, keywords, robots |
| Open Graph | OG tags for social sharing (Facebook, LinkedIn) |
| Twitter Cards | Twitter-specific meta tags |
| Technical Audit | Heading structure, alt texts, semantic HTML |
| Schema Markup | JSON-LD structured data |
| Content Analysis | Keyword density, readability, internal links |

## Workflow

### Step 1: Identify the Task

Determine what SEO help is needed:
- **Generate**: Create new meta tags, OG tags, schema
- **Audit**: Review existing page for SEO issues
- **Optimize**: Improve existing content for better ranking

### Step 2: Gather Page Information

For meta tag generation, ask for:
- Page URL or purpose
- Target keyword(s)
- Page content summary
- Target audience

For audits, request:
- The HTML/JSX code to review
- Or the page URL/file path

### Step 3: Generate or Audit

Provide actionable output based on the task.

---

## Meta Tags Template

### Basic Meta Tags
```html
<head>
  <!-- Primary Meta Tags -->
  <title>{Title - 50-60 characters}</title>
  <meta name="description" content="{Description - 150-160 characters}" />
  <meta name="keywords" content="{keyword1, keyword2, keyword3}" />
  <meta name="robots" content="index, follow" />
  <meta name="author" content="{Author/Company}" />

  <!-- Viewport -->
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />

  <!-- Canonical -->
  <link rel="canonical" href="{canonical-url}" />
</head>
```

### Open Graph Tags (Facebook, LinkedIn)
```html
<!-- Open Graph -->
<meta property="og:type" content="website" />
<meta property="og:url" content="{page-url}" />
<meta property="og:title" content="{Title - 60 characters}" />
<meta property="og:description" content="{Description - 200 characters}" />
<meta property="og:image" content="{image-url-1200x630}" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:site_name" content="{Site Name}" />
<meta property="og:locale" content="en_US" />
```

### Twitter Card Tags
```html
<!-- Twitter -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:url" content="{page-url}" />
<meta name="twitter:title" content="{Title - 60 characters}" />
<meta name="twitter:description" content="{Description - 200 characters}" />
<meta name="twitter:image" content="{image-url-1200x630}" />
<meta name="twitter:site" content="@{twitter-handle}" />
<meta name="twitter:creator" content="@{author-twitter}" />
```

### React Helmet Example
```jsx
import { Helmet } from 'react-helmet-async'

const SEO = ({ title, description, image, url }) => (
  <Helmet>
    {/* Primary */}
    <title>{title}</title>
    <meta name="description" content={description} />

    {/* Open Graph */}
    <meta property="og:type" content="website" />
    <meta property="og:url" content={url} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:image" content={image} />

    {/* Twitter */}
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
    <meta name="twitter:image" content={image} />
  </Helmet>
)
```

---

## Schema Markup Templates

### Organization
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "{Company Name}",
  "url": "{website-url}",
  "logo": "{logo-url}",
  "sameAs": [
    "https://twitter.com/{handle}",
    "https://linkedin.com/company/{company}",
    "https://facebook.com/{page}"
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "{phone}",
    "contactType": "customer service"
  }
}
</script>
```

### Web Page
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "{Page Title}",
  "description": "{Page Description}",
  "url": "{page-url}",
  "isPartOf": {
    "@type": "WebSite",
    "name": "{Site Name}",
    "url": "{site-url}"
  }
}
</script>
```

### Breadcrumb
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "{base-url}"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "{Category}",
      "item": "{category-url}"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "{Current Page}",
      "item": "{current-url}"
    }
  ]
}
</script>
```

### FAQ
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "{Question 1}",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "{Answer 1}"
      }
    },
    {
      "@type": "Question",
      "name": "{Question 2}",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "{Answer 2}"
      }
    }
  ]
}
</script>
```

---

## SEO Audit Checklist

### Technical SEO
| Check | Requirement |
|-------|-------------|
| Title tag | Present, 50-60 characters, includes keyword |
| Meta description | Present, 150-160 characters, compelling |
| H1 tag | Exactly one per page, includes keyword |
| Heading hierarchy | H1 → H2 → H3 (no skipping levels) |
| Image alt texts | All images have descriptive alt attributes |
| Canonical URL | Present and correct |
| Mobile viewport | Meta viewport tag present |
| HTTPS | Page served over HTTPS |
| Page speed | Images optimized, code minified |

### Content SEO
| Check | Requirement |
|-------|-------------|
| Keyword in title | Primary keyword near the beginning |
| Keyword in H1 | Primary keyword included |
| Keyword in URL | URL contains target keyword |
| Keyword density | 1-2% (not stuffed) |
| Content length | Minimum 300 words for ranking |
| Internal links | Links to related pages |
| External links | Links to authoritative sources |
| Readability | Short paragraphs, clear language |

### Accessibility (affects SEO)
| Check | Requirement |
|-------|-------------|
| Alt texts | Descriptive, not "image1.jpg" |
| Link text | Descriptive, not "click here" |
| Heading structure | Logical and hierarchical |
| Color contrast | Meets WCAG AA (4.5:1) |

---

## Output Format

### For Meta Tag Generation
```
## SEO Tags for: {Page Name}

### Meta Tags
[Generated HTML]

### Open Graph
[Generated HTML]

### Twitter Card
[Generated HTML]

### Notes
- Title: {X} characters (target: 50-60)
- Description: {X} characters (target: 150-160)
- Primary keyword: {keyword}
```

### For SEO Audit
```
## SEO Audit: {Page/Component}

### Score: {X}/10

### Issues Found
| Priority | Issue | Recommendation |
|----------|-------|----------------|
| High | {issue} | {fix} |
| Medium | {issue} | {fix} |
| Low | {issue} | {fix} |

### What's Good
- {positive finding}
- {positive finding}

### Action Items
1. {First priority fix}
2. {Second priority fix}
3. {Third priority fix}
```

---

## Best Practices

### Title Tags
- 50-60 characters max
- Primary keyword near the start
- Brand name at the end (if space)
- Unique per page
- Example: `CRM Dashboard - Manage Contacts & Deals | BrandName`

### Meta Descriptions
- 150-160 characters max
- Include primary keyword naturally
- Include a call-to-action
- Unique per page
- Example: `Streamline your sales process with our CRM dashboard. Track deals, manage contacts, and close more sales. Try free for 14 days.`

### URLs
- Lowercase, hyphen-separated
- Include target keyword
- Keep short and descriptive
- Example: `/crm-dashboard` not `/page?id=123`

### Images
- Descriptive file names: `crm-dashboard-overview.png`
- Alt text describes the image content
- Compressed for fast loading
- Use WebP format when possible

## Constraints

- Do NOT keyword stuff (unnatural repetition)
- Do NOT use hidden text or cloaking
- Do NOT generate misleading meta descriptions
- Do NOT skip heading levels (H1 → H3)
- Always recommend HTTPS
- Keep meta descriptions compelling, not just keyword lists

## Examples

### Example 1: Generate Meta Tags
**User**: "Add SEO tags for the contacts page"
**Claude**: Generates complete meta tags, OG tags, and Twitter cards with appropriate title, description, and keywords for a contacts management page.

### Example 2: Audit Request
**User**: "Check the SEO of this component" + provides code
**Claude**: Reviews the code, checks for title, headings, alt texts, and provides a scored audit with prioritized recommendations.

### Example 3: Schema Markup
**User**: "Add schema for our FAQ page"
**Claude**: Generates JSON-LD FAQPage schema markup ready to paste into the page.
