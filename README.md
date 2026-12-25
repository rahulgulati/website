# website

Personal site, built by GitHub Pages (Jekyll). Empty sections stay hidden.

| To change | Edit |
| --- | --- |
| Tagline, intro, photo, resume path, contact form key | `_config.yml` |
| Resume page | `_data/work.yml`, `_data/education.yml` |
| Product launches | `_data/launches.yml` |
| YouTube videos | `_data/videos.yml` |
| Social profile links | `_data/social.yml` |
| Embedded social posts | `_data/embeds.yml` |
| Blog posts | add `_posts/YYYY-MM-DD-some-title.md` |

A post starts with:

    ---
    title: My post
    image: /assets/posts/cover.jpg   # optional
    featured: 1                      # optional, 1 to 4: shows at the top of the blog with its cover
    ---
