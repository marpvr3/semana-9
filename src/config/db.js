import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const uri = process.env.MONGODB_URI || process.env.URI_DB;

    if (!uri) {
      console.warn('Servicio de datos no configurado. Se utilizará contenido de demostración.');
      return false;
    }

    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });

    console.info('Servicio de datos conectado correctamente.');
    return true;
  } catch (error) {
    console.warn('No fue posible establecer la conexión con el servicio de datos.');
    return false;
  }
};

export default connectDB;
