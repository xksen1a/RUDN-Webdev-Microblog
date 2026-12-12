import { Request, Response, NextFunction } from 'express';

export function validateIdParam(paramName: string) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const idStr = String(req.params[paramName] || '');
    const idNum = Number(idStr);
    if (!/^\d+$/.test(idStr) || !Number.isInteger(idNum) || idNum <= 0) {
       res.status(400).json({ error: `Параметр ${paramName} должен быть целым положительным числом` });
       return;
    }
    next();
  };
}

export function validateUserBody(req: Request, res: Response, next: NextFunction): void {
  let { email, displayName } = req.body;

  if (req.method === 'POST') {
    if (typeof email !== 'string' || typeof displayName !== 'string') {
       res.status(400).json({ error: 'Поля email и displayName обязательны и должны быть строками' });
       return;
    }
  }

  if (email !== undefined) {
    if (typeof email !== 'string') {
       res.status(400).json({ error: 'Email должен быть строкой' });
       return;
    }
    email = email.trim();
    req.body.email = email;
    const emailRegex = /^[^@\s]+@[^@\s]+$/;
    if (!emailRegex.test(email)) {
       res.status(400).json({ error: 'Некорректный формат email' });
       return;
    }
  }

  if (displayName !== undefined) {
    if (typeof displayName !== 'string') {
       res.status(400).json({ error: 'DisplayName должен быть строкой' });
       return;
    }
    displayName = displayName.trim();
    req.body.displayName = displayName;
    if (displayName.length < 1 || displayName.length > 50) {
       res.status(400).json({ error: 'DisplayName должен быть от 1 до 50 символов' });
       return;
    }
  }

  if (req.method === 'PATCH' && email === undefined && displayName === undefined) {
     res.status(400).json({ error: 'Тело запроса не может быть пустым' });
     return;
  }

  next();
}

export function validatePostBody(req: Request, res: Response, next: NextFunction): void {
  let { title, body, authorId } = req.body;

  if (req.method === 'POST') {
    if (typeof title !== 'string' || typeof body !== 'string' || authorId === undefined) {
       res.status(400).json({ error: 'Поля title, body и authorId обязательны' });
       return;
    }
    if (!Number.isInteger(authorId) || authorId <= 0) {
       res.status(400).json({ error: 'authorId должен быть целым положительным числом' });
       return;
    }
  }

  if (title !== undefined) {
    if (typeof title !== 'string') {
       res.status(400).json({ error: 'Title должен быть строкой' });
       return;
    }
    title = title.trim();
    req.body.title = title;
    if (title.length < 1 || title.length > 100) {
       res.status(400).json({ error: 'Title должен быть от 1 до 100 символов' });
       return;
    }
  }

  if (body !== undefined) {
    if (typeof body !== 'string') {
       res.status(400).json({ error: 'Body должен быть строкой' });
       return;
    }
    body = body.trim();
    req.body.body = body;
    if (body.length < 1 || body.length > 5000) {
       res.status(400).json({ error: 'Body должен быть от 1 до 5000 символов' });
       return;
    }
  }

  if (req.method === 'PATCH' && title === undefined && body === undefined) {
     res.status(400).json({ error: 'Тело запроса не может быть пустым' });
     return;
  }

  next();
}

export function validateCommentBody(req: Request, res: Response, next: NextFunction): void {
  let { body, authorId } = req.body;

  if (req.method === 'POST') {
    if (typeof body !== 'string' || authorId === undefined) {
       res.status(400).json({ error: 'Поля body и authorId обязательны' });
       return;
    }
    if (!Number.isInteger(authorId) || authorId <= 0) {
       res.status(400).json({ error: 'authorId должен быть целым положительным числом' });
       return;
    }
  }

  if (body !== undefined) {
    if (typeof body !== 'string') {
       res.status(400).json({ error: 'Body должен быть строкой' });
       return;
    }
    body = body.trim();
    req.body.body = body;
    if (body.length < 1 || body.length > 1000) {
       res.status(400).json({ error: 'Body комментария должен быть от 1 до 1000 символов' });
       return;
    }
  }

  if (req.method === 'PATCH' && body === undefined) {
    res.status(400).json({ error: 'Тело запроса не может быть пустым' });
    return;
  }

  next();
}
