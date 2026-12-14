import React from 'react';

// Yeni kayıt eklemek ve mevcut kaydı düzenlemek için ortak form.
export default function MaintenanceForm({ form, setForm, save, editing, reset }) {
  // Değişen giriş alanını form durumuna aktar.
  function change(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  return (
    <section className="panel">
      <h2>{editing ? 'Bakım kaydını düzenle' : 'Yeni bakım kaydı'}</h2>
      <form onSubmit={save}>
        {/* Araç ve bakım bilgilerini kullanıcıdan al. */}
        <div className="fields">
          <label>
            Araç marka ve modeli
            <input
              name="vehicle"
              value={form.vehicle}
              onChange={change}
              placeholder="Örn. Fiat Egea"
              required
            />
          </label>
          <label>
            Bakım türü
            <input
              name="service"
              value={form.service}
              onChange={change}
              placeholder="Örn. Yağ değişimi"
              required
            />
          </label>
          <label>
            Kilometre
            <input
              name="mileage"
              type="number"
              min="0"
              step="1"
              value={form.mileage}
              onChange={change}
              placeholder="95000"
              required
            />
          </label>
          <label>
            Bakım tarihi
            <input
              name="date"
              type="date"
              value={form.date}
              onChange={change}
              required
            />
          </label>
          <label>
            Bakım durumu
            <select name="status" value={form.status} onChange={change}>
              <option>Bekliyor</option>
              <option>Tamamlandı</option>
            </select>
          </label>
        </div>

        {/* Düzenleme modunda güncelleme ve vazgeçme seçeneklerini göster. */}
        <div className="actions">
          <button type="submit">
            {editing ? 'Güncelle' : '+ Bakım kaydı ekle'}
          </button>
          {editing && (
            <button type="button" className="secondary" onClick={reset}>
              Vazgeç
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
