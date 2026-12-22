# Contribute to the AudienceKit wiki

Edit a file in [wiki/](wiki/) on a branch and open a pull request against main.
For a project README, use that project’s repository instead. Shared pages are public and covered by the [MIT license](LICENSE).

For a new article, add a lowercase hyphenated slug to [the ordered list](wiki/index.json)
and create the matching Markdown file. Start with one plain text level-one heading,
a blank line and a one-paragraph summary. Use level-two headings for sections.
Link to another page with `[text](apps.md)` and to other sites with full HTTPS URLs.
Use plain Markdown without embedded HTML or images. Keep existing slugs stable.

Run `node check-wiki.mjs`. Describe the reader’s task, cite sources and explain
how you verified your change. Maintainers check accuracy, links and licensing
before merging. To undo an edit, open a revert pull request.
