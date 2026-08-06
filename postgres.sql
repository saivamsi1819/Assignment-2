SELECT 'CREATE DATABASE flyrank'
WHERE NOT EXISTS (
    SELECT FROM pg_database WHERE datname = 'flyrank'
)
\gexec

\connect flyrank

CREATE TABLE IF NOT EXISTS tasks(
    id SERIAL PRIMARY KEY ,
    title TEXT NOT NULL,
    done BOOLEAN NOT NULL DEFAULT false
);

INSERT INTO tasks(title, done)
SELECT 'do flyrank assignment', false
WHERE NOT EXISTS (SELECT 1 FROM tasks WHERE title = 'do flyrank assignment');

INSERT INTO tasks(title, done)
SELECT 'do leetcode problems', false
WHERE NOT EXISTS (SELECT 1 FROM tasks WHERE title = 'do leetcode problems');

INSERT INTO tasks(title, done)
SELECT 'do codeforces problems', false
WHERE NOT EXISTS (SELECT 1 FROM tasks WHERE title = 'do codeforces problems');

SELECT * FROM tasks;
