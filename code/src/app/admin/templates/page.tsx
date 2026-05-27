import Table from "@/components/admin/Table";
import EditableTemplateRow from "@/components/admin/EditableTemplateRow";
import AddTemplateButton from "@/components/admin/AddTemplateButton";
import { getAdminClient } from "@/lib/server/supabaseAdmin";

type Template = {
  id: string;
  name: string;
  description: string | null;
  image_url: string | null;
  is_premium: boolean;
  created_at: string | null;
};

export default async function TemplatesPage() {
  const adminClient = getAdminClient();
  const { data } = await adminClient
    .from("templates")
    .select("id,name,description,image_url,is_premium,created_at")
    .order("created_at", { ascending: false });

  const templates = (data ?? []) as Template[];

  return (
    <div className="min-h-screen px-6 py-8 md:px-10 md:py-10">
      <div className="mx-auto max-w-7xl space-y-8">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#6f685d]">Template Library</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#111111] md:text-5xl">Design Templates</h1>
            <p className="mt-2 max-w-2xl text-sm text-[#6f685d] md:text-base">
              Manage the visual foundations available to users. Update descriptions, pricing tiers, and preview images.
            </p>
          </div>
          <AddTemplateButton />
        </header>

        <Table headers={["Name", "Description", "Preview", "Tier", "Created", "Actions"]}>
          {templates.map((template) => (
            <EditableTemplateRow key={template.id} template={template} />
          ))}
        </Table>
      </div>
    </div>
  );
}
