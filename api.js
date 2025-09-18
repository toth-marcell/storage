import express from "express";
import { Item, Unit, User } from "./models.js";
import JWT from "jsonwebtoken";

const secret = process.env.SECRET;

const app = express();
export default app;

app.use(express.json());

async function loggedInOnly(req, res, next) {
  const jwt = JWT.verify(req.headers.authorization, secret);
  res.locals.user = await User.findOne({ where: { username: jwt.username } });
  next();
}

app.post("/register", async (req, res) => {
  const { username, password, birthYear, email } = req.body;
  if (!(username && password && birthYear && email))
    return res.status(400).json({ msg: "Az összes mezőt ki kell tölteni!" });
  if (await User.findOne({ where: { username } }))
    return res
      .status(400)
      .json({ msg: "Ez a felhasználónév már használatban van!" });
  else {
    await User.create({ username, password, birthYear, email });
    return res.json({ msg: "Sikeres regisztráció! Be lehet jelentkezni." });
  }
});

app.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ where: { username } });
  if (user) {
    if (password == user.password) {
      return res.json({ msg: "Siker!", token: JWT.sign({ username }, secret) });
    } else {
      return res.status(400).json({ msg: "Rossz jelszó!" });
    }
  } else {
    return res.status(400).json({ msg: "Nincs ilyen névvel felhasználó!" });
  }
});

app.get("/unit", loggedInOnly, async (req, res) => {
  res.json(
    await Unit.findAll({
      include: [{ model: User, attributes: { exclude: ["password"] } }, Item],
    })
  );
});

app.post("/unit", loggedInOnly, async (req, res) => {
  let { area, ownerID } = req.body;
  if (!area)
    return res.status(400).json({ msg: "Kötelező megadni a területet!" });
  if (!ownerID) ownerID = res.locals.user.id;
  else if (await User.findByPk({ ownerID })) {
    return res.status(400).json({ msg: "Nincs ilyen felhasználó!" });
  }
  const newUnit = await Unit.create({ area, ownerID });
  return res.json({ msg: "Siker!", newUnit });
});

app.delete("/unit/:id", loggedInOnly, async (req, res) => {
  const { id } = req.params;
  const unit = await Unit.findByPk(id);
  if (unit) {
    await unit.destroy();
    res.json({ msg: "Siker!" });
  } else {
    res.status(400).json({ msg: "Nincs ilyen raktár!" });
  }
});

app.get("/item", loggedInOnly, async (req, res) => {
  res.json(
    await Item.findAll({
      include: {
        model: Unit,
        include: { model: User, attributes: { exclude: ["password"] } },
      },
    })
  );
});

app.post("/item", loggedInOnly, async (req, res) => {
  const { name, count, storageID } = req.body;
  if (!(name && count && storageID))
    return res.status(400).json({ msg: "Az összes mezőt ki kell tölteni!" });
  const storage = await Unit.findByPk(storageID);
  if (!storage) return res.status(400).json({ msg: "Nincs ilyen raktár!" });
  const newItem = await Item.create({ name, count, storageID });
  res.json({ msg: "Siker!", newItem });
});

app.delete("/item/:id", loggedInOnly, async (req, res) => {
  const { id } = req.params;
  const item = await Item.findByPk(id);
  if (item) {
    await item.destroy();
    res.json({ msg: "Siker!" });
  } else {
    res.status(400).json({ msg: "Nincs ilyen tárgy!" });
  }
});
