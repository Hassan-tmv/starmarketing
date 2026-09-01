/** Eager glob so components can look art up by file name and still get a
 *  proper ImageMetadata object for <Image />. */
const files = import.meta.glob('../assets/img/*.{webp,svg,png}', { eager: true, import: 'default' });

const byName = {};
for (const [path, mod] of Object.entries(files)) {
  byName[path.split('/').pop().replace(/\.(webp|svg|png)$/, '')] = mod;
}

export const img = (name) => byName[name];
export default byName;
