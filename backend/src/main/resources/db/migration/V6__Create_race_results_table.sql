CREATE SEQUENCE race_results_id_seq;

CREATE TABLE race_results (
    id BIGINT PRIMARY KEY DEFAULT nextval('race_results_id_seq'),
    race_id BIGINT NOT NULL REFERENCES races(id) ON DELETE CASCADE,
    pigeon_id BIGINT NOT NULL REFERENCES pigeons(id) ON DELETE CASCADE,
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    position INTEGER NOT NULL,
    score DOUBLE PRECISION NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

ALTER SEQUENCE race_results_id_seq OWNED BY race_results.id;

CREATE INDEX idx_race_results_race_id ON race_results(race_id);
CREATE INDEX idx_race_results_pigeon_id ON race_results(pigeon_id);
CREATE INDEX idx_race_results_user_id ON race_results(user_id);
CREATE INDEX idx_race_results_position ON race_results(race_id, position);
