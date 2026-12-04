export type DiagramElement = {
  id: string;
  type: string;
  content: string;
  children?: DiagramElement[];
};

export type Project = {
  id: string;
  name: string;
  diagram: DiagramElement[];
  createdAt: Date;
};