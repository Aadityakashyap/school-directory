import SchoolCard from "@/components/SchoolCard";
import { fetchSchools } from "@/lib/fetchData";

const ShowSchoolsPage = async () => {
  const schools = await fetchSchools();

  return (
    <section>
      <div className="mx-auto">
        <div className="mb-8 text-center md:text-left">
          <h2 className="text-2xl md:text-3xl font-bold text-emerald-400">
            Schools
          </h2>
          <p className="text-sm md:text-base text-gray-400 mt-2">
            Browse all listed schools.
          </p>
        </div>

        {schools.length === 0 ? (
          <p className="text-gray-400 text-center md:text-left">
            No schools found. Add one first.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {schools.map((s) => (
              <SchoolCard key={s.id} school={s} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ShowSchoolsPage;
