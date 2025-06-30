export interface StaticPage {
  id: number,
  title: string,
  slug: string,
  display_title: string,
  url_path: string,
  menu_order: number,
}

export interface StaticPageBySlug {
  title: string,
  slug: string,
  content: string,
  excerpt: string,
  meta_title: string,
  meta_description: string,
  meta_keywords: string,
  is_published: boolean,
  show_in_menu: boolean,
  menu_order: number,
  menu_title: string,
  id: number,
  created_at: string,
  updated_at: string,
  published_at: string,
  url_path: string,
  display_title: string
}
