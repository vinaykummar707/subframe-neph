import { useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { getSupabaseClient } from "@/lib/supabase";
import type {
  Database,
  TableInsert,
  TableName,
  TableRow,
  TableUpdate,
} from "@/types/database";

export type CrudFilterOperator =
  | "eq"
  | "neq"
  | "gt"
  | "gte"
  | "lt"
  | "lte"
  | "like"
  | "ilike"
  | "is"
  | "in"
  | "contains"
  | "containedBy"
  | "overlaps";

export interface CrudFilter<TRow> {
  column: Extract<keyof TRow, string>;
  operator?: CrudFilterOperator;
  value: unknown;
}

export interface CrudOrder<TRow> {
  column: Extract<keyof TRow, string>;
  ascending?: boolean;
  nullsFirst?: boolean;
  referencedTable?: string;
}

export interface CrudRange {
  from: number;
  to: number;
}

export interface CrudSelectOptions<TRow> {
  columns?: string;
  filters?: CrudFilter<TRow>[];
  orderBy?: CrudOrder<TRow> | Array<CrudOrder<TRow>>;
  limit?: number;
  range?: CrudRange;
  head?: boolean;
}

export interface CrudMutationOptions<TRow> extends Omit<
  CrudSelectOptions<TRow>,
  "head"
> {
  returning?: string;
  allowEmptyFilters?: boolean;
}

export interface CrudUpsertOptions<TRow> extends CrudMutationOptions<TRow> {
  onConflict?: string;
  ignoreDuplicates?: boolean;
  defaultToNull?: boolean;
}

export type SupabaseCustomOperation<TResult> = (
  client: SupabaseClient<Database>,
) => Promise<{ data: TResult | null; error: unknown }>;

function toErrorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message;
  }

  if (
    typeof error === "object" &&
    error !== null &&
    "message" in error &&
    typeof error.message === "string"
  ) {
    return error.message;
  }

  return "Something went wrong while talking to Supabase.";
}

function ensureFiltersPresent<TRow>(
  filters: CrudFilter<TRow>[] | undefined,
  allowEmptyFilters: boolean | undefined,
  operationName: string,
) {
  if (!allowEmptyFilters && (!filters || filters.length === 0)) {
    throw new Error(
      `${operationName} requires at least one filter. Pass allowEmptyFilters: true to target all rows intentionally.`,
    );
  }
}

function applyFilter<TRow>(queryBuilder: any, filter: CrudFilter<TRow>) {
  const operator = filter.operator ?? "eq";

  switch (operator) {
    case "eq":
      return queryBuilder.eq(filter.column, filter.value);
    case "neq":
      return queryBuilder.neq(filter.column, filter.value);
    case "gt":
      return queryBuilder.gt(filter.column, filter.value);
    case "gte":
      return queryBuilder.gte(filter.column, filter.value);
    case "lt":
      return queryBuilder.lt(filter.column, filter.value);
    case "lte":
      return queryBuilder.lte(filter.column, filter.value);
    case "like":
      return queryBuilder.like(filter.column, filter.value);
    case "ilike":
      return queryBuilder.ilike(filter.column, filter.value);
    case "is":
      return queryBuilder.is(filter.column, filter.value);
    case "in":
      if (!Array.isArray(filter.value)) {
        throw new Error(
          `The in operator for ${filter.column} expects an array value.`,
        );
      }

      return queryBuilder.in(filter.column, filter.value);
    case "contains":
      return queryBuilder.contains(filter.column, filter.value);
    case "containedBy":
      return queryBuilder.containedBy(filter.column, filter.value);
    case "overlaps":
      return queryBuilder.overlaps(filter.column, filter.value);
    default:
      return queryBuilder;
  }
}

function applyFilters<TRow>(queryBuilder: any, filters?: CrudFilter<TRow>[]) {
  if (!filters?.length) {
    return queryBuilder;
  }

  let nextQuery = queryBuilder;

  for (const filter of filters) {
    nextQuery = applyFilter(nextQuery, filter);
  }

  return nextQuery;
}

function applyOrder<TRow>(
  queryBuilder: any,
  orderBy?: CrudOrder<TRow> | Array<CrudOrder<TRow>>,
) {
  if (!orderBy) {
    return queryBuilder;
  }

  const items = Array.isArray(orderBy) ? orderBy : [orderBy];
  let nextQuery = queryBuilder;

  for (const order of items) {
    nextQuery = nextQuery.order(order.column, {
      ascending: order.ascending,
      nullsFirst: order.nullsFirst,
      referencedTable: order.referencedTable,
    });
  }

  return nextQuery;
}

function applySelectOptions<TRow>(
  queryBuilder: any,
  options?: CrudSelectOptions<TRow>,
) {
  let nextQuery = applyFilters(queryBuilder, options?.filters);
  nextQuery = applyOrder(nextQuery, options?.orderBy);

  if (typeof options?.limit === "number") {
    nextQuery = nextQuery.limit(options.limit);
  }

  if (options?.range) {
    nextQuery = nextQuery.range(options.range.from, options.range.to);
  }

  return nextQuery;
}

async function listRows<TTable extends TableName>(
  table: TTable,
  options?: CrudSelectOptions<TableRow<TTable>>,
) {
  const client = getSupabaseClient();

  let queryBuilder = client
    .from(table)
    .select(options?.columns ?? "*", { head: options?.head });

  queryBuilder = applySelectOptions(queryBuilder, options);

  const { data, error } = await queryBuilder;

  if (error) {
    throw error;
  }

  return (data ?? []) as TableRow<TTable>[];
}

async function getOneRow<TTable extends TableName>(
  table: TTable,
  options: CrudSelectOptions<TableRow<TTable>>,
) {
  const client = getSupabaseClient();

  let queryBuilder = client.from(table).select(options.columns ?? "*");
  queryBuilder = applySelectOptions(queryBuilder, options);

  const { data, error } = await queryBuilder.maybeSingle();

  if (error) {
    throw error;
  }

  return (data ?? null) as TableRow<TTable> | null;
}

async function createRow<TTable extends TableName>(
  table: TTable,
  values: TableInsert<TTable>,
  options?: CrudMutationOptions<TableRow<TTable>>,
) {
  const client = getSupabaseClient();

  let queryBuilder = client
    .from(table)
    .insert(values)
    .select(options?.returning ?? "*");

  queryBuilder = applySelectOptions(queryBuilder, options);

  const { data, error } = await queryBuilder.single();

  if (error) {
    throw error;
  }

  return (data ?? null) as TableRow<TTable> | null;
}

async function createManyRows<TTable extends TableName>(
  table: TTable,
  values: TableInsert<TTable>[],
  options?: CrudMutationOptions<TableRow<TTable>>,
) {
  const client = getSupabaseClient();

  let queryBuilder = client
    .from(table)
    .insert(values)
    .select(options?.returning ?? "*");

  queryBuilder = applySelectOptions(queryBuilder, options);

  const { data, error } = await queryBuilder;

  if (error) {
    throw error;
  }

  return (data ?? []) as TableRow<TTable>[];
}

async function updateRows<TTable extends TableName>(
  table: TTable,
  values: TableUpdate<TTable>,
  options: CrudMutationOptions<TableRow<TTable>>,
) {
  ensureFiltersPresent(options.filters, options.allowEmptyFilters, "Update");

  const client = getSupabaseClient();

  let queryBuilder = client
    .from(table)
    .update(values)
    .select(options.returning ?? "*");

  queryBuilder = applySelectOptions(queryBuilder, options);

  const { data, error } = await queryBuilder;

  if (error) {
    throw error;
  }

  return (data ?? []) as TableRow<TTable>[];
}

async function updateOneRow<TTable extends TableName>(
  table: TTable,
  values: TableUpdate<TTable>,
  options: CrudMutationOptions<TableRow<TTable>>,
) {
  ensureFiltersPresent(options.filters, options.allowEmptyFilters, "Update");

  const client = getSupabaseClient();

  let queryBuilder = client
    .from(table)
    .update(values)
    .select(options.returning ?? "*");

  queryBuilder = applySelectOptions(queryBuilder, options);

  const { data, error } = await queryBuilder.maybeSingle();

  if (error) {
    throw error;
  }

  return (data ?? null) as TableRow<TTable> | null;
}

async function upsertRows<TTable extends TableName>(
  table: TTable,
  values: TableInsert<TTable> | TableInsert<TTable>[],
  options?: CrudUpsertOptions<TableRow<TTable>>,
) {
  const client = getSupabaseClient();

  let queryBuilder = client
    .from(table)
    .upsert(values, {
      onConflict: options?.onConflict,
      ignoreDuplicates: options?.ignoreDuplicates,
      defaultToNull: options?.defaultToNull,
    })
    .select(options?.returning ?? "*");

  queryBuilder = applySelectOptions(queryBuilder, options);

  const { data, error } = await queryBuilder;

  if (error) {
    throw error;
  }

  return (data ?? []) as TableRow<TTable>[];
}

async function upsertOneRow<TTable extends TableName>(
  table: TTable,
  value: TableInsert<TTable>,
  options?: CrudUpsertOptions<TableRow<TTable>>,
) {
  const rows = await upsertRows(table, value, options);
  return rows[0] ?? null;
}

async function deleteRows<TTable extends TableName>(
  table: TTable,
  options: CrudMutationOptions<TableRow<TTable>>,
) {
  ensureFiltersPresent(options.filters, options.allowEmptyFilters, "Delete");

  const client = getSupabaseClient();

  let queryBuilder = client
    .from(table)
    .delete()
    .select(options.returning ?? "*");

  queryBuilder = applySelectOptions(queryBuilder, options);

  const { data, error } = await queryBuilder;

  if (error) {
    throw error;
  }

  return (data ?? []) as TableRow<TTable>[];
}

async function countRows<TTable extends TableName>(
  table: TTable,
  options?: Omit<
    CrudSelectOptions<TableRow<TTable>>,
    "head" | "range" | "limit" | "orderBy"
  >,
) {
  const client = getSupabaseClient();

  let queryBuilder = client.from(table).select(options?.columns ?? "*", {
    count: "exact",
    head: true,
  });

  queryBuilder = applyFilters(queryBuilder, options?.filters);

  const { count, error } = await queryBuilder;

  if (error) {
    throw error;
  }

  return count ?? 0;
}

async function runCustomOperation<TResult>(
  operation: SupabaseCustomOperation<TResult>,
) {
  const { data, error } = await operation(getSupabaseClient());

  if (error) {
    throw error;
  }

  return data;
}

async function runRpc<TResult>(
  functionName: string,
  args?: Record<string, unknown>,
) {
  const { data, error } = await getSupabaseClient().rpc(functionName, args);

  if (error) {
    throw error;
  }

  return data as TResult;
}

export function createSupabaseCrud<TTable extends TableName>(table: TTable) {
  return {
    list: (options?: CrudSelectOptions<TableRow<TTable>>) =>
      listRows(table, options),
    getOne: (options: CrudSelectOptions<TableRow<TTable>>) =>
      getOneRow(table, options),
    create: (
      values: TableInsert<TTable>,
      options?: CrudMutationOptions<TableRow<TTable>>,
    ) => createRow(table, values, options),
    createMany: (
      values: TableInsert<TTable>[],
      options?: CrudMutationOptions<TableRow<TTable>>,
    ) => createManyRows(table, values, options),
    update: (
      values: TableUpdate<TTable>,
      options: CrudMutationOptions<TableRow<TTable>>,
    ) => updateRows(table, values, options),
    updateOne: (
      values: TableUpdate<TTable>,
      options: CrudMutationOptions<TableRow<TTable>>,
    ) => updateOneRow(table, values, options),
    upsert: (
      values: TableInsert<TTable> | TableInsert<TTable>[],
      options?: CrudUpsertOptions<TableRow<TTable>>,
    ) => upsertRows(table, values, options),
    upsertOne: (
      value: TableInsert<TTable>,
      options?: CrudUpsertOptions<TableRow<TTable>>,
    ) => upsertOneRow(table, value, options),
    remove: (options: CrudMutationOptions<TableRow<TTable>>) =>
      deleteRows(table, options),
    count: (
      options?: Omit<
        CrudSelectOptions<TableRow<TTable>>,
        "head" | "range" | "limit" | "orderBy"
      >,
    ) => countRows(table, options),
    custom: <TResult>(operation: SupabaseCustomOperation<TResult>) =>
      runCustomOperation(operation),
    rpc: <TResult>(functionName: string, args?: Record<string, unknown>) =>
      runRpc<TResult>(functionName, args),
  };
}

export function useSupabaseCrud<TTable extends TableName>(table: TTable) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const crud = createSupabaseCrud(table);

  async function execute<TResult>(operation: () => Promise<TResult>) {
    setIsLoading(true);
    setError(null);

    try {
      const result = await operation();
      setIsLoading(false);
      return result;
    } catch (nextError) {
      const message = toErrorMessage(nextError);
      setError(message);
      setIsLoading(false);
      throw nextError;
    }
  }

  return {
    isLoading,
    error,
    clearError: () => setError(null),
    list: (options?: CrudSelectOptions<TableRow<TTable>>) =>
      execute(() => crud.list(options)),
    getOne: (options: CrudSelectOptions<TableRow<TTable>>) =>
      execute(() => crud.getOne(options)),
    create: (
      values: TableInsert<TTable>,
      options?: CrudMutationOptions<TableRow<TTable>>,
    ) => execute(() => crud.create(values, options)),
    createMany: (
      values: TableInsert<TTable>[],
      options?: CrudMutationOptions<TableRow<TTable>>,
    ) => execute(() => crud.createMany(values, options)),
    update: (
      values: TableUpdate<TTable>,
      options: CrudMutationOptions<TableRow<TTable>>,
    ) => execute(() => crud.update(values, options)),
    updateOne: (
      values: TableUpdate<TTable>,
      options: CrudMutationOptions<TableRow<TTable>>,
    ) => execute(() => crud.updateOne(values, options)),
    upsert: (
      values: TableInsert<TTable> | TableInsert<TTable>[],
      options?: CrudUpsertOptions<TableRow<TTable>>,
    ) => execute(() => crud.upsert(values, options)),
    upsertOne: (
      value: TableInsert<TTable>,
      options?: CrudUpsertOptions<TableRow<TTable>>,
    ) => execute(() => crud.upsertOne(value, options)),
    remove: (options: CrudMutationOptions<TableRow<TTable>>) =>
      execute(() => crud.remove(options)),
    count: (
      options?: Omit<
        CrudSelectOptions<TableRow<TTable>>,
        "head" | "range" | "limit" | "orderBy"
      >,
    ) => execute(() => crud.count(options)),
    custom: <TResult>(operation: SupabaseCustomOperation<TResult>) =>
      execute(() => crud.custom(operation)),
    rpc: <TResult>(functionName: string, args?: Record<string, unknown>) =>
      execute(() => crud.rpc<TResult>(functionName, args)),
  };
}
