// Empty storage since this app relies on client-side localStorage
export interface IStorage {}

export class MemStorage implements IStorage {}

export const storage = new MemStorage();
