INSERT INTO users (email, display_name) VALUES
('anna@example.com', 'Анна'),
('boris@example.com', 'Борис'),
('clara@example.com', 'Клара');

INSERT INTO posts (title, body, author_id) VALUES
('Первый пост', 'Привет, микроблог!', 1),
('Разработка на Express', 'Изучаем слоистую архитектуру.', 1),
('PostgreSQL это мощь', 'Особенно без ORM на чистом SQL.', 2),
('TypeScript в тренде', 'Типизация спасает от багов.', 2),
('Финальный дедлайн', 'Успеть бы до 23:59.', 3);

INSERT INTO comments (post_id, body, author_id) VALUES
(1, 'Отличный пост!', 2),
(1, 'Добро пожаловать!', 3),
(2, 'Согласен, слои — это тема.', 2),
(3, 'Чистый SQL рулит!', 1),
(5, 'Удачи со сдачей!', 1);
