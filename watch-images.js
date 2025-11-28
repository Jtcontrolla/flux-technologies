// watch-images.js
import chokidar from 'chokidar';
import imagemin from 'imagemin';
import imageminMozjpeg from 'imagemin-mozjpeg';
import imageminPngquant from 'imagemin-pngquant';
import imageminWebp from 'imagemin-webp';
import path from 'path';

const assetsFolder = path.resolve('src/assets');

// Function to optimize new or changed images
async function optimizeImage(filePath) {
  try {
    // Optimize JPG/PNG and replace original
    await imagemin([filePath], {
      destination: assetsFolder,
      plugins: [
        imageminMozjpeg({ quality: 80 }),
        imageminPngquant({ quality: [0.6, 0.8] })
      ]
    });

    // Convert to WebP
    await imagemin([filePath], {
      destination: assetsFolder,
      plugins: [imageminWebp({ quality: 80 })]
    });

    console.log(`Optimized and generated WebP for: ${path.basename(filePath)}`);
  } catch (err) {
    console.error(`Error optimizing ${filePath}:`, err);
  }
}

// Watch the folder for new or changed images
const watcher = chokidar.watch(`${assetsFolder}/*.{jpg,jpeg,png}`, {
  ignoreInitial: false
});

watcher
  .on('add', optimizeImage)
  .on('change', optimizeImage);

console.log('Watching for new or changed images in src/assets...');