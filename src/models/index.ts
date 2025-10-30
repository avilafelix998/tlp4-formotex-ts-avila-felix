import User from './User';
import Equipment from './Equipment';

// Definir asociaciones
User.hasMany(Equipment, {
  foreignKey: 'userId',
  as: 'equipments',
});

Equipment.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user',
});

export { User, Equipment };