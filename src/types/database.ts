export interface Profile {
  id: string;
  created_at: string;
  firstName: string;
  lastName: string;
  roleId: string;
  deleted: boolean;
  active: boolean;
}

export interface CreateProfileInput {
  id?: string;
  created_at?: string;
  firstName: string;
    lastName: string;
    roleId: string;
  deleted?: boolean;
  active?: boolean;
}

export interface UpdateProfileInput {
  firstName?: string;
  lastName?: string;
  deleted?: boolean;
  active?: boolean;
}

type TableDefinition<Row, Insert, Update> = {
  Row: Row;
  Insert: Insert;
  Update: Update;
  Relationships: [];
};

export interface Database {
  public: {
    Tables: {
      profiles: TableDefinition<
        Profile,
        CreateProfileInput,
        UpdateProfileInput
      >;
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}

export type TableName = keyof Database["public"]["Tables"];

export type TableRow<TTable extends TableName> =
  Database["public"]["Tables"][TTable]["Row"];

export type TableInsert<TTable extends TableName> =
  Database["public"]["Tables"][TTable]["Insert"];

export type TableUpdate<TTable extends TableName> =
  Database["public"]["Tables"][TTable]["Update"];
