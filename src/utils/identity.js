import { children } from "@data/mockData";

export function childCodeFor(childId) {
  return children.find((c) => c.id === childId)?.code ?? null;
}

export function childNameFor(childId) {
  return children.find((c) => c.id === childId)?.name ?? childId;
}

export function childByCode(code) {
  return children.find((c) => c.code === code) ?? null;
}
