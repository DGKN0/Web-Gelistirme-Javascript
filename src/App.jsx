import React from "react";
import { useState, useEffect } from 'react';
import MaintenanceForm from './components/MaintenanceForm.jsx';
import MaintenanceList from './components/MaintenanceList.jsx';

// Yeni kayıt için başlangıç değerleri.
const emptyForm = {
  vehicle: '',
  service: '',
  mileage: '',
  date: '',
  status: 'Bekliyor'
};

export default function App() {
  // Sayfa açılırken kayıtları tarayıcıdan oku.
  const [records, setRecords] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('autocare-records') || '[]');
    } catch {
      return [];
    }
  });

  // Form bilgileri ve düzenlenen kaydın kimliği.
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);

  // Kayıtlar değiştiğinde LocalStorage alanına kaydet.
  useEffect(() => {
    localStorage.setItem('autocare-records', JSON.stringify(records));
  }, [records]);

  // Formu temizle ve düzenleme modundan çık.
  function reset() {
    setForm(emptyForm);
    setEditId(null);
  }

  // Yeni kayıt ekle veya mevcut kaydı güncelle.
  function save(event) {
    event.preventDefault();

    const record = {
      ...form,
      vehicle: form.vehicle.trim(),
      service: form.service.trim(),
      mileage: Number(form.mileage)
    };

    if (!record.vehicle || !record.service) return;

    if (editId !== null) {
      setRecords(records.map(item =>
        item.id === editId ? { ...record, id: editId } : item
      ));
    } else {
      setRecords([...records, { ...record, id: Date.now() }]);
    }

    reset();
  }

  // Seçilen kaydın bilgilerini forma aktar.
  function edit(item) {
    setForm({
      vehicle: item.vehicle,
      service: item.service,
      mileage: item.mileage,
      date: item.date,
      status: item.status
    });

    setEditId(item.id);
  }

  // Kullanıcı onay verirse kaydı sil.
  function remove(id) {
    if (!window.confirm("Bu bakım kaydını silmek istediğinize emin misiniz?")) {
      return;
    }

    setRecords(records.filter(item => item.id !== id));

    if (editId === id) reset();
  }

  return (
    <>
      <header>
        <div className="container">
          <h1>AutoCare</h1>
          <p>Araç bakım defteri</p>
        </div>
      </header>

      <main className="container">
        <h1>Araç bakım kayıtlarım</h1>
        {/* Kayıt durumlarına göre otomatik güncellenen sayaçlar. */}
        <div className="stats">
          <div className="stat-card">
            <span>Toplam kayıt</span>
            <strong>{records.length}</strong>
          </div>
        
          <div className="stat-card completed">
            <span>Tamamlanan</span>
            <strong>
              {records.filter(item => item.status === 'Tamamlandı').length}
            </strong>
          </div>
        
          <div className="stat-card waiting">
            <span>Bekleyen</span>
            <strong>
              {records.filter(item => item.status === 'Bekliyor').length}
            </strong>
          </div>
        </div>

        <MaintenanceForm
          form={form}
          setForm={setForm}
          save={save}
          editing={editId !== null}
          reset={reset}
        />

        <MaintenanceList
          records={records}
          edit={edit}
          remove={remove}
        />
      </main>

      <footer>
        AutoCare · Web Geliştirme / JavaScript Projesi
      </footer>
    </>
  );
}
