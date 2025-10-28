import Image from "next/image";

const SchoolCard = ({ school }) => {
  const { name, address, city, image, contact, state, email_id } = school;
  const imgSrc = image || "/placeholder.png";

  return (
    <div className="group flex flex-col rounded-xl bg-[#11162a] border border-[#1c2342] overflow-hidden shadow-md hover:shadow-lg hover:shadow-emerald-500/20 transition-all duration-300">
      <div className="relative aspect-5/3 w-full overflow-hidden">
        <Image
          src={imgSrc}
          alt={name}
          fill
          className="object-fill group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>

      <div className="p-4 flex flex-col gap-2 flex-1">
        <h3 className="text-lg md:text-xl font-semibold text-gray-100 group-hover:text-emerald-400 transition-colors">
          {name}
        </h3>
        <p className="text-sm text-gray-400 line-clamp-2">{address}</p>
        <p className="text-xs text-gray-500">
          {city}, {state}
        </p>

        <div className="mt-3 flex flex-col gap-1 text-sm">
          {contact && (
            <div className="flex items-center gap-2 text-gray-300">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 text-emerald-400 shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2 5.5C2 4.12 3.12 3 4.5 3h2.55c.66 0 1.24.42 1.44 1.04l1.1 3.3a1.5 1.5 0 01-.36 1.54l-1.6 1.6a16.9 16.9 0 007.58 7.58l1.6-1.6a1.5 1.5 0 011.54-.36l3.3 1.1c.62.2 1.04.78 1.04 1.44V19.5c0 1.38-1.12 2.5-2.5 2.5C9.61 22 2 14.39 2 5.5z"
                />
              </svg>
              <span>{contact}</span>
            </div>
          )}
          {email_id && (
            <div className="flex items-center gap-2 text-gray-300 break-all">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 text-emerald-400 shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              <span>{email_id}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SchoolCard;
