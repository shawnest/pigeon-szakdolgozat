CREATE SEQUENCE races_id_seq;

CREATE TABLE races (
    id BIGINT PRIMARY KEY DEFAULT nextval('races_id_seq'),
    location TEXT NOT NULL,
    distance DOUBLE PRECISION NOT NULL,
    liberation_date_time TIMESTAMP NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

ALTER SEQUENCE races_id_seq OWNED BY races.id;

CREATE INDEX idx_races_liberation_date_time ON races(liberation_date_time);
CREATE INDEX idx_races_location ON races(location);
