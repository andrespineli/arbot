import mongoose, { Schema, Document } from 'mongoose';

export interface IOperation extends Document {
  type: string,
  exchange: string,
  price: number
}

export interface IArbitrage extends Document {
  sell: IOperation;
  buy: IOperation;
}

const ArbitrageSchema: Schema = new Schema({
  sell: { type: Object, required: true },
  buy: { type: Object, required: true },
  profit: { type: Number, required: true },
  accountId: { type: String, required: true }
});

export default mongoose.model<IArbitrage>('Arbitrage', ArbitrageSchema);