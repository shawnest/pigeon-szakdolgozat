CREATE SEQUENCE race_entries_id_seq;

CREATE TABLE race_entries (
    id BIGINT PRIMARY KEY DEFAULT nextval('race_entries_id_seq'),
    race_id BIGINT NOT NULL REFERENCES races(id) ON DELETE CASCADE,
    pigeon_id BIGINT NOT NULL REFERENCES pigeons(id) ON DELETE CASCADE,
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    position INTEGER,
    score DOUBLE PRECISION,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(race_id, pigeon_id)
);

ALTER SEQUENCE race_entries_id_seq OWNED BY race_entries.id;

CREATE INDEX idx_race_entries_race_id ON race_entries(race_id);
CREATE INDEX idx_race_entries_pigeon_id ON race_entries(pigeon_id);
CREATE INDEX idx_race_entries_user_id ON race_entries(user_id);
CREATE INDEX idx_race_entries_position ON race_entries(race_id, position);
