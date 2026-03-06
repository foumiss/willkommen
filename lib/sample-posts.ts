export type Post = {
  id: string;
  slug: string;
  title: string;
  category: string;
  location: string;
  excerpt: string;
  content: string;
  image: string;
  featured?: boolean;
  publishedAt: string;
};

export const samplePosts: Post[] = [
  {
    id: '1',
    slug: 'kastoria-city-of-mansions-and-churches',
    title: 'Kastoria – Die Stadt der Herrenhäuser und der Kirchen',
    category: 'Reiseziele',
    location: 'Kastoria',
    excerpt: 'Ein elegantes Reiseziel am See mit byzantinischem Erbe, engen Gassen und ruhiger Atmosphäre.',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    publishedAt: '2026-03-01',
    content: `Kastoria verbindet Wasser, Geschichte und Architektur in einem Tempo, das an ein klassisches Reisemagazin erinnert. Die Promenade am See, die alten Herrenhäuser und die kleinen Kirchen schaffen eine Bühne für lange Spaziergänge und ruhige Entdeckungen.

Beginne den Tag mit einem Kaffee am Wasser und fahre dann hinauf zu den älteren Vierteln. Dort erzählen Stein, Holz und schmale Straßen von einer anderen Epoche. Für Besucher, die Kultur und Atmosphäre suchen, ist Kastoria ideal.

Am Abend gehört die Stadt wieder dem See. Das Licht, die Spiegelungen und die Stille geben dem Ort genau jene Premium-Stimmung, die Leser von hochwertigen Travel-Magazinen erwarten.`
  },
  {
    id: '2',
    slug: 'ioannina-capital-of-enlightenment',
    title: 'Ioannina – Die Hauptstadt der Aufklärung',
    category: 'Reiseziele',
    location: 'Ioannina',
    excerpt: 'Seenlandschaft, osmanische Spuren, Burgviertel und eine starke Identität im Herzen Epirus.',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-02-27',
    content: `Ioannina ist eine Stadt mit Gewicht, Charakter und Tiefe. Das historische Zentrum, die Burg und der See bilden das perfekte Material für reich bebilderte Geschichten über Kultur, Wochenendtrips und nordgriechische Eleganz.

Wer hierher kommt, erlebt eine Stadt, die nicht laut sein muss, um Eindruck zu machen. Museen, Spazierwege und kleine Lokale geben genug Stoff für neue redaktionelle Themen.

Für ein Magazin im Stil von travel.gr ist Ioannina ein idealer Hero-Artikel: starkes Bildmaterial, klare Identität und viel Raum für Storytelling.`
  },
  {
    id: '3',
    slug: 'chios-my-island',
    title: 'Meine Insel: Chios',
    category: 'Essen & lokale Spezialitäten',
    location: 'Chios',
    excerpt: 'Mastix, Dörfer mit Charakter und Strände ohne Übertreibung – Chios ist eine Insel für Entdecker.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-02-20',
    content: `Chios spricht Leser an, die Authentizität suchen. Die Insel ist reich an Produkten, an kleinen Geschichten und an Orten, die man nicht in Eile konsumiert.

Redaktionell lässt sich Chios in viele Richtungen erzählen: Essen, Dorfleben, Strände, Tradition und Handwerk. Gerade diese Vielseitigkeit macht die Insel wertvoll für ein modernes Reiseportal.

Mit starken Fotos, kurzen Tipps und einer persönlichen Tonalität kann aus Chios eine ganze Content-Serie entstehen.`
  },
  {
    id: '4',
    slug: 'nafplio-napoli-of-the-east',
    title: 'Nafplio: Die Napoli im Osten',
    category: 'Reiseziele',
    location: 'Nafplio',
    excerpt: 'Romantik, Altstadt, Meerblick und Wochenendgefühl das ganze Jahr über.',
    image: 'https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-02-14',
    content: `Nafplio bleibt ein Klassiker, weil die Stadt visuell sofort funktioniert. Bougainvillea, Plätze, Festungen und Gassen schaffen Inhalte, die auf Startseiten, Social Cards und in Newslettern hervorragend aussehen.

Für Leser ist Nafplio gleichzeitig nah, elegant und leicht planbar. Genau das macht den Ort zu einem perfekten Thema für saisonale Empfehlungen, City Breaks und Guide-Artikel.`
  },
  {
    id: '5',
    slug: 'feta-cheese-of-the-greeks',
    title: 'Feta – Der Käse der Griechen',
    category: 'Essen & lokale Spezialitäten',
    location: 'Griechenland',
    excerpt: 'Ein kulinarischer Klassiker mit Herkunft, Charakter und Platz in jeder modernen Food-Story.',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-02-08',
    content: `Feta ist mehr als ein Produkt. Für redaktionelle Inhalte verbindet er Herkunft, Landschaft, Menschen und Tischkultur. Das Thema funktioniert sowohl als Food-Feature als auch als Begleiter zu Reisegeschichten.

Mit Rezeptideen, Produzentenporträts oder regionalen Tipps kann daraus wiederkehrender Content entstehen, der zwischen Destinationen und Kulinarik vermittelt.`
  }
];
