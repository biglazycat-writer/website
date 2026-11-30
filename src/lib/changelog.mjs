import { marked } from 'marked';

const DATE = /\d{4}-\d{2}-\d{2}/;

/**
 * @typedef {{version: string, date: string, anchor: string, html: string}} ChangelogEntry
 */

/**
 * 把一份发布日志 Markdown 拆成「一个版本一项」。
 *
 * 约定只有一个：每个版本用 `## 版本号 · 发布日期` 开头（分隔符·空格– 横线都认，日期可省）。
 * 其余交给 Markdown 渲染——列表、加粗、`### 新增` 之类的小标题、链接、图片都能用，
 * 写的人不必记任何语法之外的东西。文件里的 `<!-- -->` 说明注释会先被剥掉，不会被当成正文。
 *
 * @param {string} markdown
 * @returns {ChangelogEntry[]}
 */
export function parseChangelog(markdown) {
  const source = markdown.replace(/<!--[\s\S]*?-->/g, '');
  return source
    .split(/^##[ \t]+/m)
    .slice(1)
    .map((block) => {
      const [heading, ...body] = block.split('\n');
      const date = (heading.match(DATE) ?? [''])[0];
      // 去掉日期后剩下的就是版本号，再把残留的分隔符和括号削掉
      const version = heading
        .replace(DATE, '')
        .replace(/[·|–—()（）\s-]+$/g, '')
        .trim();
      return {
        version,
        date,
        // 版本号里的点换成 -，做成可以分享的锚点：#v0-4-17
        anchor: `v${version.replace(/[^\w]+/g, '-').replace(/^-|-$/g, '')}`,
        html: marked.parse(body.join('\n'), { async: false }).trim(),
      };
    })
    .filter((entry) => entry.version);
}
