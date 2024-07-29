type MetaData = {
  title?: string
  description?: string
}
export const setMeta = (metaDatas: MetaData): void => {
  const { title, description } = metaDatas
  if (title) {
    document.title = `${title} | Crz Games`
  }

  if (description) {
    let metaDescription: Element | null = document.querySelector("meta[name='description']")

    // Si la balise meta description n'existe pas encore, on la crée
    if (!metaDescription) {
      metaDescription = document.createElement('meta')
      metaDescription.setAttribute('name', 'description')
      document.head.appendChild(metaDescription)
    }

    metaDescription.setAttribute('content', description)
  }
}
