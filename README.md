# Changyuan Zhao 的个人主页

[查看主页](https://changyuanzhao.github.io/) · [查看部署状态](https://github.com/ChangyuanZhao/ChangyuanZhao.github.io/actions)

日常更新可以直接用下表的链接编辑。新增新闻、论文、奖项或学术服务时，也可以双击本地仓库里的 [tools/更新主页.html](tools/更新主页.html)，用表单生成并复制一条记录，然后打开对应的 GitHub 编辑页。表单在浏览器本地运行，无需安装依赖。

| 要更新的内容 | 直接编辑 | 操作 |
| --- | --- | --- |
| 新闻 | [news.yml](https://github.com/ChangyuanZhao/ChangyuanZhao.github.io/edit/main/_data/news.yml) | 在第一条之前添加。日期保留引号，图标可省略。 |
| 论文 | [publications.yml](https://github.com/ChangyuanZhao/ChangyuanZhao.github.io/edit/main/_data/publications.yml) | 在文件末尾追加。期刊和杂志填 `Journal`，会议填 `Conference`。同年后加的排在前面。 |
| 奖项及证书 | [awards.yml](https://github.com/ChangyuanZhao/ChangyuanZhao.github.io/edit/main/_data/awards.yml) | 在第一条之前添加。先[上传证书](https://github.com/ChangyuanZhao/ChangyuanZhao.github.io/upload/main/_pages/images)，再填相对文件名。没有证书时省略 `image`。 |
| 学术服务 | [service.md](https://github.com/ChangyuanZhao/ChangyuanZhao.github.io/edit/main/_includes/content/service.md) | 每项写成一条 Markdown 列表。 |
| 个人简介 | [about.md](https://github.com/ChangyuanZhao/ChangyuanZhao.github.io/edit/main/_pages/about.md) | 直接修改段落。文件开头的 `news_limit` 控制新闻默认展开条数。 |
| 侧栏及联系方式 | [_config.yml](https://github.com/ChangyuanZhao/ChangyuanZhao.github.io/edit/main/_config.yml) | 在 `author` 下更新头像、姓名、单位、地区及个人链接。 |
| 教育及科研经历 | [cv.md](https://github.com/ChangyuanZhao/ChangyuanZhao.github.io/edit/main/_pages/cv.md) | 改动相应列表，保留末尾的奖项引用。 |
| 教学 | [teaching.md](https://github.com/ChangyuanZhao/ChangyuanZhao.github.io/edit/main/_pages/teaching.md) | 每门课或每学期一行。 |
| 导航 | [navigation.yml](https://github.com/ChangyuanZhao/ChangyuanZhao.github.io/edit/main/_data/navigation.yml) | 修改链接文字或排列顺序。 |

在 GitHub 上检查改动后点 **Commit changes** 提交到 `main`。等 Pages 部署通过，再打开网页检查。YAML 使用空格缩进，标题中含有引号或冒号时建议使用表单生成。

页面由 GitHub Pages 和 Jekyll 构建。版式在 `_layouts/` 和 `_includes/`，样式在 `assets/css/site.css`，导航与论文筛选在 `assets/js/site.js`。本地使用的 `tools/` 不发布到主页。字体为 Source Sans 3 和 Source Serif 4，授权文件位于 `assets/fonts/`。

<details>
<summary>原版 AcadHomepage 模板说明及致谢</summary>


<h1 align="center">
AcadHomepage
</h1>

<div align="center">

[![](https://img.shields.io/github/stars/RayeRen/acad-homepage.github.io)](https://github.com/RayeRen/acad-homepage.github.io)
[![](https://img.shields.io/github/forks/RayeRen/acad-homepage.github.io)](https://github.com/RayeRen/acad-homepage.github.io)
[![](https://img.shields.io/github/issues/RayeRen/acad-homepage.github.io)](https://github.com/RayeRen/acad-homepage.github.io)
[![](https://img.shields.io/github/license/RayeRen/acad-homepage.github.io)](https://github.com/RayeRen/acad-homepage.github.io/blob/main/LICENSE)  | [中文文档](./docs/README-zh.md) 
</div>

<p align="center">A Modern and Responsive Academic Personal Homepage</p>

<p align="center">
    <br>
    <img src="docs/screenshot.png" width="100%"/>
    <br>
</p>

Some examples:
- [Demo Page](https://rayeren.github.io/acad-homepage.github.io/)
- [Personal Homepage of the author](https://rayeren.github.io/)

## Key Features
- **Automatically update google scholar citations**: using the google scholar crawler and github action, this REPO can update the author citations and publication citations automatically.
- **Support Google analytics**: you can trace the traffics of your homepage by easy configuration.
- **Responsive**: this homepage automatically adjust for different screen sizes and viewports.
- **Beautiful and Simple Design**: this homepage is beautiful and simple, which is very suitable for academic personal homepage.
- **SEO**: search Engine Optimization (SEO) helps search engines find the information you publish on your homepage easily, then rank it against similar websites.

## Quick Start

1. Fork this REPO and rename to `USERNAME.github.io`, where `USERNAME` is your github USERNAME.
1. Configure the google scholar citation crawler:
    1. Find your google scholar ID in the url of your google scholar page (e.g., https://scholar.google.com/citations?user=SCHOLAR_ID), where `SCHOLAR_ID` is your google scholar ID.
    1. Set GOOGLE_SCHOLAR_ID variable to your google scholar ID in `Settings -> Secrets -> Actions -> New repository secret` of the REPO website with `name=GOOGLE_SCHOLAR_ID` and `value=SCHOLAR_ID`.
    1. Click the `Action` of the REPO website and enable the workflows by clicking *"I understand my workflows, go ahead and enable them"*. This github action will generate google scholar citation stats data `gs_data.json` in `google-scholar-stats` branch of your REPO. When you update your main branch, this action will be triggered. This action will also be trigger 08:00 UTC everyday.
1. Generate favicon using [favicon-generator](https://redketchup.io/favicon-generator) and download all generated files to `REPO/images`.
1. Modify the configuration of your homepage `_config.yml`:
    1. `title`: the title of your homepage
    1. `description`: the description of your homepage
    1. `repository`: USER_NAME/REPO_NAME  
    1. `google_analytics_id` (optional): google analytics ID
    1. SEO Related keys (optional): get these keys from search engine consoles (e.g. Google, Bing and Baidu) and paste here.
    1. `author`: the author information of this homepage, including some other websites, emails, city and univeristy.
    1. More configuration details are described in the comments.
1. Add your homepage content in `_pages/about.md`.
    1. You can use html+markdown syntax just same as jekyll.
    1. You can use a `<span>` tag with class `show_paper_citations` and attribute `data` to display the citations of your paper. Set the data to the google scholar paper ID. For
        ```html
        <span class='show_paper_citations' data='DhtAFkwAAAAJ:ALROH1vI_8AC'></span>
        ``` 
        > Q: How to get the google scholar paper ID?   
        > A: Enter your google scholar homepage and click the paper name. Then you can see the paper ID from `citation_for_view=XXXX`, where `XXXX` is the required paper ID.
1. Your page will be published at `https://USERNAME.github.io`.

## Debug Locally

1. Clone your REPO to local using `git clone`.
1. Install Jekyll building environment, including `Ruby`, `RubyGems`, `GCC` and `Make` following [the installation guide](https://jekyllrb.com/docs/installation/#requirements).
1. Run `bash run_server.sh` to start Jekyll livereload server.
1. Open http://127.0.0.1:4000 in your browser.
1. If you change the source code of the website, the livereload server will automatically refresh.
1. When you finish the modification of your homepage, `commit` your changings and `push` to your remote REPO using `git` command.

# Acknowledges

- AcadHomepage incorporates Font Awesome, which is distributed under the terms of the SIL OFL 1.1 and MIT License.
- AcadHomepage is influenced by the github repo [mmistakes/minimal-mistakes](https://github.com/mmistakes/minimal-mistakes), which is distributed under the MIT License.
- AcadHomepage is influenced by the github repo [academicpages/academicpages.github.io](https://github.com/academicpages/academicpages.github.io), which is distributed under the MIT License.

</details>
