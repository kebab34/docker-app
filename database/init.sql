CREATE TABLE IF NOT EXISTS items (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO items (name, description) VALUES
    ('Docker', 'Plateforme de conteneurisation'),
    ('PostgreSQL', 'Base de données relationnelle'),
    ('Node.js', 'Runtime JavaScript'),
    ('Express', 'Framework web pour Node.js'),
    ('Nginx', 'Serveur web et reverse proxy');

SELECT 'Base de données initialisée avec succès!' AS message;
