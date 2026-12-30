export default function sitemap() {
  return [
    {
      url: "https://www.hrumstudio.online",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      alternates: {
        languages: {
          en: "https://www.hrumstudio.online",
          bg: "https://www.hrumstudio.online/bg",
        },
      },
    },
    {
      url: "https://www.hrumstudio.online/bg",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      alternates: {
        languages: {
          en: "https://www.hrumstudio.online",
          bg: "https://www.hrumstudio.online/bg",
        },
      },
    },
    {
      url: "https://www.hrumstudio.online/work/kzm",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.hrumstudio.online/work/musematics",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.hrumstudio.online/products/shotfactory",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.hrumstudio.online/products/family-rhythm",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.hrumstudio.online/products/inbox-radar",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.hrumstudio.online/tours",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: {
        languages: {
          en: "https://www.hrumstudio.online/tours",
          bg: "https://www.hrumstudio.online/bg/tours",
        },
      },
    },
    {
      url: "https://www.hrumstudio.online/bg/tours",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: {
        languages: {
          en: "https://www.hrumstudio.online/tours",
          bg: "https://www.hrumstudio.online/bg/tours",
        },
      },
    },
    {
      url: "https://www.hrumstudio.online/tours/calculator",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: {
        languages: {
          en: "https://www.hrumstudio.online/tours/calculator",
          bg: "https://www.hrumstudio.online/bg/tours/calculator",
        },
      },
    },
    {
      url: "https://www.hrumstudio.online/bg/tours/calculator",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: {
        languages: {
          en: "https://www.hrumstudio.online/tours/calculator",
          bg: "https://www.hrumstudio.online/bg/tours/calculator",
        },
      },
    },
    {
      url: "https://www.hrumstudio.online/privacy",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
      alternates: {
        languages: {
          en: "https://www.hrumstudio.online/privacy",
          bg: "https://www.hrumstudio.online/bg/privacy",
        },
      },
    },
    {
      url: "https://www.hrumstudio.online/bg/privacy",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
      alternates: {
        languages: {
          en: "https://www.hrumstudio.online/privacy",
          bg: "https://www.hrumstudio.online/bg/privacy",
        },
      },
    },
  ];
}