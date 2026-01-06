import React, { createContext, useContext, useEffect, useState } from 'react';
import { Project, Block, ProjectType, BlockType, Reminder } from '../types';
import { supabase } from '../lib/supabase';
import { useAuth } from './AuthContext';

interface StoreContextType {
  projects: Project[];
  loading: boolean;
  addProject: (project: Omit<Project, 'id' | 'createdAt' | 'updatedAt' | 'blocks'>) => Promise<string | null>;
  updateProject: (id: string, updates: Partial<Project>) => Promise<void>;
  deleteProject: (id: string) => Promise<void>;
  addBlock: (projectId: string, block: Omit<Block, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateBlock: (projectId: string, blockId: string, updates: Partial<Block>) => Promise<void>;
  deleteBlock: (projectId: string, blockId: string) => Promise<void>;
  getReminders: () => Reminder[];
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchProjects = async () => {
    if (!user) {
      setProjects([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const { data: projectsData, error: projectsError } = await supabase
        .from('projects')
        .select('*')
        .order('created_at', { ascending: false });

      if (projectsError) throw projectsError;

      const { data: blocksData, error: blocksError } = await supabase
        .from('blocks')
        .select('*')
        .order('order', { ascending: true });

      if (blocksError) throw blocksError;

      const formattedProjects: Project[] = projectsData.map((p: any) => ({
        id: p.id,
        name: p.name,
        type: p.type as ProjectType,
        description: p.description,
        strategicFields: p.strategic_fields,
        tags: p.tags || [],
        createdAt: p.created_at,
        updatedAt: p.updated_at,
        blocks: blocksData
          .filter((b: any) => b.project_id === p.id)
          .map((b: any) => ({
            id: b.id,
            type: b.type as BlockType,
            content: b.content,
            metadata: b.metadata,
            tags: b.tags || [],
            createdAt: b.created_at,
            updatedAt: b.updated_at,
          })),
      }));

      setProjects(formattedProjects);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, [user]);

  const addProject = async (project: Omit<Project, 'id' | 'createdAt' | 'updatedAt' | 'blocks'>) => {
    if (!user) return null;

    try {
      const { data, error } = await supabase
        .from('projects')
        .insert({
          name: project.name,
          description: project.description,
          type: project.type,
          strategic_fields: project.strategicFields,
          tags: project.tags,
          user_id: user.id,
        })
        .select()
        .single();

      if (error) throw error;

      await fetchProjects();
      return data.id;
    } catch (error) {
      console.error('Error adding project:', error);
      return null;
    }
  };

  const updateProject = async (id: string, updates: Partial<Project>) => {
    try {
      const dbUpdates: any = { ...updates, updated_at: new Date().toISOString() };
      if (updates.strategicFields) {
        dbUpdates.strategic_fields = updates.strategicFields;
        delete dbUpdates.strategicFields;
      }
      delete dbUpdates.blocks; // Blocks are handled separately
      delete dbUpdates.id;
      delete dbUpdates.createdAt;

      const { error } = await supabase
        .from('projects')
        .update(dbUpdates)
        .eq('id', id);

      if (error) throw error;
      await fetchProjects();
    } catch (error) {
      console.error('Error updating project:', error);
    }
  };

  const deleteProject = async (id: string) => {
    try {
      const { error } = await supabase
        .from('projects')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setProjects(prev => prev.filter(p => p.id !== id));
    } catch (error) {
      console.error('Error deleting project:', error);
    }
  };

  const addBlock = async (projectId: string, block: Omit<Block, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      const { error } = await supabase
        .from('blocks')
        .insert({
          project_id: projectId,
          type: block.type,
          content: block.content,
          metadata: block.metadata,
          tags: block.tags,
        });

      if (error) throw error;
      await fetchProjects();
    } catch (error) {
      console.error('Error adding block:', error);
    }
  };

  const updateBlock = async (projectId: string, blockId: string, updates: Partial<Block>) => {
    try {
      const dbUpdates: any = { ...updates, updated_at: new Date().toISOString() };
      delete dbUpdates.id;
      delete dbUpdates.createdAt;

      const { error } = await supabase
        .from('blocks')
        .update(dbUpdates)
        .eq('id', blockId);

      if (error) throw error;
      await fetchProjects();
    } catch (error) {
      console.error('Error updating block:', error);
    }
  };

  const deleteBlock = async (projectId: string, blockId: string) => {
    try {
      const { error } = await supabase
        .from('blocks')
        .delete()
        .eq('id', blockId);

      if (error) throw error;
      await fetchProjects();
    } catch (error) {
      console.error('Error deleting block:', error);
    }
  };

  const getReminders = (): Reminder[] => {
    const reminders: Reminder[] = [];
    projects.forEach(p => {
      p.blocks.filter(b => b.type === BlockType.REMINDER).forEach(b => {
        reminders.push({
          id: b.id,
          projectId: p.id,
          projectName: p.name,
          text: b.content,
          date: b.metadata?.dueDate || b.createdAt,
          completed: !!b.metadata?.completed
        });
      });
    });
    return reminders.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  };

  const value = {
    projects,
    loading,
    addProject,
    updateProject,
    deleteProject,
    addBlock,
    updateBlock,
    deleteBlock,
    getReminders,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export const useStoreContext = () => {
  const context = useContext(StoreContext);
  if (context === undefined) {
    throw new Error('useStoreContext must be used within a StoreProvider');
  }
  return context;
};
