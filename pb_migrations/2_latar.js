migrate((app) => {
  const c = app.findCollectionByNameOrId("invitations")
  c.fields.add(new FileField({ name: "background", maxSelect: 1, maxSize: 5242880,
    mimeTypes: ["image/jpeg", "image/png", "image/webp"] }))
  app.save(c)
}, (app) => {
  const c = app.findCollectionByNameOrId("invitations")
  c.fields.removeByName("background")
  app.save(c)
})
