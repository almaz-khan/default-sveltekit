import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';
import { env } from '$env/dynamic/private';

export function getDb() {
	if (!env.DATABASE_URL) throw new Error('DATABASE_URL is not set');

	if (!global.db) {
		const client = postgres(env.DATABASE_URL);

		global.db = drizzle(client, { schema });
	}

	return global.db;
}
