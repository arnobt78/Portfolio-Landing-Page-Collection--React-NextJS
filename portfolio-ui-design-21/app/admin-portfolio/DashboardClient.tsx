"use client";

import React, { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Plus,
  Edit,
  Trash2,
  X,
  Save,
  User,
  BarChart3,
  Eye,
} from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

// Clés pour le localStorage
const STORAGE_KEYS = {
  POSTS: "dashboard_posts",
  PROJECTS: "dashboard_projects",
};

// Données initiales pour les articles
const initialPosts = [
  {
    id: 1,
    title: "Welcome to the dashboard",
    excerpt: "Here is an overview of your administration interface",
    content: "This is an example article for your admin panel.",
    category: "Informations",
    tags: ["dashboard", "example"],
    publishedAt: new Date().toISOString(),
    status: "published",
  },
];

// Données initiales pour les projets
const initialProjects = [
  {
    id: "proj-1",
    title: "Example Project",
    description: "This is an example project to demonstrate the CRUD system.",
    category: "frontend",
    tech: [
      { name: "React", icon: null },
      { name: "TypeScript", icon: null },
    ],
    repoGit: "https://google.com",
    liveUrl: "#",
    imageUrl: "",
  },
];

// Interface TypeScript pour un projet
interface Tech {
  name: string;
  icon: React.ComponentType<{ className?: string }> | null;
}

interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  tech: Tech[];
  repoGit: string;
  liveUrl: string;
  imageUrl: string;
}

interface Post {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  publishedAt: string;
  status: string;
}

const DashboardClient: React.FC = () => {
  const { toast } = useToast();

  // États pour les articles et projets
  const [posts, setPosts] = useState<Post[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [storageReady, setStorageReady] = useState(false);
  const [postStorageError, setPostStorageError] = useState(false);
  const [projectStorageError, setProjectStorageError] = useState(false);
  const [postSnapshot, setPostSnapshot] = useState<string | null>(null);
  const [projectSnapshot, setProjectSnapshot] = useState<string | null>(null);
  const [postSaving, setPostSaving] = useState(false);
  const [projectSaving, setProjectSaving] = useState(false);
  const postSavingRef = useRef(false);
  const projectSavingRef = useRef(false);
  const [hasStorageLocks, setHasStorageLocks] = useState(true);

  // États pour l'édition
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  // États pour contrôler l'affichage des formulaires
  const [showPostForm, setShowPostForm] = useState(false);
  const [showProjectForm, setShowProjectForm] = useState(false);

  // Formulaire pour les articles
  const [formData, setFormData] = useState({
    title: "",
    excerpt: "",
    content: "",
    category: "",
    tags: "",
  });

  // Formulaire pour les projets
  const [projectForm, setProjectForm] = useState({
    title: "",
    description: "",
    category: "",
    techString: "",
    repoGit: "",
    liveUrl: "",
    imageUrl: "",
  });

  // Keep unreadable saved data intact instead of replacing it with demo defaults.
  const loadPosts = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.POSTS);
      const data: unknown = saved === null ? initialPosts : JSON.parse(saved);
      if (!Array.isArray(data) || !data.every((item) =>
        item && typeof item.id === "number" && typeof item.title === "string" &&
        typeof item.excerpt === "string" && typeof item.content === "string" &&
        typeof item.category === "string" && Array.isArray(item.tags) &&
        item.tags.every((tag: unknown) => typeof tag === "string") &&
        typeof item.publishedAt === "string" && typeof item.status === "string"
      )) throw new Error("Invalid saved articles");
      setPostSnapshot(saved);
      setPosts(data);
      setPostStorageError(false);
    } catch {
      setPostStorageError(true);
    }
  };

  const loadProjects = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PROJECTS);
      const data: unknown = saved === null ? initialProjects : JSON.parse(saved);
      if (!Array.isArray(data) || !data.every((item) =>
        item && typeof item.id === "string" && typeof item.title === "string" &&
        typeof item.description === "string" && typeof item.category === "string" &&
        Array.isArray(item.tech) && item.tech.every((tech: unknown) =>
          tech && typeof tech === "object" && "name" in tech && typeof tech.name === "string") &&
        typeof item.repoGit === "string" && typeof item.liveUrl === "string" &&
        typeof item.imageUrl === "string"
      )) throw new Error("Invalid saved projects");
      setProjectSnapshot(saved);
      setProjects(data);
      setProjectStorageError(false);
    } catch {
      setProjectStorageError(true);
    }
  };

  // Chargement initial depuis le localStorage (deferred to satisfy react-hooks/set-state-in-effect)
  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      loadPosts();
      loadProjects();
      setHasStorageLocks(typeof navigator.locks?.request === "function");
      setStorageReady(true);
    });
    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEYS.POSTS || event.key === null) loadPosts();
      if (event.key === STORAGE_KEYS.PROJECTS || event.key === null) loadProjects();
    };
    window.addEventListener("storage", handleStorage);
    return () => { active = false; window.removeEventListener("storage", handleStorage); };
  }, []);

  // Fonction pour sauvegarder les articles dans le localStorage
  const savePostsToStorage = async (updatedPosts: Post[]) => {
    if (postSavingRef.current) return false;
    postSavingRef.current = true;
    setPostSaving(true);
    try {
      const write = () => {
        if (localStorage.getItem(STORAGE_KEYS.POSTS) !== postSnapshot) {
          loadPosts();
          toast({ title: "Articles changed", description: "They changed in another tab. Review them and try again.", variant: "destructive" });
          return false;
        }
        const serialized = JSON.stringify(updatedPosts);
        localStorage.setItem(STORAGE_KEYS.POSTS, serialized);
        setPostSnapshot(serialized);
        setPosts(updatedPosts);
        return true;
      };
      // Cooperating tabs serialize the comparison and write under the same lock.
      if (typeof navigator.locks?.request === "function") {
        return await navigator.locks.request("portfolio-ui-21:dashboard_posts", { ifAvailable: true }, (lock) => {
          if (lock) return write();
          toast({ title: "Articles are being saved", description: "Another tab is saving. Try again shortly.", variant: "destructive" });
          return false;
        });
      }
      return write();
    } catch {
      toast({
        title: "Could not save",
        description: "No article changes were saved. Check browser storage and try again.",
        variant: "destructive",
      });
      return false;
    } finally {
      postSavingRef.current = false;
      setPostSaving(false);
    }
  };

  // Fonction pour sauvegarder les projets dans le localStorage
  const saveProjectsToStorage = async (updatedProjects: Project[]) => {
    if (projectSavingRef.current) return false;
    projectSavingRef.current = true;
    setProjectSaving(true);
    try {
      const write = () => {
        if (localStorage.getItem(STORAGE_KEYS.PROJECTS) !== projectSnapshot) {
          loadProjects();
          toast({ title: "Projects changed", description: "They changed in another tab. Review them and try again.", variant: "destructive" });
          return false;
        }
        const serialized = JSON.stringify(updatedProjects);
        localStorage.setItem(STORAGE_KEYS.PROJECTS, serialized);
        setProjectSnapshot(serialized);
        setProjects(updatedProjects);
        return true;
      };
      if (typeof navigator.locks?.request === "function") {
        return await navigator.locks.request("portfolio-ui-21:dashboard_projects", { ifAvailable: true }, (lock) => {
          if (lock) return write();
          toast({ title: "Projects are being saved", description: "Another tab is saving. Try again shortly.", variant: "destructive" });
          return false;
        });
      }
      return write();
    } catch {
      toast({
        title: "Could not save",
        description: "No project changes were saved. Check browser storage and try again.",
        variant: "destructive",
      });
      return false;
    } finally {
      projectSavingRef.current = false;
      setProjectSaving(false);
    }
  };

  /* ---------------------------
     Fonctions Article
  --------------------------- */
  const handleCreatePost = () => {
    setEditingPost(null);
    setShowPostForm(true);
    setFormData({
      title: "",
      excerpt: "",
      content: "",
      category: "",
      tags: "",
    });
  };

  const handleEditPost = (post: Post) => {
    setEditingPost(post);
    setShowPostForm(true);
    setFormData({
      title: post.title,
      excerpt: post.excerpt,
      content: post.content,
      category: post.category,
      tags: post.tags.join(", "),
    });
  };

  const handleSavePost = async () => {
    if (!formData.title.trim() || !formData.content.trim()) {
      toast({
        title: "Error",
        description: "The title and content are required.",
        variant: "destructive",
      });
      return;
    }

    const newPost = {
      ...formData,
      tags: formData.tags
        .split(",")
        .map((t) => t.trim())
        .filter((t) => t),
      publishedAt: editingPost?.publishedAt ?? new Date().toISOString(),
      status: editingPost?.status ?? "published",
    };

    if (editingPost) {
      const currentPost = posts.find((post) => post.id === editingPost.id);
      if (!currentPost || JSON.stringify(currentPost) !== JSON.stringify(editingPost)) {
        toast({ title: "Article changed", description: "Reopen the article before saving; it changed in another tab.", variant: "destructive" });
        return;
      }
      // Mise à jour d'un article existant
      const updatedPosts = posts.map((p) =>
        p.id === editingPost.id ? { ...p, ...newPost } : p,
      );
      if (!await savePostsToStorage(updatedPosts)) return;
      toast({ title: "Success", description: "Article updated." });
    } else {
      // Création d'un nouvel article
      const nextId = posts.reduce((next, post) => Math.max(next, post.id + 1), Date.now());
      const updatedPosts = [{ id: nextId, ...newPost } as Post, ...posts];
      if (!await savePostsToStorage(updatedPosts)) return;
      toast({ title: "Success", description: "Article added." });
    }

    setEditingPost(null);
    setShowPostForm(false);
    setFormData({
      title: "",
      excerpt: "",
      content: "",
      category: "",
      tags: "",
    });
  };

  const handleDeletePost = async (id: number) => {
    const updatedPosts = posts.filter((p) => p.id !== id);
    if (await savePostsToStorage(updatedPosts)) toast({ title: "Deleted", description: "Article deleted." });
  };

  /* ---------------------------
     Fonctions Projet
  --------------------------- */
  const handleCreateProject = () => {
    setEditingProject(null);
    setShowProjectForm(true);
    setProjectForm({
      title: "",
      description: "",
      category: "",
      techString: "",
      repoGit: "",
      liveUrl: "",
      imageUrl: "",
    });
  };

  const handleEditProject = (project: Project) => {
    setEditingProject(project);
    setShowProjectForm(true);
    setProjectForm({
      title: project.title,
      description: project.description,
      category: project.category || "",
      techString: project.tech.map((t) => t.name).join(", "),
      repoGit: project.repoGit || "",
      liveUrl: project.liveUrl || "",
      imageUrl: project.imageUrl || "",
    });
  };

  const handleSaveProject = async () => {
    if (!projectForm.title.trim() || !projectForm.description.trim()) {
      toast({
        title: "Error",
        description: "The title and description are required.",
        variant: "destructive",
      });
      return;
    }

    // Construction du nouvel objet projet avec tous les champs
    const newProject: Project = {
      id: editingProject?.id || `proj-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
      title: projectForm.title,
      description: projectForm.description,
      category: projectForm.category,
      tech: projectForm.techString
        .split(",")
        .map((name) => name.trim())
        .filter((name) => name)
        .map((name) => ({ name, icon: null })),
      repoGit: projectForm.repoGit,
      liveUrl: projectForm.liveUrl || "#",
      imageUrl: projectForm.imageUrl,
    };

    if (editingProject) {
      const currentProject = projects.find((project) => project.id === editingProject.id);
      if (!currentProject || JSON.stringify(currentProject) !== JSON.stringify(editingProject)) {
        toast({ title: "Project changed", description: "Reopen the project before saving; it changed in another tab.", variant: "destructive" });
        return;
      }
      // Mise à jour d'un projet existant
      const updatedProjects = projects.map((p) =>
        p.id === editingProject.id ? newProject : p,
      );
      if (!await saveProjectsToStorage(updatedProjects)) return;
      toast({ title: "Success", description: "Project updated." });
    } else {
      // Création d'un nouveau projet
      const updatedProjects = [newProject, ...projects];
      if (!await saveProjectsToStorage(updatedProjects)) return;
      toast({ title: "Success", description: "Project added." });
    }

    setEditingProject(null);
    setShowProjectForm(false);
    setProjectForm({
      title: "",
      description: "",
      category: "",
      techString: "",
      repoGit: "",
      liveUrl: "",
      imageUrl: "",
    });
  };

  const handleDeleteProject = async (id: string) => {
    const updatedProjects = projects.filter((p) => p.id !== id);
    if (await saveProjectsToStorage(updatedProjects)) toast({ title: "Deleted", description: "Project deleted." });
  };

  /* ---------------------------
     Statistiques
  --------------------------- */
  const stats = {
    totalPosts: posts.length,
    published: posts.filter((p) => p.status === "published").length,
    projects: projects.length,
  };

  /* ---------------------------
     UI
  --------------------------- */
  return (
    <section className="pt-28 pb-10 px-4 bg-background min-h-screen">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Header */}
        <header className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-bold text-text-primary">Dashboard</h1>
            <p className="text-text-secondary">
              Demo data is stored in this browser and does not update the public portfolio.
            </p>
          </div>
          <div className="flex gap-2">
            <Button onClick={handleCreatePost} disabled={!storageReady || postStorageError || postSaving}>
              <Plus className="w-4 h-4 mr-1" /> New Article
            </Button>
            <Button onClick={handleCreateProject} variant="outline" disabled={!storageReady || projectStorageError || projectSaving}>
              <Plus className="w-4 h-4 mr-1" /> New Project
            </Button>
          </div>
        </header>

        {(postStorageError || projectStorageError) && (
          <p role="alert" className="text-destructive">
            Saved {postStorageError && projectStorageError ? "articles and projects" : postStorageError ? "articles" : "projects"} could not be read. They have not been changed; check browser storage and reload.
          </p>
        )}
        {storageReady && !hasStorageLocks && (
          <p role="status" className="text-sm text-text-secondary">
            This browser cannot coordinate simultaneous saves across tabs. Use one dashboard tab at a time to protect your changes.
          </p>
        )}

        {/* Statistiques */}
        <div className="grid md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="p-5 flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  Published Articles: {stats.published}
                </p>
                <h2 className="text-2xl font-semibold">{stats.published}</h2>
              </div>
              <Eye className="w-6 h-6 text-primary" />
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5 flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  Projects: {stats.projects}
                </p>
                <h2 className="text-2xl font-semibold">{stats.projects}</h2>
              </div>
              <BarChart3 className="w-6 h-6 text-primary" />
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5 flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  Total Articles: {stats.totalPosts}
                </p>
                <h2 className="text-2xl font-semibold">{stats.totalPosts}</h2>
              </div>
              <User className="w-6 h-6 text-primary" />
            </CardContent>
          </Card>
        </div>

        {/* Articles */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Articles</h2>
          {showPostForm && (
            <Card className="mb-6">
              <CardHeader className="flex flex-row justify-between items-center">
                <CardTitle>
                  {editingPost ? "Edit Article" : "New Article"}
                </CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  aria-label="Close article form"
                  disabled={postSaving}
                  onClick={() => setShowPostForm(false)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </CardHeader>
              <CardContent className="space-y-3">
                <Input
                  aria-label="Article title"
                  disabled={postSaving}
                  placeholder="Title"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                />
                <Input
                  aria-label="Article excerpt"
                  disabled={postSaving}
                  placeholder="Excerpt"
                  value={formData.excerpt}
                  onChange={(e) =>
                    setFormData({ ...formData, excerpt: e.target.value })
                  }
                />
                <Textarea
                  aria-label="Article content"
                  disabled={postSaving}
                  placeholder="Content"
                  value={formData.content}
                  onChange={(e) =>
                    setFormData({ ...formData, content: e.target.value })
                  }
                />
                <Input
                  aria-label="Article category"
                  disabled={postSaving}
                  placeholder="Category"
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                />
                <Input
                  aria-label="Article tags"
                  disabled={postSaving}
                  placeholder="Tags (separated by commas)"
                  value={formData.tags}
                  onChange={(e) =>
                    setFormData({ ...formData, tags: e.target.value })
                  }
                />
                <div className="flex gap-2">
                  <Button onClick={handleSavePost} disabled={!storageReady || postStorageError || postSaving}>
                    <Save className="w-4 h-4 mr-1" /> Save
                  </Button>
                  <Button
                    variant="outline"
                    disabled={postSaving}
                    onClick={() => setShowPostForm(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
          <div className="grid md:grid-cols-2 gap-4">
            {posts.map((post) => (
              <Card key={post.id}>
                <CardContent className="p-5">
                  <div className="flex justify-between">
                    <h3 className="font-semibold">{post.title}</h3>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        aria-label={`Edit article ${post.title}`}
                        disabled={!storageReady || postStorageError || postSaving}
                        onClick={() => handleEditPost(post)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        aria-label={`Delete article ${post.title}`}
                        disabled={!storageReady || postStorageError || postSaving}
                        onClick={() => handleDeletePost(post.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <p className="text-sm mt-2 text-muted-foreground">
                    {post.excerpt}
                  </p>
                  <Badge className="mt-2">{post.category}</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Projets */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Projects</h2>
          {showProjectForm && (
            <Card className="mb-6">
              <CardHeader className="flex flex-row justify-between items-center">
                <CardTitle>
                  {editingProject ? "Edit Project" : "New Project"}
                </CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  aria-label="Close project form"
                  disabled={projectSaving}
                  onClick={() => setShowProjectForm(false)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </CardHeader>
              <CardContent className="space-y-3">
                <Input
                  aria-label="Project title"
                  disabled={projectSaving}
                  placeholder="Project Title"
                  value={projectForm.title}
                  onChange={(e) =>
                    setProjectForm({ ...projectForm, title: e.target.value })
                  }
                />
                <Textarea
                  aria-label="Project description"
                  disabled={projectSaving}
                  placeholder="Project Description"
                  value={projectForm.description}
                  onChange={(e) =>
                    setProjectForm({
                      ...projectForm,
                      description: e.target.value,
                    })
                  }
                  rows={4}
                />
                <Input
                  aria-label="Project category"
                  disabled={projectSaving}
                  placeholder="Category (ex: frontend, backend, fullstack)"
                  value={projectForm.category}
                  onChange={(e) =>
                    setProjectForm({ ...projectForm, category: e.target.value })
                  }
                />
                <Input
                  aria-label="Project technologies"
                  disabled={projectSaving}
                  placeholder="Technologies (separated by commas)"
                  value={projectForm.techString}
                  onChange={(e) =>
                    setProjectForm({
                      ...projectForm,
                      techString: e.target.value,
                    })
                  }
                />
                <Input
                  aria-label="GitHub repository URL"
                  disabled={projectSaving}
                  placeholder="GitHub Repository URL"
                  value={projectForm.repoGit}
                  onChange={(e) =>
                    setProjectForm({ ...projectForm, repoGit: e.target.value })
                  }
                />
                <Input
                  aria-label="Live URL"
                  disabled={projectSaving}
                  placeholder="Live URL (optional)"
                  value={projectForm.liveUrl}
                  onChange={(e) =>
                    setProjectForm({ ...projectForm, liveUrl: e.target.value })
                  }
                />
                <Input
                  aria-label="Image URL"
                  disabled={projectSaving}
                  placeholder="Image URL (optional)"
                  value={projectForm.imageUrl}
                  onChange={(e) =>
                    setProjectForm({ ...projectForm, imageUrl: e.target.value })
                  }
                />
                <div className="flex gap-2">
                  <Button onClick={handleSaveProject} disabled={!storageReady || projectStorageError || projectSaving}>
                    <Save className="w-4 h-4 mr-1" /> Save
                  </Button>
                  <Button
                    variant="outline"
                    disabled={projectSaving}
                    onClick={() => setShowProjectForm(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
          <div className="grid md:grid-cols-2 gap-4">
            {projects.map((project) => (
              <Card key={project.id}>
                <CardContent className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex-1">
                      <h3 className="font-semibold">{project.title}</h3>
                      {project.category && (
                        <Badge variant="secondary" className="mt-1">
                          {project.category}
                        </Badge>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        aria-label={`Edit project ${project.title}`}
                        disabled={!storageReady || projectStorageError || projectSaving}
                        onClick={() => handleEditProject(project)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        aria-label={`Delete project ${project.title}`}
                        disabled={!storageReady || projectStorageError || projectSaving}
                        onClick={() => handleDeleteProject(project.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <p className="text-sm mt-2 text-muted-foreground line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex gap-2 mt-3 flex-wrap">
                    {project.tech.map((tech, index) => (
                      <Badge key={index} variant="outline">
                        {tech.name}
                      </Badge>
                    ))}
                  </div>
                  {project.repoGit && (
                    <div className="mt-3 text-xs text-muted-foreground truncate">
                      Repo: {project.repoGit}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DashboardClient;
