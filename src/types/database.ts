export type Json =
  | string | number | boolean | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  __InternalSupabase: { PostgrestVersion: "17.1" };
  public: {
    Tables: {
      profiles: {
        Row: { id: string; full_name: string | null; company_name: string | null; avatar_url: string | null; created_at: string; updated_at: string };
        Insert: { id: string; full_name?: string | null; company_name?: string | null; avatar_url?: string | null; created_at?: string; updated_at?: string };
        Update: { id?: string; full_name?: string | null; company_name?: string | null; avatar_url?: string | null; created_at?: string; updated_at?: string };
        Relationships: [];
      };
      audit_runs: {
        Row: { id: string; user_id: string; audit_type: string; title: string; source_filename: string | null; status: string; summary: Json; result: Json; error_message: string | null; created_at: string; updated_at: string; completed_at: string | null };
        Insert: { id?: string; user_id: string; audit_type: string; title: string; source_filename?: string | null; status?: string; summary?: Json; result?: Json; error_message?: string | null; created_at?: string; updated_at?: string; completed_at?: string | null };
        Update: { id?: string; user_id?: string; audit_type?: string; title?: string; source_filename?: string | null; status?: string; summary?: Json; result?: Json; error_message?: string | null; created_at?: string; updated_at?: string; completed_at?: string | null };
        Relationships: [];
      };
      audit_findings: {
        Row: { id: string; audit_id: string; category: string; severity: string; title: string; description: string | null; evidence: Json; created_at: string };
        Insert: { id?: string; audit_id: string; category: string; severity: string; title: string; description?: string | null; evidence?: Json; created_at?: string };
        Update: { id?: string; audit_id?: string; category?: string; severity?: string; title?: string; description?: string | null; evidence?: Json; created_at?: string };
        Relationships: [{ foreignKeyName: "audit_findings_audit_id_fkey"; columns: ["audit_id"]; isOneToOne: false; referencedRelation: "audit_runs"; referencedColumns: ["id"] }];
      };
    };
    Views: { [_ in never]: never };
    Functions: { [_ in never]: never };
    Enums: { [_ in never]: never };
    CompositeTypes: { [_ in never]: never };
  };
};
