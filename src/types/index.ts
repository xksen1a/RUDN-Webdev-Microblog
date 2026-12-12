export interface User {
  id: number;
  email: string;
  displayName: string;
  createdAt: string;
}

export interface AuthorSummary {
  id: number;
  displayName: string;
}

export interface Post {
  id: number;
  title: string;
  body: string;
  author: AuthorSummary;
  commentsCount: number;
  createdAt: string;
}

export interface Comment {
  id: number;
  postId: number;
  body: string;
  author: AuthorSummary;
  createdAt: string;
}
