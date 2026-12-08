// Every image in src/assets is registered here once. Data files ask for an image by
// its path inside src/assets, so a wrong name is caught right away in the console.
const files = import.meta.glob('../assets/**/*.{jpg,png}', { eager: true, import: 'default' })

export function img(path) {
  const src = files[`../assets/${path}`]
  if (!src) console.warn(`Missing image: src/assets/${path}`)
  return src
}

export const cover = (name) => img(`covers/${name}.jpg`)
export const artistPhoto = (name) => img(`artists/${name}.jpg`)
