import mongoose, { Schema, Document } from 'mongoose';

interface IExchange extends Document {
  symbol: string;
}

interface IOperationOption extends Document {
  operationValue: number;
  minProfit: number;
}

export interface IAccount extends Document {
  id: string;
  name: string;
  email: string;
  password: string;
  operationOption?: IOperationOption;
  exchanges?: IExchange[];
}

const AccountSchema: Schema = new Schema({
  id: { type: String, required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  password: { type: String, required: true },
  operationOption: { type: Object, required: false },
  exchanges: { type: Array, required: false }
});

export default mongoose.model<IAccount>('Account', AccountSchema);