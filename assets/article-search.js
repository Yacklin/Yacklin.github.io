(() => {
    const search = document.getElementById('article-search');
    const query = document.getElementById('article-query');
    const status = document.getElementById('search-status');
    const entries = Array.from(document.querySelectorAll('#article-list > li'), item => ({
        item,
        text: item.textContent.toLowerCase()
    }));

    function filter() {
        const words = query.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
        let count = 0;
        for (const { item, text } of entries) {
            item.hidden = !words.every(word => text.includes(word));
            if (!item.hidden) count++;
        }
        status.textContent = count ? `${count} article${count === 1 ? '' : 's'}` : 'No matching articles. Try another search.';
    }

    query.addEventListener('input', filter);
    window.addEventListener('pageshow', filter);
    filter();
    search.hidden = false;
})();