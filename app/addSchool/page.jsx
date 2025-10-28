import SchoolForm from "@/components/SchoolForm";

const AddSchoolPage = () => {
  return (
    <section>
      <div className="mx-auto bg-[#11162a] border border-[#1c2342] rounded-xl shadow-md p-6 md:p-10">
        <div className="mb-8 text-center md:text-left">
          <h2 className="text-2xl md:text-3xl font-bold text-emerald-400">
            Add a new school
          </h2>
          <p className="text-sm md:text-base text-gray-400 mt-2">
            Fill the form below to store a school in the database.
          </p>
        </div>
        <SchoolForm />
      </div>
    </section>
  );
};

export default AddSchoolPage;
