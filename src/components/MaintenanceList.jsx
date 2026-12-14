import React from "react";

// Araç markalarını yerel PNG dosyalarıyla eşleştir.
const brands = {
  'aston martin': 'aston-martin',
  'aston-martin': 'aston-martin',
  audi: 'audi',
  bmw: 'bmw',
  byd: 'byd',
  citroen: 'citroen',
  cupra: 'cupra',
  dacia: 'dacia',
  fiat: 'fiat',
  ford: 'ford',
  honda: 'honda',
  hyundai: 'hyundai',
  kia: 'kia',
  mazda: 'mazda',
  mercedes: 'mercedes-benz',
  nissan: 'nissan',
  opel: 'opel',
  peugeot: 'peugeot',
  renault: 'renault',
  seat: 'seat',
  skoda: 'skoda',
  ssangyong: 'ssangyong',
  subaru: 'subaru',
  suzuki: 'suzuki',
  toyota: 'toyota',
  volkswagen: 'volkswagen',
  vw: 'volkswagen',
  volvo: 'volvo'
};

// Araç adından markayı bul; büyük harf ve aksan farklarını kaldır.
function getLogo(vehicle) {
  const name = vehicle
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  const brand = Object.keys(brands).find(
    item => name.startsWith(item)
  );

  return brand ? `/logos/${brands[brand]}.png` : null;
}

// Bakım kayıtlarını tablo halinde göster.
export default function MaintenanceList({ records, edit, remove }) {
  return (
    <section className="panel">
      <div className="list-heading">
        <h2>Bakım kayıtları</h2>
        <span>{records.length} kayıt</span>
      </div>

      {records.length === 0 ? (
        <p className="empty">
          Henüz bakım kaydı bulunmuyor.
          Yukarıdaki formdan ilk kaydını ekleyebilirsin.
        </p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Araç</th>
                <th>Bakım</th>
                <th>Kilometre</th>
                <th>Tarih</th>
                <th>Durum</th>
                <th>İşlemler</th>
              </tr>
            </thead>

            {/* Her kayıt için bir tablo satırı oluştur. */}
            <tbody>
              {records.map(item => (
                <tr key={item.id}>
                  <td>
                    <div className="vehicle-info">
                      {getLogo(item.vehicle) ? (
                        <img
                          className="brand-logo"
                          src={getLogo(item.vehicle)}
                          alt=""
                          onError={event => {
                            event.currentTarget.style.display = 'none';
                          }}
                        />
                      ) : (
                        <span>🚘</span>
                      )}

                      <strong>{item.vehicle}</strong>
                    </div>
                  </td>

                  <td>{item.service}</td>

                  <td>
                    {item.mileage.toLocaleString('tr-TR')} km
                  </td>

                  <td>
                    {item.date.split('-').reverse().join('.')}
                  </td>

                  <td>
                    <span className={
                      item.status === 'Tamamlandı'
                        ? 'status complete'
                        : 'status pending'
                    }>
                      {item.status}
                    </span>
                  </td>

                  <td>
                    {/* Düzenleme ve silme işlemlerini App bileşenine ilet. */}
                    <div className="row-actions">
                      <button
                        className="secondary"
                        onClick={() => edit(item)}
                      >
                        Düzenle
                      </button>

                      <button
                        className="delete"
                        onClick={() => remove(item.id)}
                      >
                        Sil
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
