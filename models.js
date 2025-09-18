import { DataTypes, Sequelize } from "sequelize";

export const sequelize = new Sequelize("sqlite:data/db.sqlite");

export const User = sequelize.define("User", {
  username: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  birthYear: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

export const Unit = sequelize.define("Unit", {
  area: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

Unit.belongsTo(User, { foreignKey: "ownerID" });
User.hasMany(Unit, { foreignKey: "ownerID" });

export const Item = sequelize.define("Item", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  count: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
});

Item.belongsTo(Unit, { foreignKey: "storageID" });
Unit.hasMany(Item, { foreignKey: "storageID" });

await sequelize.sync();
