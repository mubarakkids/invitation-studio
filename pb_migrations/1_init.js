/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  app.save(new Collection({
    type: "base",
    name: "invitations",
    viewRule: "published = true", // aturan lain kosong = hanya admin
    fields: [
      { name: "title", type: "text", required: true },
      { name: "template", type: "text" },
      { name: "data", type: "json" },
      { name: "published", type: "bool" },
      { name: "photo", type: "file", maxSelect: 1, maxSize: 5242880,
        mimeTypes: ["image/jpeg", "image/png", "image/webp"] },
      { name: "music", type: "file", maxSelect: 1, maxSize: 10485760,
        mimeTypes: ["audio/mpeg"] },
      { name: "created", type: "autodate", onCreate: true },
    ],
  }))
}, (app) => {
  app.delete(app.findCollectionByNameOrId("invitations"))
})
