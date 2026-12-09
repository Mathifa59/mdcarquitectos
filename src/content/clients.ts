/**
 * Clientes (2026-12-08). Lista ampliada con las marcas de retail que envió la clienta. `logo` apunta a
 * /public/images/clients: los de la lista anterior vienen del sitio previo (126 px, se muestran en pequeño)
 * y el resto se descargó de los sitios oficiales o de Wikimedia Commons. Los que no tienen `logo` se
 * muestran con su nombre hasta que la clienta envíe el archivo.
 * TODO-CONFIRMAR: relación y permiso de uso de cada nombre y logotipo.
 */
export type Client = { name: string; logo?: string };

const l = (name: string, file?: string): Client => ({
  name,
  logo: file ? `/images/clients/${file}.png` : undefined,
});

export const clientGroups: { title: string; clients: Client[] }[] = [
  {
    title: 'Retail y marcas',
    clients: [
      l('Topitop', 'topitop'),
      l('Marathon', 'marathon'),
      l('Porta', 'porta'),
      l('H.Stern', 'hstern'),
      l('Starbucks', 'starbucks'),
      l('KFC', 'kfc'),
      l('Burger King', 'burger-king'),
      l('Indian Chic'),
      l('Kuna', 'kuna'),
      l('Andean'),
      l('Cassinelli', 'cassinelli'),
      l('Celima', 'celima'),
      l('DecorCenter', 'decor-center'),
      l('Banco Ripley', 'banco-ripley'),
      l('Cencosud', 'cencosud'),
      l('Metro', 'metro'),
      l('New Balance', 'new-balance'),
      l('Vainsa Innova', 'vainsa-innova'),
      l('Mae Alcott', 'mae-alcott'),
      l('Sole', 'sole'),
      l('Madam Tusan'),
      l('Perulandia', 'perulandia'),
      l('Hard Rock Café', 'hard-rock-cafe'),
      l('Taf'),
      l('Bohemia'),
      l('Inversiones La Cruz', 'inversiones-la-cruz'),
      l('Flora & Fauna', 'flora-y-fauna'),
      l('Pollería Corralito'),
      l('Kansas', 'kansas'),
      l('Company', 'company'),
      l('Teleticket', 'teleticket'),
      l('Anthaix', 'anthaix'),
      l('Tiendas EFE', 'efe'),
      l('Euro Motors', 'euro-motors'),
      l('Magno Mark'),
      l('Qroma'),
      l('Tiendas Adamas'),
      l('Plumas', 'plumas'),
      l('The Finder Street'),
    ],
  },
  {
    title: 'Desarrolladores e instituciones',
    clients: [
      l('CISSAC', 'cissac'),
      l('Armas Doomo', 'armas-doomo'),
      l('Attura Inmobiliaria'),
      l('RedBay del Perú'),
      l('Cibertec', 'cibertec'),
      l('Innova Schools', 'innova-schools'),
      l('GLC Constructores e Inmobiliaria'),
      l('Premier Advisory Services'),
      l('Dechini', 'dechini'),
      l('Sarao'),
      l('Mantto'),
    ],
  },
];
