import PropertyForm from "@/components/admin/PropertyForm";

export default function NewPropertyPage() {
  return (
    <div>
      <h1 className="font-serif text-4xl">Add Property</h1>
      <div className="mt-8">
        <PropertyForm />
      </div>
    </div>
  );
}
