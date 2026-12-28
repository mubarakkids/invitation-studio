/// <reference path="../pb_data/types.d.ts" />
// Pustaka aset: hanya admin yang bisa melihat daftar, menambah, dan menghapus
migrate((app) => {
  app.save(new Collection({
    type: "base",
    name: "pustaka",
    fields: [
      { name: "nama", type: "text", required: true },
      { name: "gambar", type: "file", required: true, maxSelect: 1, maxSize: 5 * 1024 * 1024,
        mimeTypes: ["image/png", "image/webp", "image/svg+xml", "image/jpeg", "image/gif"] },
      { name: "created", type: "autodate", onCreate: true },
    ],
  }));
}, (app) => {
  app.delete(app.findCollectionByNameOrId("pustaka"));
});
