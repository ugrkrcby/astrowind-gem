import { config, fields, collection } from '@keystatic/core';

// Ortak şema alanları
const postSchema = (lang: 'tr' | 'en') => ({
  title: fields.slug({ name: { label: lang === 'tr' ? 'Başlık' : 'Title' } }),

  // İki dildeki yazıyı birbirine bağlayan ortak kimlik/slug
  translationKey: fields.text({
    label: lang === 'tr' ? 'Çeviri Eşleştirme Anahtarı' : 'Translation Key',
    description:
      lang === 'tr'
        ? 'Bu yazının İngilizce versiyonuyla eşleşmesi için ikisine de aynı değeri verin (örn: sirketler-hukuku-rehberi)'
        : 'Use the exact same key in the Turkish version to link both articles (e.g. sirketler-hukuku-rehberi)',
  }),

  excerpt: fields.text({ label: lang === 'tr' ? 'Özet' : 'Excerpt / Summary', multiline: true }),
  category: fields.text({ label: lang === 'tr' ? 'Kategori' : 'Category' }),

  tags: fields.array(fields.text({ label: lang === 'tr' ? 'Etiket' : 'Tag' }), {
    label: lang === 'tr' ? 'Etiketler' : 'Tags',
    itemLabel: (props) => props.value,
  }),

  image: fields.image({
    label: lang === 'tr' ? 'Kapak Görseli' : 'Cover Image',
    directory: 'src/assets/images',
    publicPath: '~/assets/images/',
  }),

  imageAlt: fields.text({ label: lang === 'tr' ? 'Görsel Alt Metni' : 'Image Alt Text' }),
  publishDate: fields.datetime({ label: lang === 'tr' ? 'Yayın Tarihi' : 'Publish Date' }),
  updateDate: fields.text({ label: lang === 'tr' ? 'Güncelleme Tarihi' : 'Update Date' }),
  author: fields.text({ label: lang === 'tr' ? 'Yazar' : 'Author' }),
  draft: fields.checkbox({ label: lang === 'tr' ? 'Taslak' : 'Draft', defaultValue: false }),

  body: fields.mdx({ label: lang === 'tr' ? 'İçerik (MDX)' : 'Content (MDX)' }),
});

export default config({
  storage: {
    kind: 'local',
  },
  collections: {
    // İngilizce Yazılar -> src/data/post/en/
    posts_en: collection({
      label: 'Legal Articles (EN)',
      slugField: 'title',
      path: 'src/data/post/en/*',
      format: { contentField: 'body' },
      schema: postSchema('en'),
    }),

    // Türkçe Yazılar -> src/data/post/tr/
    posts_tr: collection({
      label: 'Hukuki Makaleler (TR)',
      slugField: 'title',
      path: 'src/data/post/tr/*',
      format: { contentField: 'body' },
      schema: postSchema('tr'),
    }),
  },
});