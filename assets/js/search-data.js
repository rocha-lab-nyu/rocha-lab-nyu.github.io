// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-home",
    title: "home",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-people",
          title: "people",
          description: "Current Lab Members",
          section: "Navigation",
          handler: () => {
            window.location.href = "/people/";
          },
        },{id: "nav-research",
          title: "research",
          description: "Our lab&#39;s research addresses fundamental questions in ecological and evolutionary genomics. In particular, we study the genetic mechanisms behind how species adapt and evolve in response to changing environmental conditions, including shifts in climate, habitat, local pathogens, and resource availability.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/research/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-news",
          title: "news",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/news/";
          },
        },{id: "nav-join-us",
          title: "join us",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/joinus/";
          },
        },{id: "post-a-post-with-plotly-js",
        
          title: "a post with plotly.js",
        
        description: "this is what included plotly.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/plotly/";
          
        },
      },{id: "post-a-post-with-image-galleries",
        
          title: "a post with image galleries",
        
        description: "this is what included image galleries could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/photo-gallery/";
          
        },
      },{id: "post-google-gemini-updates-flash-1-5-gemma-2-and-project-astra",
        
          title: 'Google Gemini updates: Flash 1.5, Gemma 2 and Project Astra <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "We’re sharing updates across our Gemini family of models and a glimpse of Project Astra, our vision for the future of AI assistants.",
        section: "Posts",
        handler: () => {
          
            window.open("https://blog.google/technology/ai/google-gemini-update-flash-ai-assistant-io-2024/", "_blank");
          
        },
      },{id: "post-a-post-with-tabs",
        
          title: "a post with tabs",
        
        description: "this is what included tabs in a post could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/tabs/";
          
        },
      },{id: "post-a-post-with-typograms",
        
          title: "a post with typograms",
        
        description: "this is what included typograms code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/typograms/";
          
        },
      },{id: "post-a-post-that-can-be-cited",
        
          title: "a post that can be cited",
        
        description: "this is what a post that can be cited looks like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/post-citation/";
          
        },
      },{id: "post-a-post-with-pseudo-code",
        
          title: "a post with pseudo code",
        
        description: "this is what included pseudo code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/pseudocode/";
          
        },
      },{id: "post-a-post-with-code-diff",
        
          title: "a post with code diff",
        
        description: "this is how you can display code diffs",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/code-diff/";
          
        },
      },{id: "post-a-post-with-advanced-image-components",
        
          title: "a post with advanced image components",
        
        description: "this is what advanced image components could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/advanced-images/";
          
        },
      },{id: "post-a-post-with-vega-lite",
        
          title: "a post with vega lite",
        
        description: "this is what included vega lite code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/vega-lite/";
          
        },
      },{id: "post-a-post-with-geojson",
        
          title: "a post with geojson",
        
        description: "this is what included geojson code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/geojson-map/";
          
        },
      },{id: "post-a-post-with-echarts",
        
          title: "a post with echarts",
        
        description: "this is what included echarts code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/echarts/";
          
        },
      },{id: "post-a-post-with-chart-js",
        
          title: "a post with chart.js",
        
        description: "this is what included chart.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/chartjs/";
          
        },
      },{id: "post-a-post-with-tikzjax",
        
          title: "a post with TikZJax",
        
        description: "this is what included TikZ code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/tikzjax/";
          
        },
      },{id: "post-a-post-with-bibliography",
        
          title: "a post with bibliography",
        
        description: "an example of a blog post with bibliography",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/post-bibliography/";
          
        },
      },{id: "post-a-post-with-jupyter-notebook",
        
          title: "a post with jupyter notebook",
        
        description: "an example of a blog post with jupyter notebook",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/jupyter-notebook/";
          
        },
      },{id: "post-a-post-with-custom-blockquotes",
        
          title: "a post with custom blockquotes",
        
        description: "an example of a blog post with custom blockquotes",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/custom-blockquotes/";
          
        },
      },{id: "post-a-post-with-table-of-contents-on-a-sidebar",
        
          title: "a post with table of contents on a sidebar",
        
        description: "an example of a blog post with table of contents on a sidebar",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/sidebar-table-of-contents/";
          
        },
      },{id: "post-a-post-with-audios",
        
          title: "a post with audios",
        
        description: "this is what included audios could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/audios/";
          
        },
      },{id: "post-a-post-with-videos",
        
          title: "a post with videos",
        
        description: "this is what included videos could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/videos/";
          
        },
      },{id: "post-displaying-beautiful-tables-with-bootstrap-tables",
        
          title: "displaying beautiful tables with Bootstrap Tables",
        
        description: "an example of how to use Bootstrap Tables",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/tables/";
          
        },
      },{id: "post-a-post-with-table-of-contents",
        
          title: "a post with table of contents",
        
        description: "an example of a blog post with table of contents",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/table-of-contents/";
          
        },
      },{id: "post-a-post-with-giscus-comments",
        
          title: "a post with giscus comments",
        
        description: "an example of a blog post with giscus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2022/giscus-comments/";
          
        },
      },{id: "post-displaying-external-posts-on-your-al-folio-blog",
        
          title: 'Displaying External Posts on Your al-folio Blog <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.open("https://medium.com/@al-folio/displaying-external-posts-on-your-al-folio-blog-b60a1d241a0a?source=rss-17feae71c3c4------2", "_blank");
          
        },
      },{id: "post-a-post-with-redirect",
        
          title: "a post with redirect",
        
        description: "you can also redirect to assets like pdf",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/assets/pdf/example_pdf.pdf";
          
        },
      },{id: "post-a-post-with-diagrams",
        
          title: "a post with diagrams",
        
        description: "an example of a blog post with diagrams",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/diagrams/";
          
        },
      },{id: "post-a-distill-style-blog-post",
        
          title: "a distill-style blog post",
        
        description: "an example of a distill-style blog post and main elements",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/distill/";
          
        },
      },{id: "post-a-post-with-twitter",
        
          title: "a post with twitter",
        
        description: "an example of a blog post with twitter",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2020/twitter/";
          
        },
      },{id: "post-a-post-with-disqus-comments",
        
          title: "a post with disqus comments",
        
        description: "an example of a blog post with disqus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/disqus-comments/";
          
        },
      },{id: "post-a-post-with-math",
        
          title: "a post with math",
        
        description: "an example of a blog post with some math",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/math/";
          
        },
      },{id: "post-a-post-with-code",
        
          title: "a post with code",
        
        description: "an example of a blog post with some code",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/code/";
          
        },
      },{id: "post-a-post-with-images",
        
          title: "a post with images",
        
        description: "this is what included images could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/images/";
          
        },
      },{id: "post-a-post-with-formatting-and-links",
        
          title: "a post with formatting and links",
        
        description: "march &amp; april, looking forward to summer",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/formatting-and-links/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-welcome-to-the-rocha-lab-nyu-biology",
          title: 'Welcome to the Rocha Lab @ NYU Biology!',
          description: "",
          section: "News",},{id: "news-rafael-baez-and-kate-lavallee-join-for-a-rotation-welcome-both",
          title: 'Rafael Baez and Kate LaVallee join for a rotation - welcome both!',
          description: "",
          section: "News",},{id: "news-joana-gave-a-guest-lecture-to-the-nyu-women-in-science-wins-group-handling-the-heat-searching-for-adaptation-secrets-in-extreme-terrestrial-biomes",
          title: 'Joana gave a guest lecture to the NYU Women in Science (WINS) group:...',
          description: "",
          section: "News",},{id: "news-kate-lavallee-joined-the-lab-welcome-kate",
          title: 'Kate LaVallee joined the lab! Welcome Kate!',
          description: "",
          section: "News",},{id: "news-welcome-hannah-m-waterman-to-the-lab",
          title: 'Welcome Hannah M. Waterman to the lab!',
          description: "",
          section: "News",},{id: "news-joana-receives-the-nyu-goddard-impact-award-to-study-desert-adaptation-this-is-a-project-part-of-nyu-abu-dhabi",
          title: 'Joana receives the NYU Goddard Impact Award to study desert adaptation. This is...',
          description: "",
          section: "News",},{id: "news-welcome-undergraduate-students-isabel-cantor-and-alexander-graber-to-the-lab",
          title: 'Welcome undergraduate students Isabel Cantor and Alexander Graber to the lab!',
          description: "",
          section: "News",},{id: "news-joana-and-co-authors-pre-print-a-pan-pangenome-illuminates-complex-structural-variation-and-selection-in-humans-chimpanzees-and-bonobos-is-posted-to-biorxiv",
          title: 'Joana and co-authors’ pre-print, “A Pan-pangenome illuminates complex structural variation and selection in...',
          description: "",
          section: "News",},{id: "news-joana-was-a-session-chair-at-peqg-2026-in-asilomar-ca-chairing-the-computational-and-statistical-genetics-and-complex-traits-sessions-and-presented-her-chimpanzee-pangenomics-work-in-the-chairs-keynote-session",
          title: 'Joana was a Session Chair at PEQG 2026 in Asilomar, CA, chairing the...',
          description: "",
          section: "News",},{id: "news-kate-lavallee-received-the-nih-qbist-training-grant-award-in-support-of-her-research-and-training-congratulations",
          title: 'Kate LaVallee received the NIH QBIST training grant award in support of her...',
          description: "",
          section: "News",},{id: "news-welcome-undergraduate-students-lucia-robbie-phoebe-and-christine-to-the-lab",
          title: 'Welcome undergraduate students Lucia, Robbie, Phoebe and Christine to the lab!',
          description: "",
          section: "News",},{id: "news-cynthia-valadon-and-abbie-patalinghug-join-for-a-rotation-welcome-both",
          title: 'Cynthia Valadon and Abbie Patalinghug join for a rotation - welcome both!',
          description: "",
          section: "News",},{id: "news-blair-guo-joined-the-lab-for-her-master-s-welcome-blair",
          title: 'Blair Guo joined the lab for her Master’s! Welcome Blair!',
          description: "",
          section: "News",},{id: "news-joana-joined-the-ai-enabled-search-committee-alongside-romain-lopez-and-search-committee-chair-rahul-satija-running-the-faculty-search-for-a-tenure-track-assistant-professor-of-biology-computational-ai-at-nyu-biology-part-of-nyu-s-artificial-intelligence-initiative",
          title: 'Joana joined the AI-Enabled Search Committee, alongside Romain Lopez and Search Committee Chair...',
          description: "",
          section: "News",},{id: "news-cobi-henry-joins-the-lab-for-her-second-rotation-welcome-cobi",
          title: 'Cobi Henry joins the lab for her second rotation - welcome Cobi!',
          description: "",
          section: "News",},{id: "news-joana-joins-springer-nature-s-genetica-as-guest-editor-with-mónica-lopes-marques-of-adapt-or-die-genetic-diversity-in-response-to-challenging-environments-a-topical-collection-now-open-for-submissions-until-31-july-2027",
          title: 'Joana joins Springer Nature’s Genetica as Guest Editor, with Mónica Lopes-Marques, of Adapt...',
          description: "",
          section: "News",},{id: "news-congratulations-to-robert-sallash-on-receiving-the-undergraduate-research-fund-grant",
          title: 'Congratulations to Robert Sallash on receiving the Undergraduate Research Fund grant!',
          description: "",
          section: "News",},{id: "news-joana-gave-a-seminar-in-the-biology-seminar-series-at-nyu-abu-dhabi",
          title: 'Joana gave a seminar in the Biology Seminar Series at NYU Abu Dhabi....',
          description: "",
          section: "News",},{id: "projects-life-in-extremes",
          title: 'Life in extremes',
          description: "Ecological and evolutionary genomics",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_life-in-extremes/";
            },},{id: "projects-genome-structures",
          title: 'Genome structures',
          description: "The role of structural variation in speciation and adaptation",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_genome-structures/";
            },},{id: "projects-biodiversity-conservation",
          title: 'Biodiversity Conservation',
          description: "Population and conservation genetics",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_african-biodiversity/";
            },},{id: "teachings-data-science-fundamentals",
          title: 'Data Science Fundamentals',
          description: "This course covers the foundational aspects of data science, including data collection, cleaning, analysis, and visualization. Students will learn practical skills for working with real-world datasets.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/data-science-fundamentals/";
            },},{id: "teachings-introduction-to-machine-learning",
          title: 'Introduction to Machine Learning',
          description: "This course provides an introduction to machine learning concepts, algorithms, and applications. Students will learn about supervised and unsupervised learning, model evaluation, and practical implementations.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/introduction-to-machine-learning/";
            },},{
        id: 'social-x',
        title: 'X',
        section: 'Socials',
        handler: () => {
          window.open("https://twitter.com/joanocha", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/joanocha", "_blank");
        },
      },{
        id: 'social-bluesky_username',
        title: 'Bluesky_username',
        section: 'Socials',
        handler: () => {
          window.open("", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=eL8onmAAAAAJ", "_blank");
        },
      },];
