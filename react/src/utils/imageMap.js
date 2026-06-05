 // Map category IDs to arrays of images (use all images in each folder)

export const CATEGORY_IMAGES = {
  1: ['/Image/Grill/g3.jpg', '/Image/Grill/g1.jpg', '/Image/Grill/g2.jpg'],
  
  // FIX: changed f1.jpg to f1.webp, and f3.webp to f3.jpg based on your folder structure
  2: ['/Image/Fry/f3.jpg', '/Image/Fry/f1.webp', '/Image/Fry/f2.jpg'], 
  
  3: ['/Image/Soup/s3.jpg', '/Image/Soup/s1.jpg', '/Image/Soup/s2.jpg'],
  4: ['/Image/Rice/r3.jpg', '/Image/Rice/r1.jpg', '/Image/Rice/r2.jpg'],
  5: ['/Image/Fast Food/food3.jpg', '/Image/Fast Food/food1.jpg', '/Image/Fast Food/food2.jpg'],
  
  // FIX: changed d1.jpeg to d1.png to match your sidebar
  6: ['/Image/Drink/d3.jpg', '/Image/Drink/d1.png', '/Image/Drink/d2.jpeg'], 
  
  7: ['/Image/Beer/b3.jpg', '/Image/Beer/b1.jpg', '/Image/Beer/b2.jpg'],
};

// Fallback by category name
export const CATEGORY_NAME_IMAGES = {
  Grill: CATEGORY_IMAGES[1],
  Fry: CATEGORY_IMAGES[2],
  Soup: CATEGORY_IMAGES[3],
  Rice: CATEGORY_IMAGES[4],
  'Fast Food': CATEGORY_IMAGES[5],
  Drink: CATEGORY_IMAGES[6],
  Beer: CATEGORY_IMAGES[7],
};

// Deterministic picker: uses item.id if available, otherwise hashes the name
const pickIndex = (key, length) => {
  if (!length) return 0;
  if (typeof key === 'number') return Math.abs(key) % length;
  if (typeof key === 'string') {
    let h = 0;
    for (let i = 0; i < key.length; i++) {
      h = (h << 5) - h + key.charCodeAt(i);
      h |= 0;
    }
    return Math.abs(h) % length;
  }
  return 0;
};

/**
 * Return an image URL for the given item.
 * Priority: item.image_url > category images (pick one from array) > null
 */
export const getItemImageUrl = (item) => {
  if (!item) return null;

  if (item.image_url) return item.image_url;

  // Try category_id
  if (item.category_id && CATEGORY_IMAGES[item.category_id]) {
    const arr = CATEGORY_IMAGES[item.category_id];
    const idx = pickIndex(item.id ?? item.name ?? 0, arr.length);
    return arr[idx];
  }

  // Try category name
  if (item.category?.name && CATEGORY_NAME_IMAGES[item.category.name]) {
    const arr = CATEGORY_NAME_IMAGES[item.category.name];
    const idx = pickIndex(item.id ?? item.name ?? 0, arr.length);
    return arr[idx];
  }

  return null;
};

export const getImageWithFallback = (imageUrl, fallback = '🍽️') => imageUrl || fallback;
