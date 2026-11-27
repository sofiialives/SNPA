import Link from "next/link";
import { ANIMAL_TYPE_LABELS, ageLabel } from "../lib/labels";

// Retour Sophie : on veut voir directement sur la liste si l'animal s'entend avec les enfants,
// les chats ou les chiens, sans devoir ouvrir chaque fiche — et l'espèce précise (ex. "lapin"
// pour Milo, actuellement classé "autre") doit apparaître plutôt que le seul type générique.
const COMPAT_BADGES = [
  { field: "compatEnfants", label: "Enfants" },
  { field: "compatChats", label: "Chats" },
  { field: "compatChiens", label: "Chiens" },
];

export default function AnimalCard({ animal }) {
  const isEnSoins = animal.status === "EN_SOINS";
  // L'espèce précise (breed) est affichée quand elle est renseignée ; sinon on retombe sur le
  // type générique (Chien/Chat/Autre).
  const speciesLabel = animal.breed || ANIMAL_TYPE_LABELS[animal.type];
  const okCompat = COMPAT_BADGES.filter((c) => animal[c.field] === "OUI");

  return (
    <Link
      href={`/animaux/${animal.id}`}
      className="card group flex flex-col overflow-hidden transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="relative flex aspect-[4/3] items-center justify-center bg-beige text-sm text-green-dark/40">
        {animal.mainPhotoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={animal.mainPhotoUrl} alt={animal.name} className="h-full w-full object-cover" />
        ) : (
          "photo"
        )}
        {isEnSoins && (
          <span className="badge absolute left-2.5 top-2.5 bg-terracotta-light/90 text-white shadow-sm">
            En soins
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="truncate font-semibold text-green-dark">{animal.name}</p>
        <span className="badge w-fit border border-green/20 bg-ivory text-green-dark">
          {speciesLabel?.toLowerCase()} · {ageLabel(animal.ageYears, animal.ageMonths)}
        </span>
        {okCompat.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {okCompat.map((c) => (
              <span key={c.field} className="badge bg-sage/20 text-[11px] text-green-dark">
                ✓ {c.label}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
