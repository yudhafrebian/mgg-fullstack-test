CREATE TABLE IF NOT EXISTS products (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    vendor VARCHAR(255),
    handle VARCHAR(255) UNIQUE,
    price NUMERIC(12,2),
    image_url TEXT
);


