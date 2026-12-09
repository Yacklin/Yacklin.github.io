# Yacklin’s personal site

## Adding an article

**For links and on-site search to work, make two changes:** create the article’s HTML file in `articles/`, then add a list item to the root `articles.html`. The file is the route; the list is the search index. No router, build step, or change to `assets/article-search.js` is needed.

### 1. Create the article page

Copy `articles/greater-cheese-hamster-meets-psychedelics.html` to a new file in the **same folder**. For example, use `articles/notes-on-colour.html` for a post titled **Notes on Colour**. Use a unique, lowercase, hyphenated filename and keep it stable after publishing.

- Replace the browser `<title>`, visible `<h1>`, byline, and article body. Write a new `<meta name="description">` rather than leaving the sample story’s description.
- Change the canonical URL and the JSON-LD `mainEntityOfPage` to `https://yacklin.github.io/articles/notes-on-colour.html`. Update the JSON-LD `headline` to match the new title. Keep the block valid JSON: no trailing comma after the last property (for example, `"inLanguage": "en"`).
- Keep `class="articles"` on `<html>` and preserve the `../` prefixes on shared assets and navigation. From inside `articles/`, `../assets/site.css` loads the stylesheet and `../articles.html` goes back to the list. Use `../assets/` for images stored in the root assets folder, too.

### 2. Add the searchable listing

In `articles.html`, insert a new `<li>` **directly inside** the existing `<ul id="article-list" class="article-list">`. Put it first if you want the newest post at the top. Use this example, replacing its title, filename, and summary with yours:

```html
<li>
    <a href="articles/notes-on-colour.html">
        <h2>Notes on Colour</h2>
    </a>
    <p>How indigo shadows and mint highlights change the mood of a spiral.</p>
    <p><small>Tags: colour theory · digital art</small></p>
</li>
```

The link starts with `articles/` (not `../articles/`) because the list page is at the site root. Match the new filename exactly, including case and `.html`.

The search reads the **text of each list item**: title, summary, and any visible tags. Tags are optional. Search ignores case and requires every query word to occur somewhere in the same item, in any order. For the example above, `mint`, `digital art`, and `ART indigo` all match. It does **not** scan the `articles/` folder, fetch article bodies, or read their SEO metadata. A page can open by URL and still be absent from search if you forget its `<li>`.

### 3. Add the URL to the sitemap

For search-engine discovery, add this entry inside `<urlset>` in `sitemap.xml`, using the same public URL as the canonical link:

```xml
<url><loc>https://yacklin.github.io/articles/notes-on-colour.html</loc></url>
```

The sitemap is separate from the on-site search. `robots.txt` already points to it; no per-article edit is needed there.

### 4. Preview and publish

1. Start Live Server **from the repository root** and open `articles.html`. Click the new title, refresh the full article page, and follow **All articles** back. Check that the new page still has its styling and theme toggle.
2. Search for a word in the title, summary, or tags. Try an unrelated query to see the empty state, then clear the field to restore the full list.
3. Commit the new article, `articles.html`, `sitemap.xml`, and any new images. Push to the branch used for Pages deployment. On the first deployment, also include the shared site files, especially `assets/article-search.js`.
4. After deployment, repeat the link and search checks on the public site. If the link returns **404**, check the deployed filename and the link’s case. If all titles appear but the **search field is missing**, check that JavaScript is enabled and that `assets/article-search.js` loads without a 404.
