/// <reference path="../pb_data/types.d.ts" />
// Template undangan berupa video MP4
migrate((app) => {
  const c = app.findCollectionByNameOrId("invitations");
  c.fields.add(new FileField({
    name: "video",
    maxSelect: 1,
    maxSize: 50 * 1024 * 1024,
    mimeTypes: ["video/mp4"],
  }));
  app.save(c);
}, (app) => {
  const c = app.findCollectionByNameOrId("invitations");
  c.fields.removeByName("video");
  app.save(c);
});
