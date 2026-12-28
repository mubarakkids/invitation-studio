/// <reference path="../pb_data/types.d.ts" />
// Menambah 6 tempat unggah hiasan pada data undangan
migrate((app) => {
  const c = app.findCollectionByNameOrId("invitations");
  for (let i = 1; i <= 6; i++) {
    c.fields.add(new FileField({
      name: "aset" + i,
      maxSelect: 1,
      maxSize: 5 * 1024 * 1024,
      mimeTypes: ["image/png", "image/webp", "image/svg+xml", "image/jpeg", "image/gif"],
    }));
  }
  app.save(c);
}, (app) => {
  const c = app.findCollectionByNameOrId("invitations");
  for (let i = 1; i <= 6; i++) c.fields.removeByName("aset" + i);
  app.save(c);
});
