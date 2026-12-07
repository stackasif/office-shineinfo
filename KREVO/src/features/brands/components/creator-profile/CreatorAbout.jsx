
const defaultDetails = [
  { label: "Experience", value: "2+ Years" },
  { label: "Languages", value: "Hindi, English" },
  { label: "Location", value: "India" },
  { label: "Delivery Time", value: "5–7 Days" },
  { label: "Content Personality", value: "Creative & Engaging" },
  { label: "Working Style", value: "Professional & Collaborative" },
];

export default function CreatorAbout({ creator }) {
  const details = [
    {
      label: "Experience",
      value: creator.experience || defaultDetails[0].value,
    },
    {
      label: "Languages",
      value: Array.isArray(creator.languages)
        ? creator.languages.join(", ")
        : creator.languages || defaultDetails[1].value,
    },
    {
      label: "Location",
      value: creator.location || defaultDetails[2].value,
    },
    {
      label: "Delivery Time",
      value: creator.deliveryTime || defaultDetails[3].value,
    },
    {
      label: "Content Personality",
      value: creator.contentPersonality || defaultDetails[4].value,
    },
    {
      label: "Working Style",
      value: creator.workingStyle || defaultDetails[5].value,
    },
  ];

  return (
    <section className="mt-6 rounded-2xl border border-[#DAD7CB] bg-[#ECEAE2] p-5 sm:p-7">
      {/* Section Header */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold">About the Creator</h2>
        <p className="mt-1 text-xs text-[#77746C]">
          Learn more about this creator and their working style.
        </p>
      </div>

      {/* Creator Bio */}
      <div className="mb-6">
        <h3 className="mb-2 text-sm font-semibold">Introduction</h3>

        <p className="max-w-3xl text-sm leading-7 text-[#77746C]">
          {creator.bio || "This creator is passionate about creating engaging content and collaborating with brands."}
        </p>
      </div>

      {/* Creator Details */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {details.map((detail) => (
          <div
            key={detail.label}
            className="rounded-xl bg-[#E6E3D6] p-4"
          >
            <p className="text-xs text-[#77746C]">{detail.label}</p>

            <p className="mt-2 text-sm font-medium text-[#34322E]">
              {detail.value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
