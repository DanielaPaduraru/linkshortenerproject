import { getUserLinks } from "@/data/links";
import { CreateLinkDialog } from "./create-link-dialog";
import { EditLinkDialog } from "./edit-link-dialog";
import { DeleteLinkDialog } from "./delete-link-dialog";

export default async function DashboardPage() {
  const links = await getUserLinks();

  return (
    <main className="max-w-2xl mx-auto py-10 px-4">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Your Links</h1>
        <CreateLinkDialog />
      </div>
      {links.length === 0 ? (
        <p className="text-muted-foreground">No links yet.</p>
      ) : (
        <ul className="space-y-3">
          {links.map((link) => (
            <li
              key={link.id}
              className="border rounded-lg p-4 flex items-start gap-3"
            >
              <div className="flex-1 min-w-0">
                <p className="font-mono text-sm text-muted-foreground">
                  /{link.slug}
                </p>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline break-all"
                >
                  {link.url}
                </a>
                <p className="text-xs text-muted-foreground mt-1">
                  {new Date(link.createdAt).toLocaleDateString()}
                </p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <EditLinkDialog link={link} />
                <DeleteLinkDialog id={link.id} slug={link.slug} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
