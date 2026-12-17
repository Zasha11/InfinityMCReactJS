# Homepage service images

Add your service photographs here, then fill in the corresponding `image.src`
and `image.alt` in `lib/service-categories.ts`.

For example, save `corporate-secretarial.jpg` in this folder and set:

```ts
image: {
  src: "/images/services/corporate-secretarial.jpg",
  alt: "Our team preparing company registration documents",
},
```

The five categories each have their own image settings. An empty `src` displays
the styled placeholder. Use landscape images, ideally 1200 × 675 pixels (16:9),
with the subject near the center. Images fill the same frame without stretching;
edges may be cropped. Compress photographs as WebP or JPEG before adding them.
Rebuild and publish the website after adding images.
