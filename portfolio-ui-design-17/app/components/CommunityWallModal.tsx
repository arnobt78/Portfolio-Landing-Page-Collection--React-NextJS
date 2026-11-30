import { revalidatePath } from "next/cache";
import Link from "next/link";
import createSupabaseServerClient, { hasSupabaseAuthConfig } from "../lib/supabase/server";
import { patterns } from "../lib/communityWall/types";
import { validateCommunityNote } from "../lib/action-validation";
import { CreateCommunityNoteBuilder } from "./CreateCommunityNoteBuilder";
import { SignInWithGitHub } from "./SignInWithGitHub";

// Move the server action outside the component and mark it with 'use server'
async function handleCreateCommunityNote(formData: FormData) {
  "use server";

  const note = validateCommunityNote(formData, patterns.length);
  if (!note) {
    return { success: false, error: "Please enter a note of up to 200 characters and select a valid design." };
  }
  const { message, patternIndex, rotation } = note;

  if (!hasSupabaseAuthConfig()) return { success: false, error: "Community sign-in is not configured." };

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { success: false, error: "Please sign in before posting a note." };

  const newNote = {
    message,
    patternindex: patternIndex,
    rotation: rotation,
    user_id: user.id,
    creator_name: user.user_metadata.full_name,
    creator_avatar_url: user.user_metadata.avatar_url,
  };

  // Insertion does not require a separate SELECT policy on the messages table.
  const { error } = await supabase.from("messages").insert(newNote);

  if (error) return { success: false, error: "Unable to post your note. Please try again." };
  revalidatePath("/community-wall");
  return { success: true };
}

export async function CommunityWallModal() {
  if (!hasSupabaseAuthConfig()) {
    return <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70"><div role="dialog" aria-label="Community sign-in" className="rounded-lg bg-bg-primary p-8 text-text-primary"><p>Community sign-in is not configured.</p><Link href="/community-wall">Close</Link></div></div>;
  }
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70">
      <div className="flex min-h-screen items-center justify-center">
        {!user ? (
          <SignInWithGitHub />
        ) : (
          <CreateCommunityNoteBuilder
            onSubmit={handleCreateCommunityNote}
            creator_name={user.user_metadata.full_name}
            creator_avatar_url={user.user_metadata.avatar_url}
          />
        )}
      </div>
    </div>
  );
}
