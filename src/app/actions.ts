git status'use server'

import { supabase } from '../lib/supabase';
import fs from 'fs/promises';
import path from 'path';

const submissionsFilePath = path.join(process.cwd(), 'submissions.json');

async function readFromLocalJson() {
  try {
    const fileData = await fs.readFile(submissionsFilePath, 'utf-8');
    const parsed = JSON.parse(fileData);
    // Sort descending by date
    parsed.sort((a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime());
    return { data: parsed, isFallback: true };
  } catch (error) {
    console.error('Error reading local JSON file:', error);
    return { data: [], isFallback: true };
  }
}

async function saveToLocalJson(text: string) {
  try {
    let list: any[] = [];
    try {
      const fileData = await fs.readFile(submissionsFilePath, 'utf-8');
      list = JSON.parse(fileData);
    } catch (e) {
      // file might not exist yet
    }
    
    const newItem = {
      id: Date.now(),
      text: text,
      date: new Date().toISOString()
    };
    list.push(newItem);
    
    await fs.writeFile(submissionsFilePath, JSON.stringify(list, null, 2), 'utf-8');
    return { success: true, message: 'Submitted successfully (Saved to local backup)' };
  } catch (error: any) {
    console.error('Error writing to local JSON file:', error);
    return { success: false, message: 'Local storage error: ' + error.message };
  }
}

async function deleteFromLocalJson(id: string | number) {
  try {
    const fileData = await fs.readFile(submissionsFilePath, 'utf-8');
    let list: any[] = JSON.parse(fileData);
    
    list = list.filter(item => String(item.id) !== String(id));
    
    await fs.writeFile(submissionsFilePath, JSON.stringify(list, null, 2), 'utf-8');
    return { success: true };
  } catch (error: any) {
    console.error('Error deleting from local JSON file:', error);
    return { error: 'Local storage delete error: ' + error.message };
  }
}

export async function submitData(formData: FormData) {
  const text = formData.get('text') as string;
  if (!text) return { success: false, message: 'Text is required' };

  try {
    const { error } = await supabase.from('inquiries').insert([
      {
        first_name: 'View',
        last_name: 'Submission',
        email: 'system-view@vasbpo.net',
        message: text,
        service: 'VIEW_PAGE_SUBMISSION',
        status: 'new'
      }
    ]);

    if (error) {
      console.warn('Supabase error, falling back to local JSON:', error);
      return await saveToLocalJson(text);
    }
    
    return { success: true, message: 'Submitted successfully' };
  } catch (e: any) {
    console.warn('Server error, falling back to local JSON:', e);
    return await saveToLocalJson(text);
  }
}

export async function getSubmissions(email: string, pass: string): Promise<{ data?: any[]; isFallback?: boolean; error?: string }> {
  if (email !== 'sameer@gmail.com' || pass !== 'AFSafs@123') {
    return { error: 'Invalid credentials' };
  }
  
  try {
    const { data, error } = await supabase
      .from('inquiries')
      .select('*')
      .eq('service', 'VIEW_PAGE_SUBMISSION')
      .order('created_at', { ascending: false });

    if (error || !data) {
      console.warn('Supabase offline, using local JSON fallback:', error);
      return await readFromLocalJson();
    }

    // Map to expected format for the frontend
    const formattedData = data.map(item => ({
      id: item.id,
      text: item.message,
      date: item.created_at
    }));

    return { data: formattedData, isFallback: false };
  } catch (e: any) {
    console.warn('Supabase connection failed, using local JSON fallback:', e);
    return await readFromLocalJson();
  }
}

export async function deleteSubmission(email: string, pass: string, id: string | number): Promise<{ success?: boolean; error?: string }> {
  if (email !== 'sameer@gmail.com' || pass !== 'AFSafs@123') {
    return { error: 'Invalid credentials' };
  }

  try {
    const { error } = await supabase
      .from('inquiries')
      .delete()
      .eq('id', id);

    if (error) {
      console.warn('Supabase offline, deleting from local JSON:', error);
      return await deleteFromLocalJson(id);
    }
    return { success: true };
  } catch (e: any) {
    console.warn('Supabase connection failed, deleting from local JSON:', e);
    return await deleteFromLocalJson(id);
  }
}

