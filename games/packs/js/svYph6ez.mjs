import{t as e}from"./C9PdPlD9.mjs";var t=(e,t)=>`select(
        language == $defaultLanguage => ${e}.asset->${t},
        coalesce(
          ${e}.asset->${t},
          *[_type == "translation.metadata" && references(^._id)][0].translations[coalesce(language, _key) == $defaultLanguage][0].value->${e}.asset->${t}
        )
      )`,n=`(dateRange.start == null || dateTime(now()) >= dateTime(dateRange.start))
  && (dateRange.end == null || dateTime(now()) <= dateTime(dateRange.end))`,r=`(dateRange.end != null && dateTime(now()) > dateTime(dateRange.end))`,i=`select(
  dateRange.end != null && dateTime(now()) > dateTime(dateRange.end) => "expired",
  dateRange.start != null && dateTime(now()) < dateTime(dateRange.start) => "upcoming",
  "live"
)`,a=`"image": image{ ..., "asset": asset->{url} }`,o=`"asset": asset->{url, metadata{dimensions{width, height}}}`,s=`
  _id,
  title,
  summary,
  "slug": slug.current,
  dateRange,
  shortTermsAndConditions,
  isDisplayed,
  hidden,
  keepVisibleBeforeStart,
  "windowState": ${i},
  "image": { "asset": ${t(`image`,`{url, altText}`)} }
`,c=`"backgroundImage": backgroundImage{ ..., "asset": asset->{url} }`,l=`
  "body": coalesce(body, [])[]{
    ...,
    "asset": asset->{
      url,
      altText
    }
  }
`,u=`
  templateKind,
  "template": select(
    templateKind == "acquisitionLandingTemplateContentAffiliates" => acquisitionLandingTemplateContentAffiliates{
      ...,
      heroBanner{ ..., ${a}, ${c} },
      secondaryBanner{ ..., ${a}, ${c} },
      textBlock{
        ...,
        blocks[]{
          ...,
          ${l}
        }
      },
      terms{ ..., ${l} }
    },
    templateKind == "acquisitionLandingTemplateContentEventPromotion" => acquisitionLandingTemplateContentEventPromotion{
      ...,
      heroBanner{ ..., ${a}, ${c} },
      multimediaBanner{ ..., ${a}, ${c} },
      textBlock{
        ...,
        blocks[]{
          ...,
          ${l}
        }
      },
      terms{ ..., ${l} }
    },
    templateKind == "acquisitionLandingTemplateContentGeneral" => acquisitionLandingTemplateContentGeneral{
      ...,
      heroBanner{ ..., ${a}, ${c} },
      contentSection{
        ...,
        secondaryBannerOne{ ..., ${a}, ${c} },
        secondaryBannerTwo{ ..., ${a}, ${c} }
      },
      textBlock[]{
        ...,
        ${l}
      },
      richTextAccordion{ ..., ${l} },
      terms{ ..., ${l} }
    },
    templateKind == "acquisitionLandingTemplateContentSponsorships" => acquisitionLandingTemplateContentSponsorships{
      ...,
      banner{
        ...,
        heroBanner{ ..., ${a}, ${c} },
        multimediaHeroBanner{ ..., ${a} }
      },
      multimediaSecondaryBanners{
        ...,
        banner1{ ..., ${a} },
        banner2{ ..., ${a} }
      },
      terms{ ..., ${l} }
    },
    templateKind == "acquisitionLandingTemplateContentSeo" => acquisitionLandingTemplateContentSeo{
      ...,
      hero{
        ...,
        artwork{ ..., ${o} },
        backgroundImage{ ..., ${o} }
      },
      sections[]{
        ...,
        image{ ..., ${o} },
        poster{ ..., ${o} },
        ${l},
        "promotions": promotions[]->{ ${s} }
      },
      terms{
        ...,
        ${l},
        "promotionTerms": select(
          defined(promotion->termsAndConditions[0]._type) => promotion->termsAndConditions[]{
            ...,
            asset->{url, altText}
          },
          promotion->termsAndConditions
        )
      }
    }
  )
`,d=e(`(
  *[_type == "acquisitionLandingPage" && (__i18n_lang == $lang || language == $lang) && slug.current == $slug] +
  *[_type == "acquisitionLandingPage" && (__i18n_lang == $defaultLanguage || language == $defaultLanguage) && slug.current == $slug]
)[0]{
  pageTitle,
  signupCode,
  pageVariant,
  scheduledPost,
  dateRange,
  keepVisibleBeforeStart,
  keepVisibleAfterEnd,
  hidden,
  visibleTo,
  hasRestrictedCountries,
  restrictedCountries,
  seoTitle,
  seoDescription,
  "hreflangList": select(
    (__i18n_lang == $defaultLanguage || language == $defaultLanguage) => hreflangList,
    defined(__i18n_base) => __i18n_base->hreflangList,
    *[_type == "translation.metadata" && references(^._id)][0].translations[coalesce(language, _key) == $defaultLanguage][0].value->hreflangList
  ),
  robots,
  canonical,
  noindex,
  nofollow,
  jsonLd,
  'thumbnail': {
    'asset': thumbnail.asset->{url}
  },
  thumbnailAlt,
  ${u}
}`,{operationName:`FetchAffiliateAcquisitionLandingPage`}),f=e(`(
    *[_type == "affiliate-faq-page" && (__i18n_lang == $lang || language == $lang) && slug.current == $slug ] +
    *[_type == "affiliate-faq-page" && (__i18n_lang == $defaultLanguage || language == $defaultLanguage) && slug.current == $slug ]
)[0]
  {
    faqGeneralItems,
    faqAffiliateProgramItems,
    faqEarnAndPaymentItems,
    seoTitle,
    seoDescription,
    "hreflangList": select(
      (__i18n_lang == $defaultLanguage || language == $defaultLanguage) => hreflangList,
      defined(__i18n_base) => __i18n_base->hreflangList,
      *[_type == "translation.metadata" && references(^._id)][0].translations[coalesce(language, _key) == $defaultLanguage][0].value->hreflangList
    ),
    robots,
    jsonLd,
    'thumbnail': {
      'asset': thumbnail.asset->{url} 
    },
    thumbnailAlt,
  }
`,{operationName:`FetchAffiliateFaqPage`}),p=e(`(
    *[_type == "affiliate-overview-page" && (__i18n_lang == $lang || language == $lang) && slug.current == $slug ] +
    *[_type == "affiliate-overview-page" && (__i18n_lang == $defaultLanguage || language == $defaultLanguage) && slug.current == $slug ]
)[0]
  {
    affiliateOverviewHeroBanner,
    affiliateOverviewReferralLink,
    affiliateOverviewPartnerWithUs {
      ...,
      'bannerImageDesktop': {
        'asset': bannerImageDesktop.asset->{url}
      },
      'bannerImageMobile': {
        'asset': bannerImageMobile.asset->{url}
      }
    },
    affiliateOverviewExclusiveAdvantages,
    affiliateOverviewCommissionRules,
    affiliateOverviewTemplate,
    faqItems,
    seoTitle,
    seoDescription,
    "hreflangList": select(
      (__i18n_lang == $defaultLanguage || language == $defaultLanguage) => hreflangList,
      defined(__i18n_base) => __i18n_base->hreflangList,
      *[_type == "translation.metadata" && references(^._id)][0].translations[coalesce(language, _key) == $defaultLanguage][0].value->hreflangList
    ),
    robots,
    jsonLd,
    'thumbnail': {
      'asset': thumbnail.asset->{url} 
    },
    thumbnailAlt,
} `,{operationName:`FetchAffiliateOverviewPage`}),m=e(`(
  *[_type == "affiliate-overview-dk-page" && (language == $lang) && slug.current == $slug ] +
  *[_type == "affiliate-overview-dk-page" && (language == $defaultLanguage) && slug.current == $slug ]
)[0]
{
  affiliateOverviewHeroBannerDK {
    title, 
    subtitle,
    'heroImage' : {
      'asset' : heroImage.asset->{url}
    }
  },
  affiliatePartnerCTABlockDK,
  affiliateOverviewHowToJoinAffiliateProgramDK,
  affiliateOverviewRewardsPlansDK,
  affiliateOverviewTemplate,
  faqItems,
  seoTitle,
  seoDescription,
      "hreflangList": select(
    (language == $defaultLanguage) => hreflangList,
    *[_type == "translation.metadata" && references(^._id)][0].translations[coalesce(language, _key) == $defaultLanguage][0].value->hreflangList
  ),
  robots,
  jsonLd,
  'thumbnail': {
    'asset': thumbnail.asset->{url} 
  },
  thumbnailAlt,
  }
`,{operationName:`FetchAffiliateOverviewPageDK`});e(`
  coalesce(
    *[_type == "banner"
      && isDisplayed != false
      && language == $lang
      && (dateRange.start == null || dateTime(now()) >= dateTime(dateRange.start))
      && (dateRange.end == null || dateTime(now()) <= dateTime(dateRange.end))
      && !(_id in path("drafts.**"))
      && slug.current match $slug
    ][0],
    *[_type == "banner"
      && isDisplayed != false
      && language == $defaultLanguage
      && (dateRange.start == null || dateTime(now()) >= dateTime(dateRange.start))
      && (dateRange.end == null || dateTime(now()) <= dateTime(dateRange.end))
      && !(_id in path("drafts.**"))
      && slug.current match $slug
    ][0]
  )
`,{operationName:`FetchBanner`});var h=e(`{
  "blogs": *[
    _type == "blog"
    && isDisplayed != false
    && language == $lang
    && dateTime(postDate) <= dateTime($currentDate) 
    && !(_id in path("drafts.**"))
  ] | order(postDate desc) [$start...$end] { title, summary, postDate, slug },
  "fallbackBlogs": select($lang != $defaultLanguage => 
    *[
      _type == "blog"
      && isDisplayed != false
      && language == $defaultLanguage
      && dateTime(postDate) <= dateTime($currentDate) 
      && !(_id in path("drafts.**"))
    ] | order(postDate desc) [$start...$end] { title, summary, postDate, slug },
    []
  ),
  "categorySlugsWithBlogs": array::unique(
    *[
      _type == "blog"
      && isDisplayed != false
      && language == $lang
      && dateTime(postDate) <= dateTime($currentDate)
      && !(_id in path("drafts.**"))
    ].categories[]->slug.current
    + select($lang != $defaultLanguage =>
      *[
        _type == "blog"
        && isDisplayed != false
        && language == $defaultLanguage
        && dateTime(postDate) <= dateTime($currentDate)
        && !(_id in path("drafts.**"))
      ].categories[]->slug.current,
      []
    )
  )[defined(@)],
  "categories" : *[
    _type == 'category'
    && language == $lang
    && slug.current != 'community'
    && !(_id in path("drafts.**"))
  ] {
    ...,
    name,
    'slug': { 
      'current': slug.current
    },
    'image': {
      'asset': image.asset->{
        url,
        altText
      }
    },
  },
  "fallbackCategories" : select($lang != $defaultLanguage => 
    *[
      _type == 'category'
      && language == $defaultLanguage
      && slug.current != 'community'
      && !(_id in path("drafts.**"))
    ] {
      ...,
      name,
      'slug': {
        'current': slug.current
      },
      'image': {
        'asset': image.asset->{
          url,
          altText
        }
      },
    },
    [],
  ),
}`,{operationName:`FetchBlogs`}),g=e(`{
  "blogs": *[
    _type == "blog"
    && isDisplayed != false
    && language == $lang
    && dateTime(postDate) <= dateTime($currentDate) 
    && !(_id in path("drafts.**")) 
    && references(*[_type == 'category' && slug.current == $category]._id)
  ] | order(postDate desc) [$start...$end] {
    ...,
    'tags': tags[]->{
      name
    },
    'author': author->{
      name
    },
  },
  "fallbackBlogs": select($lang != $defaultLanguage =>
    *[
      _type == "blog"
      && isDisplayed != false
      && language == $defaultLanguage
      && dateTime(postDate) <= dateTime($currentDate) 
      && !(_id in path("drafts.**")) 
      && references(*[_type == 'category' && slug.current == $category]._id)
    ] | order(postDate desc) [$start...$end] {
      ...,
      'tags': tags[]->{
        name,
      },
      'author': author->{
        name
      },
    },
    []
  ),
  "categories" : *[
    _type == 'category'
    && language == $lang
    && slug.current != 'community'
    && !(_id in path("drafts.**"))
  ] {
    name,
    'slug': { 
      'current': slug.current 
    },
    'image': {
      'asset': image.asset->{
        url,
        altText
      }
    },
  },
  "fallbackCategories" : select($lang != $defaultLanguage => 
    *[
      _type == 'category' 
      && language == $defaultLanguage
      && slug.current != 'community'
      && !(_id in path("drafts.**"))
    ] {
      name,
      'slug': {
        'current': slug.current
      },
      'image': {
        'asset': image.asset->{
          url,
          altText
        }
      },
    },
    [],
   )
 }`,{operationName:`FetchAllCategoryBlogs`}),_=e(`{ 
  "blogs": *[
    _type == "blog"
    && isDisplayed != false
    && _id != $id 
    && language == $lang
    && dateTime(postDate) < dateTime($currentDate) 
    && !(_id in path("drafts.**")) &&
    references(*[_type == "tag" && slug.current in $tagsArray]._id)
  ] | order(_createdAt desc) [0...6] {
    ...,
    'tags': tags[]->{
      name
    },
    'author':  author->{
      name
    },
  },
  "fallbackBlogs": select($lang != $defaultLanguage => 
    *[
      _type == "blog"
      && isDisplayed != false
      && _id != $id 
      && language == $defaultLanguage
      && dateTime(postDate) < dateTime($currentDate) && 
      !(_id in path("drafts.**")) &&
      references(*[_type == "tag" && slug.current in $tagsArray]._id)
    ] | order(_createdAt desc) [0...6] {
      ...,
      'tags': tags[]->{
        name
      },
      'author': author->{
        name
      },
    },
    []
  )
}`,{operationName:`FetchRelatedPostsWithTags`}),v=e(`{ 
  "blogs": *[
    _type == "blog"
    && isDisplayed != false
    && _id != $id 
    && language == $lang
    && dateTime(postDate) < dateTime($currentDate) && 
    !(_id in path("drafts.**"))
  ] | order(_createdAt desc) [0...6] {
    ...,
    'tags': tags[]->{
      name
    },
    'author': author->{
      name
    },
  },
  "fallbackBlogs": select($lang != $defaultLanguage => 
    *[
      _type == "blog"
      && isDisplayed != false
      && _id != $id 
      && language == $defaultLanguage
      && dateTime(postDate) < dateTime($currentDate) && 
      !(_id in path("drafts.**"))
    ] | order(_createdAt desc) [0...6] {
      ...,
      'tags': tags[]->{
        name
      },
      'author': author->{
        name
      },
    },
    []
  )
}`,{operationName:`FetchRelatedPostsNoTags`}),y=e(`
{
  "blog": *[
    _type == "blog"
    && isDisplayed != false
    && slug.current == $slug
    && dateTime(postDate) <= dateTime($currentDate)
    && language == $lang
    && !(_id in path("drafts.**"))
  ][0] {
    ..., 
    "content": content[] {
      ...,
      asset->{url, altText},
    },
    'tags': tags[]->{
      name,
      slug
    },
    "categories": categories[]->{
      name,
      slug
    },
    'author': author->{
      name
    },
    'image': {
      'asset': image.asset->{
        url,
        altText
      }
    },
    'hreflangList': select(
      language == $defaultLanguage => hreflangList,
      *[_type == "translation.metadata" && references(^._id)][0].translations[coalesce(language, _key) == $defaultLanguage][0].value->hreflangList
    )
  },
  "fallbackBlog": select($lang != $defaultLanguage =>
    *[
      _type == 'blog' 
      && slug.current == $slug
      && dateTime(postDate) <= dateTime($currentDate)
      && language == $defaultLanguage
      && !(_id in path("drafts.**"))
    ][0] {
      ...,
      "content": content[] {
        ...,
        asset->{
          url,
          altText
        },
      },
      'tags': tags[]->{
        name,
        slug,
      },
      "categories": categories[]->{
        name,
        slug
      },
      'author': author->{
        name
        },
      'image': {
        'asset': image.asset->{
          url,
          altText
        }
      },
    },
    []
  )
}`,{operationName:`FetchSingleNewsArticle`}),b=e(`
{
  "heroes": *[
    _type == "hero" 
    && language == $lang
    && isDisplayed != false
    && references(*[_type == 'category' && slug.current == $category]._id)
    && (dateRange.start == null || dateTime(now()) >= dateTime(dateRange.start))
    && (dateRange.end == null || dateTime(now()) <= dateTime(dateRange.end))
    && !(_id in path("drafts.**"))] | order(orderRank)
  {
    _id,
    buttonLink,
    link,
    title,
    description,
    'backgroundImage': {
      'asset': ${t(`backgroundImage`,`{url, altText, metadata{blurHash}}`)}
    },
    'tag': {
      'name': tag->name,
      'slug': tag->slug.current,
      'icon': tag->icon
    },
    primaryDetails,
    secondaryDetails
  },
  "fallbackHeroes": select(
    $lang != $defaultLanguage => *[
      _type == "hero" 
      && language == $defaultLanguage
      && isDisplayed != false
      && references(*[_type == 'category' && slug.current == $category]._id)
      && (dateRange.start == null || dateTime(now()) >= dateTime(dateRange.start))
      && (dateRange.end == null || dateTime(now()) <= dateTime(dateRange.end))
      && !(_id in path("drafts.**"))] | order(orderRank)
    {
      _id,
      buttonLink,
      link,
      title,
      description,
      'backgroundImage': {
        'asset': ${t(`backgroundImage`,`{url, altText, metadata{blurHash}}`)}
      },
      'tag': {
        'name': tag->name,
        'slug': tag->slug.current,
        'icon': tag->icon
      },
      primaryDetails,
      secondaryDetails
    },
    []
  )
}`,{operationName:`FetchHeroes`,cache:{enabled:!0,ttlMs:6e5}}),x=e(`
coalesce(
  *[slug.current == $slug && _type == 'info' && (__i18n_lang == $lang || language == $lang) && !(_id in path("drafts.**"))][0],
  *[slug.current == $slug && _type == 'info' && (__i18n_lang == $defaultLanguage || language == $defaultLanguage) && !(_id in path("drafts.**"))][0]
){
  content,
  slug,
  title
}`,{operationName:`FetchInfoQuery`}),S=e(`
    coalesce(
*[_type == 'join' && promoCode == $entry && (__i18n_lang == $lang || language == $lang) && !(_id in path("drafts.**"))][0],  
*[_type == 'join' && promoCode == $entry && (__i18n_lang == $defaultLanguage || language == $defaultLanguage) && !(_id in path("drafts.**"))][0]
) {
  ...,
  'primaryImage': {
    'asset': primaryImage.asset->{url, altText}
  },
  'backgroundAnimation': {
    'asset': backgroundAnimation.asset->{ url }
  },
  'hreflangList': select(
    (__i18n_lang == $defaultLanguage || language == $defaultLanguage) => hreflangList,
    defined(__i18n_base) => __i18n_base->hreflangList,
    *[_type == "translation.metadata" && references(^._id)][0].translations[coalesce(language, _key) == $defaultLanguage][0].value->hreflangList
  )
}
`,{operationName:`FetchSingleJoinPage`}),C=e(`(
    *[_type == "licensePage" && (__i18n_lang == $lang || language == $lang) && slug.current == $slug ] +
    *[_type == "licensePage" && (__i18n_lang == $defaultLanguage || language == $defaultLanguage) && slug.current == $slug ]
)[0]
  {
    licenseItems[] {
      icon {
        asset-> {
          url
        }
      },
      iconAlt,
      title,
      body,
      _key
    },
    seoTitle,
    seoDescription,
    canonical,
    hreflangList,
    robots,
    jsonLd,
  }
`,{operationName:`FetchLicensePage`}),w=e(`
coalesce(
  *[slug.current == $slug && _type == 'partner' && (__i18n_lang == $lang || language == $lang) && !(_id in path("drafts.**"))][0],  
  *[slug.current == $slug && _type == 'partner' && (__i18n_lang == $defaultLanguage || language == $defaultLanguage) && !(_id in path("drafts.**"))][0]
){
  ...,
  'bannerImage': { 'asset': bannerImage.asset->{ url }  },
  'firstSectionImage': { 'asset': firstSectionImage.asset->{ url }  },
  'secondSectionImage': { 'asset': secondSectionImage.asset->{ url }  },
  'timeline': timeline[]{ ..., 'asset': asset->{ url }  },
  'ctaImageOne': { 'asset': ctaImageOne.asset->{ url }  },
  'ctaImageTwo': { 'asset': ctaImageTwo.asset->{ url }  },
  'hreflangList': select(
    (__i18n_lang == $defaultLanguage || language == $defaultLanguage) => hreflangList,
    defined(__i18n_base) => __i18n_base->hreflangList,
    *[_type == "translation.metadata" && references(^._id)][0].translations[coalesce(language, _key) == $defaultLanguage][0].value->hreflangList
  )
}
`,{operationName:`FetchPartner`}),T=e(`
{
  "policies": *[
    _type == 'policy' && language == $defaultLanguage && !(_id in path("drafts.**"))
  ] | order(orderRank) {
    title,
    slug
  },
  "languagePolicies": select(
    $lang != $defaultLanguage => *[
      _type == 'policy' && language == $lang && !(_id in path("drafts.**"))
    ] {
      title,
      slug
    },
    []
  )
}
`,{operationName:`FetchPolicyMenu`}),E=e(`
  coalesce(
    *[_type == 'policy' && slug == $slug && language == $lang && !(_id in path("drafts.**"))][0],
    *[_type == 'policy' && slug == $slug && language == $defaultLanguage && !(_id in path("drafts.**"))][0]
  ) {
    ...,
    'hreflangList': select(
      language == $defaultLanguage => hreflangList,
      *[_type == "translation.metadata" && references(^._id)][0].translations[coalesce(language, _key) == $defaultLanguage][0].value->hreflangList
    )
  }
`,{operationName:`FetchPolicy`}),D=`(__i18n_lang == $lang || language == $lang)`,O=`isDisplayed != false
  && hidden != true
  && ((${n}) || (${r} && keepVisibleAfterEnd == true))
  && !(_id in path("drafts.**"))
  && (${D} || ($lang != $defaultLanguage
    && (__i18n_lang == $defaultLanguage || language == $defaultLanguage)
    && select(
      defined(__i18n_refs) => !($lang in __i18n_refs[]._key),
      !defined(*[_type == "translation.metadata" && references(^._id)][0].translations[coalesce(language, _key) == $lang][0].value->_id)
    )))`,k=`order(
    select(${r} => 1, 0) asc,
    select(${D} => 0, 1) asc,
    orderRank
  )`,A=6e5,j=`{
    "promotions": * [
        _type == "promotionFresh"
        && (__i18n_lang == $lang || language == $lang)
        && isDisplayed != false
        && hidden != true
        && ${n}
        && references(*[_type == 'category' && slug.current == $category]._id)
        && !(_id in path("drafts.**"))
      ]
    | order(orderRank) [$start...$end]
    {
      ...,
      'image': {
        'asset': ${t(`image`,`{ url, altText }`)}
      },
    },
    "totalPromotionsCount": count(*[_type == "promotionFresh" && (__i18n_lang == $lang || language == $lang) && isDisplayed != false
      && hidden != true && references(*[_type == 'category' && slug.current == $category]._id)
      && ${n}
      && !(_id in path("drafts.**"))]
    ),
    "category": coalesce(* [_type == "category"  &&  (__i18n_lang == $lang || language == $lang)  && slug.current == $category][0].name,
    * [_type == "category"  &&  (__i18n_lang == $defaultLanguage || language == $defaultLanguage)  && slug.current == $category][0].name),
}`,M=e(j,{operationName:`FetchSanityPromotionsByCategoryWithCategories`,cache:{enabled:!0,ttlMs:A}}),N=`{
    "promotions": *[
        _type == "promotionFresh"
        && ${O}
        && references(*[_type == 'category' && slug.current == $category]._id)
      ]
    | ${k} [$start...$end]
    {
      _id,
      title,
      slug {
        current
      },
      dateRange {
        start,
        end
      },
      'image': {
        'asset': ${t(`image`,`{ url, altText }`)}
      },
      summary,
      shortTermsAndConditions,
      "ended": ${r},
    },
    "category": coalesce(* [_type == "category"  &&  (__i18n_lang == $lang || language == $lang)  && slug.current == $category][0].name,
    * [_type == "category"  &&  (__i18n_lang == $defaultLanguage || language == $defaultLanguage)  && slug.current == $category][0].name),
}`,ee=e(N,{operationName:`FetchListedPromotionsByCategory`,cache:{enabled:!0,ttlMs:A}}),P=e(`{
  "promotions":  *[_type == "promotionFresh" && ${O}]
    | ${k} [$start...$end] {
          _id,
          title,
          slug {
            current
          },
          dateRange {
            start,
            end
          },
          'image': {
            'asset': ${t(`image`,`{ url }`)}
          },
          summary,
          shortTermsAndConditions,
          "ended": ${r},
        },
  "categories":  *[_type == 'category' &&  (__i18n_lang == $lang || language == $lang) 
      && !(_id in path("drafts.**"))] {
        ...,
          name,
          slug {
            current
          },
          'image': {
            'asset': image.asset->{url,altText}
          },
        },
   "fallbackCategories":  *[_type == 'category' && (__i18n_lang == $defaultLanguage || language == $defaultLanguage) 
   && !(_id in path("drafts.**"))] {
     ...,
          name,
          slug {
            current
          },
          'image': {
            'asset': image.asset->{url,altText}
          },
        }
  } `,{operationName:`FetchPromotionsWithCategories`,cache:{enabled:!0,ttlMs:6e5}}),F=`{
  "promotion": coalesce(*[
  _type == "promotionFresh"
  && (__i18n_lang == $lang || language == $lang)
  && !(_id in path("drafts.**"))
  && isDisplayed != false
  && $slug == slug.current][0],
  *[
  _type == "promotionFresh"
  && (__i18n_lang == $defaultLanguage || language == $defaultLanguage)
  && isDisplayed != false
  && !(_id in path("drafts.**")) &&
  $slug == slug.current][0])
{
  ...,
  'windowState': ${i},
  'overview' : overview[]{
    ...,
    asset->{url, altText},
  },
  'termsAndConditions': select(
    defined(termsAndConditions[0]._type) => termsAndConditions[]{
      ...,
      asset->{url, altText},
    },
    termsAndConditions
  ),
  'image': {
    'asset': ${t(`image`,`{ url, altText }`)}
  },
  'categories': categories[]->{
    name, slug
  },
  'hreflangList': select(
    (__i18n_lang == $defaultLanguage || language == $defaultLanguage) => hreflangList,
    defined(__i18n_base) => __i18n_base->hreflangList,
    *[_type == "translation.metadata" && references(^._id)][0].translations[coalesce(language, _key) == $defaultLanguage][0].value->hreflangList
  )
}
}`,I=e(F,{operationName:`FetchSinglePromotion`}),L=6e5,R=e=>`*[
    _type == 'provablyFairPage'
    && slug == $slug
    && language == ${e}
    && isDisplayed != false
    && !(_id in path("drafts.**"))
  ][0]`,z=`coalesce(
  ${R(`$lang`)},
  ${R(`$defaultLanguage`)},
  ${R(`"en"`)}
) {
  slug,
  title,
  language,
  'content': content[] {
    ...,
    asset->{url, altText},
    'items': items[] {
      ...,
      'icon': { 'asset': icon.asset->{url, altText} }
    }
  }
}`,B=e(z,{operationName:`FetchProvablyFairPage`,cache:{enabled:!0,ttlMs:L}}),V=e(`
    coalesce(
*[_type == 'registrationPromo' && promoCode == $code && (__i18n_lang == $lang || language == $lang) && !(_id in path("drafts.**"))][0],  
*[_type == 'registrationPromo' && promoCode == $code && (__i18n_lang == $defaultLanguage || language == $defaultLanguage) && !(_id in path("drafts.**"))][0],
*[_type == 'registrationPromo' && promoCode == 'default' && (__i18n_lang == $lang || language == $lang) && !(_id in path("drafts.**"))][0],  
*[_type == 'registrationPromo' && promoCode == 'default' && (__i18n_lang == $defaultLanguage || language == $defaultLanguage) && !(_id in path("drafts.**"))][0]
) {
  ...,
  'heroImage': { 'asset': heroImage.asset->{ url, originalFilename }  },
  'heroImageMobile': { 'asset': heroImageMobile.asset->{ url, originalFilename }  },
  'logoList': logoList[].asset->{url, originalFilename},
}
`,{operationName:`FetchRegistrationPromo`}),H=e(`
*[_type == 'responsibleGambling' && !(_id in path("drafts.**")) && (__i18n_lang == $lang || language == $lang)] | order(_createdAt asc) {
  title,
  slug
} + *[_type == 'responsibleGambling' && !(_id in path("drafts.**")) && (__i18n_lang == $defaultLanguage || language == $defaultLanguage) && count(*[_type == 'responsibleGambling' && !(_id in path("drafts.**")) && (__i18n_lang == $lang || language == $lang)]) == 0] | order(_createdAt asc) {
  title,
  slug
}
`,{operationName:`FetchResponsibleGamblingMenu`}),U=e(`(
    *[slug == $slug && _type == 'responsibleGambling' && (__i18n_lang == $lang || language == $lang) && !(_id in path("drafts.**"))] +
    *[slug == $slug && _type == 'responsibleGambling' && (__i18n_lang == $defaultLanguage || language == $defaultLanguage) && !(_id in path("drafts.**"))]
  )[0]
  {
    ...,
    'hreflangList': select(
      (__i18n_lang == $defaultLanguage || language == $defaultLanguage) => hreflangList,
      defined(__i18n_base) => __i18n_base->hreflangList,
      *[_type == "translation.metadata" && references(^._id)][0].translations[coalesce(language, _key) == $defaultLanguage][0].value->hreflangList
    ),
    'heroImage': {
      'asset': heroImage.asset->{url,altText}
    },
    'content': content[] {
      ...,
      'items': items[] {
        ...,
        'icon': {
          'asset': icon.asset->{url,altText}
        },
      }
    }
  }
`,{operationName:`FetchResponsibleGamblingPage`}),W=6e5;e(`*[
    _type == "redirectManager" && _id == 'redirectManager'
    && !(_id in path("drafts.**"))][0]{
              redirects[isActive == true]{from, to, statusCode}
            }`);var G=e=>`
*[_type == "seo"
  && (__i18n_lang == $lang || language == $lang)
  && slug.current == $slug
][0]
  {
   ...,
   'thumbnail': {
      'asset': thumbnail.asset->{url}
    },
    "content": ${e},
    "hreflangList": select(
      (__i18n_lang == $defaultLanguage || language == $defaultLanguage) => hreflangList,
      defined(__i18n_base) => __i18n_base->hreflangList,
      *[_type == "translation.metadata" && references(^._id)][0].translations[coalesce(language, _key) == $defaultLanguage][0].value->hreflangList
    )
  }
`,K=e(G(`content[] {
        ...,
        asset->{url, altText},
    }`),{operationName:`FetchSeo`,cache:{enabled:!0,ttlMs:W}}),q=e(G(`null`),{operationName:`FetchSeoMeta`,cache:{enabled:!0,ttlMs:W}}),J=e(`

*[_type == "seo"
  && (__i18n_lang == $lang || language == $lang)
  && slug.current == $slug
][0]
  {
   description,
   title,
   subtitle,
   "content": content[] {
       ...,
       asset->{url, altText},
   },
   demoteH1,
   thumbnailAlt,
   'thumbnail': {
      'asset': thumbnail.asset->{url}
    }
} `,{operationName:`GetAuthenticatedSeo`,cache:{enabled:!0,ttlMs:W}}),Y=e(`
*[_type == "seo"
  && (__i18n_lang == $lang || language == $lang)
  && slug.current == $slug
][0]
  {
   description,
   title,
  }
`,{operationName:`FetchMinimalSeo`,cache:{enabled:!0,ttlMs:W}}),X=6e5,Z=(e,t=``)=>`*[
    _type == 'sidebarPromotion'
    && (__i18n_lang == ${e} || language == ${e})
    && isDisplayed != false
    && !(_id in path("drafts.**"))
    && (!defined(dateRange.start) || dateRange.start <= now())
    && (!defined(dateRange.end) || dateRange.end > now())${t}
  ] | order(orderRank) {
    _id,
    title,
    link,
    icon
  }`,Q=e(`
{
  "sidebarPromotions": ${Z(`$lang`)},
  "fallbackSidebarPromotions": select(
    $lang != $defaultLanguage => ${Z(`$defaultLanguage`,`
    && !defined(*[_type == "translation.metadata" && references(^._id)][0].translations[coalesce(language, _key) == $lang][0].value->_id)`)},
    []
  )
}
`,{operationName:`FetchSidebarPromotions`,cache:{enabled:!0,ttlMs:X}}),$=e(`
{
  "sponsorships": *[
    _type == 'sponsorship'
    && (__i18n_lang == $lang || language == $lang)
    && isDisplayed != false
    && !(_id in path("drafts.**"))
  ] | order(orderRank){
    _id,
    title,
    slug {
      current
    },
    icon
  },
  "fallbackSponsorships": select(
    $lang != $defaultLanguage => *[
      _type == 'sponsorship'
      && (__i18n_lang == $defaultLanguage || language == $defaultLanguage)
      && isDisplayed != false
      && !defined(*[_type == "translation.metadata" && references(^._id)][0].translations[coalesce(language, _key) == $lang][0].value->_id)
      && !(_id in path("drafts.**"))
    ] | order(orderRank){
      _id,
      title,
      slug {
        current
      },
      icon
    },
    []
  ),
  "partners": *[
    _type == 'partner'
    && language == $lang
    && isDisplayed != false
    && !(_id in path("drafts.**"))
  ] | order(orderRank){
    _id,
    title,
    slug {
      current
    }
  },
  "fallbackPartners": select(
    $lang != $defaultLanguage => *[
      _type == 'partner'
      && language == $defaultLanguage
      && isDisplayed != false
      && !defined(*[_type == "translation.metadata" && references(^._id)][0].translations[coalesce(language, _key) == $lang][0].value->_id)
      && !(_id in path("drafts.**"))
    ] | order(orderRank){
      _id,
      title,
      slug {
        current
      }
    },
    []
  ),
}
`,{operationName:`FetchSponsorshipMenu`,cache:{enabled:!0,ttlMs:6e5}}),te=e(`
  coalesce(
    *[slug.current == $slug && _type == 'sponsorship' && language == $lang && !(_id in path("drafts.**"))][0],  
    *[slug.current == $slug && _type == 'sponsorship' && language == $defaultLanguage && !(_id in path("drafts.**"))][0]
  ){
    ...,
    'heroImage': { 'asset': heroImage.asset->{ url }  },
    'imageOne': { 'asset': imageOne.asset->{ url }  },
    'imageTwo': { 'asset': imageTwo.asset->{ url }  },
    'hreflangList': select(
      language == $defaultLanguage => hreflangList,
      *[_type == "translation.metadata" && references(^._id)][0].translations[coalesce(language, _key) == $defaultLanguage][0].value->hreflangList
    )
  }
`,{operationName:`FetchSponsorship`});export{f as A,y as C,h as D,g as E,p as O,b as S,_ as T,T as _,Y as a,S as b,U as c,B as d,I as f,E as g,M as h,J as i,d as j,m as k,H as l,ee as m,$ as n,K as o,P as p,Q as r,q as s,te as t,V as u,w as v,v as w,x,C as y};