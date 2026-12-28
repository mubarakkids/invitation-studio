/// <reference path="../pb_data/types.d.ts" />
// Buku tamu dan RSVP undangan
migrate((app) => {
  app.save(new Collection({
    type: "base",
    name: "ucapan",
    listRule: "",
    viewRule: "",
    createRule: "",
    fields: [
      { name: "invitationId", type: "text", required: true },
      { name: "nama", type: "text", required: true },
      { name: "kehadiran", type: "text" },
      { name: "pesan", type: "text", required: true },
      { name: "created", type: "autodate", onCreate: true },
    ],
  }));
}, (app) => {
  app.delete(app.findCollectionByNameOrId("ucapan"));
});
