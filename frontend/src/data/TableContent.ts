import { SortColumnType } from "../types/filter/filters.types";


const Members: SortColumnType[] = [{
    ColumnSort: "document",
    ColumnName: "documento"
}, {
    ColumnSort: "lastname",
    ColumnName: 'nombre'
}, {}]


const Membership: SortColumnType[] = [{
    ColumnSort: 'document',
    ColumnName: 'documento'
}, {
    ColumnSort: 'lastname',
    ColumnName: 'nombre'
}, {
    ColumnSort: 'membership_type',
    ColumnName: 'tipo de membresía'
}, {
    ColumnSort: 'status',
    ColumnName: 'estado'
}, {
    ColumnSort: 'end_date',
    ColumnName: 'dia de finalización'
}, {
    ColumnSort: 'days_used',
    ColumnName: 'dias usados'
}]

export const TablesContent = {
    Members,
    Membership
}