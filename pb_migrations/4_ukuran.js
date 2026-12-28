/// <reference path="../pb_data/types.d.ts" />
// Menaikkan batas ukuran semua gambar menjadi 20 MB
migrate((app) => {
  const atur = (nama, daftar) => {
    const c = app.findCollectionByNameOrId(nama);
    daftar.forEach((n) => {
      const f = c.fields.getByName(n);
      if (f) f.maxSize = 20 * 1024 * 1024;
    });
    app.save(c);
  };
  atur("invitations", ["photo", "background", "aset1", "aset2", "aset3", "aset4", "aset5", "aset6"]);
  atur("pustaka", ["gambar"]);
});
