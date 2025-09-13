
export enum Category {
  Finance = 'Finance',
  HR = 'HR',
  Legal = 'Legal',
  Marketing = 'Marketing',
  Technical = 'Technical',
}

export interface Document {
  id: string;
  title: string;
  category: Category;
  author: string;
  uploadDate: string;
  content: string;
  summary: string;
}
