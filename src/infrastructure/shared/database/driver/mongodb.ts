import mongoose from "mongoose";
import { Database } from "@arbot/infrastructure/shared/database/database";

export class MongoDB implements Database {
  private uri: string;

  public constructor(uri: string) {
    this.uri = uri;
  }

  public async connect(): Promise<void> {
    try {
      await mongoose.connect(this.uri, { useNewUrlParser: true, useUnifiedTopology: true });
      console.log('[Mongoose] Connected to mongodb.');
    } catch (error) {
      console.log('[Mongoose] Connection fail.', error);
    }
  }
}