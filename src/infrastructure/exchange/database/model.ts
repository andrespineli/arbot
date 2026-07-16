import mongoose, { Schema, Document } from 'mongoose';

export interface IExchange extends Document {
  id: string,
  name: string,
  symbol:string
  tax: number
}

const ExchangeSchema: Schema = new Schema({
  id: { type: String, required: true },
  name: { type: String, required: true },
  symbol: { type: String, required: true },
  tax: { type: Number, required: true },
});

export default mongoose.model<IExchange>('Exchange', ExchangeSchema);