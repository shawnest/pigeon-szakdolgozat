CREATE SEQUENCE pigeons_id_seq;

CREATE TABLE pigeons (
    id BIGINT PRIMARY KEY DEFAULT nextval('pigeons_id_seq'),
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    ring_number TEXT NOT NULL UNIQUE,
    color TEXT NOT NULL,
    sex VARCHAR(10) NOT NULL,
    ability INTEGER NOT NULL DEFAULT 50,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

ALTER SEQUENCE pigeons_id_seq OWNED BY pigeons.id;

CREATE INDEX idx_pigeons_user_id ON pigeons(user_id);
CREATE INDEX idx_pigeons_ring_number ON pigeons(ring_number);
