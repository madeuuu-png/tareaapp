export interface Database {
    public: {
      Tables: {
        profiles: {
          Row: {
            id: string;
            nombre: string;
            email: string;
            created_at: string;
          };
          Insert: {
            id: string;
            nombre: string;
            email: string;
            created_at?: string;
          };
          Update: {
            id?: string;
            nombre?: string;
            email?: string;
            created_at?: string;
          };
        };
        tasks: {
          Row: {
            id: string;
            user_id: string;
            titulo: string;
            descripcion: string;
            completada: boolean;
            created_at: string;
            updated_at: string;
          };
          Insert: {
            id?: string;
            user_id: string;
            titulo: string;
            descripcion: string;
            completada?: boolean;
            created_at?: string;
            updated_at?: string;
          };
          Update: {
            id?: string;
            user_id?: string;
            titulo?: string;
            descripcion?: string;
            completada?: boolean;
            created_at?: string;
            updated_at?: string;
          };
        };
      };
    };
  }
  
  export type Profile = Database['public']['Tables']['profiles']['Row'];
  export type Task = Database['public']['Tables']['tasks']['Row'];
  export type InsertTask = Database['public']['Tables']['tasks']['Insert'];
  export type UpdateTask = Database['public']['Tables']['tasks']['Update'];